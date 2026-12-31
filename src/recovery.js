import { createHash, randomUUID } from 'node:crypto';
import { constants, createReadStream, existsSync, realpathSync } from 'node:fs';
import { copyFile, lstat, mkdir, open, readFile, readdir, realpath, rename, rm, stat, statfs, writeFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { auditSuffix, enrollLegacyPreviewWitness, resealWitness, stagedApplicationId, transaction, workspacePoint } from './audit.js';
import { imageType, normalizeWorkspace, reconcileWorkspace, trashLifetime } from './store.js';

const hour = 3_600_000;
const retention = 30 * 24 * hour;
const snapshotId = /^(\d{13})-[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
export const isSnapshotId = id => typeof id === 'string' && snapshotId.test(id);
const databaseName = 'workspace.sqlite';
const digest = value => createHash('sha256').update(value).digest('hex');

async function hashFile(file, signal) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file, { signal })) hash.update(chunk);
  return hash.digest('hex');
}

async function syncFile(file) {
  const handle = await open(file, 'r+');
  try { await handle.sync(); } finally { await handle.close(); }
}

function check(condition, reason) {
  if (!condition) throw new Error(reason);
}

// Verify SQLite plus the application references that SQLite cannot see inside graph JSON.
export function inspectWorkspace(db) {
  check(db.prepare('PRAGMA integrity_check').all().every(row => row.integrity_check === 'ok'), 'SQLite integrity check failed');
  check(!db.prepare('PRAGMA foreign_key_check').get(), 'Broken SQLite foreign key');
  check(!db.prepare("SELECT 1 FROM sqlite_schema WHERE name = 'deletion_audit'").get(), 'Unexpected legacy Audit inside Workspace');
  const cut = workspacePoint(db);
  check(cut && /^[a-f0-9-]{36}$/.test(cut.ledger) && Number.isSafeInteger(cut.seq) && cut.seq >= 0 &&
    /^[a-f0-9]{64}$/.test(cut.head), 'Missing or invalid snapshot cutoff');
  const image = db.prepare('SELECT node_id, name, mime, bytes FROM images WHERE id = ?');
  const nodeIds = new Map(db.prepare('SELECT id, pdca_id FROM node_ids').all().map(row => [row.id, row.pdca_id]));
  const imageIds = new Set(db.prepare('SELECT id FROM images').all().map(row => row.id));
  const historyFor = db.prepare('SELECT * FROM history WHERE pdca_id = ? ORDER BY seq');
  const scopeFor = db.prepare('SELECT scope, revision FROM scope_versions WHERE pdca_id = ? ORDER BY scope');
  const receiptFor = db.prepare('SELECT session_id, save_id, digest, revision FROM save_receipts WHERE pdca_id = ? ORDER BY session_id, save_id');
  const workspaces = db.prepare('SELECT id, graph, revision, last_save_id FROM workspaces ORDER BY id').all().map(row => {
    const { id, revision, last_save_id: lastSaveId } = row;
    const graph = normalizeWorkspace(JSON.parse(row.graph));
    const history = historyFor.all(id);
    for (const entry of history) {
      JSON.parse(entry.before_json);
      JSON.parse(entry.after_json);
    }
    const trash = db.prepare('SELECT subject_id, deleted, expires FROM trash WHERE pdca_id = ? ORDER BY subject_id').all(id);
    const subjects = new Set([id, ...graph.nodes.map(node => node.id)]);
    check(trash.every(item => subjects.has(item.subject_id) && item.expires === item.deleted + trashLifetime), 'Invalid Trash entry');
    const nodes = graph.nodes.map(node => {
      check(nodeIds.get(node.id) === id, 'Node ID does not match its Workspace');
      nodeIds.delete(node.id);
      const images = node.images.map(id => {
        const asset = image.get(id);
        const bytes = asset && Buffer.from(asset.bytes);
        check(imageIds.delete(id) && asset?.node_id === node.id && imageType(bytes) === asset.mime, 'Unreadable or misplaced image');
        return { id, name: asset.name, mime: asset.mime, sha256: digest(bytes) };
      });
      return { id: node.id, documents: node.documents, images };
    });
    const scopes = scopeFor.all(id);
    const receipts = receiptFor.all(id);
    return { id, revision, lastSaveId, graphSha256: digest(row.graph), nodes, edges: graph.edges,
      history: { count: history.length, sha256: digest(JSON.stringify(history)) }, trash,
      scopeVersions: { count: scopes.length, sha256: digest(JSON.stringify(scopes)) },
      saveReceipts: { count: receipts.length, sha256: digest(JSON.stringify(receipts)) } };
  });
  check(!nodeIds.size && !imageIds.size, 'Orphan Node or image');
  check(!db.prepare('SELECT 1 FROM trash WHERE pdca_id NOT IN (SELECT id FROM workspaces)').get(), 'Orphan Trash entry');
  // Older snapshots predate Workspace categories and restore with no assignments.
  const hasCategories = db.prepare("SELECT 1 FROM sqlite_schema WHERE name = 'workspace_categories'").get();
  const categories = hasCategories ? db.prepare('SELECT id, name, name_key FROM workspace_categories ORDER BY id').all() : [];
  const categoryAssignments = hasCategories
    ? db.prepare('SELECT pdca_id, category_id FROM workspace_category_assignments ORDER BY pdca_id').all() : [];
  return { cut, workspaces, categories, categoryAssignments };
}

export function inspectWorkspaceFile(file, { busyTimeoutMs = 0 } = {}) {
  const db = new DatabaseSync(file, { readOnly: true, timeout: busyTimeoutMs });
  try { return transaction(db, () => inspectWorkspace(db), 'BEGIN'); } finally { db.close(); }
}

export async function snapshotManifest(folder, id) {
  check((await lstat(folder)).isDirectory(), 'Expected a snapshot directory');
  const file = join(folder, 'snapshot.json');
  check((await lstat(file)).isFile(), 'Expected a snapshot manifest file');
  const text = await readFile(file, 'utf8');
  let manifest;
  try { manifest = JSON.parse(text); } catch { throw new Error('Invalid snapshot manifest JSON'); }
  check(isSnapshotId(id) && manifest?.id === id && manifest.capturedAt === Number(snapshotId.exec(id)[1]),
    'Snapshot identity does not match manifest');
  check(manifest.version === 1 && typeof manifest.sha256 === 'string' && /^[a-f0-9]{64}$/.test(manifest.sha256),
    'Invalid snapshot manifest version or SHA-256');
  check(typeof manifest.cut?.ledger === 'string' && /^[a-f0-9-]{36}$/.test(manifest.cut.ledger) &&
    Number.isSafeInteger(manifest.cut.seq) && manifest.cut.seq >= 0 &&
    typeof manifest.cut.head === 'string' && /^[a-f0-9]{64}$/.test(manifest.cut.head), 'Invalid snapshot manifest cutoff');
  return manifest;
}

function checkSnapshotCut(db, manifest) {
  check(db.prepare('PRAGMA application_id').get().application_id === stagedApplicationId, 'Snapshot is not marked as isolated');
  const cut = workspacePoint(db);
  check(cut && ['ledger', 'seq', 'head'].every(key => cut[key] === manifest.cut?.[key]), 'Snapshot cutoff does not match manifest');
}

async function readSnapshot(file, manifest) {
  check(manifest.version === 1 && await hashFile(file) === manifest.sha256, 'Snapshot checksum does not match');
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    checkSnapshotCut(db, manifest);
    return inspectWorkspace(db);
  } finally {
    db.close();
  }
}

export async function createSnapshot({ file, auditFile, root, now = Date.now }) {
  const capturedAt = now();
  const id = capturedAt + '-' + randomUUID();
  const pending = join(root, '.pending-' + id);
  await mkdir(pending);
  try {
    const destination = join(pending, databaseName);
    const source = new DatabaseSync(file, { readOnly: true });
    try {
      source.exec('PRAGMA busy_timeout = 3000');
      await backup(source, destination);
    } finally {
      source.close();
    }
    const copy = new DatabaseSync(destination);
    let cut;
    try {
      copy.exec('PRAGMA application_id = ' + stagedApplicationId);
      copy.exec('VACUUM');
      cut = workspacePoint(copy);
    } finally {
      copy.close();
    }
    auditSuffix(auditFile, cut);
    await syncFile(destination);
    const manifest = { version: 1, id, capturedAt, cut, sha256: await hashFile(destination) };
    await readSnapshot(destination, manifest);
    const metadata = join(pending, 'snapshot.json');
    await writeFile(metadata, JSON.stringify(manifest, null, 2), { flag: 'wx' });
    await syncFile(metadata);
    await rename(pending, join(root, id));
    return manifest;
  } catch (error) {
    await rm(pending, { recursive: true, force: true });
    throw error;
  }
}

function survivingPoint(file) {
  if (!file) return null;
  let db;
  try {
    db = new DatabaseSync(file, { readOnly: true });
    db.exec('PRAGMA busy_timeout = 3000');
    return workspacePoint(db);
  } catch {
    // Restore must also work when the Workspace was destroyed and only Audit survives.
    return null;
  } finally {
    db?.close();
  }
}

export async function restoreSnapshot({ id, root, recoveryRoot, file: liveFile, auditFile, role, now = Date.now }) {
  check(['IT', 'Phil'].includes(role), 'Restore permission required');
  check(isSnapshotId(id), 'Invalid snapshot ID');
  const startedAt = now();
  await mkdir(recoveryRoot, { recursive: true });
  const stageId = randomUUID();
  const stage = join(recoveryRoot, stageId);
  await mkdir(stage);
  let report = { stageId, snapshot: id, role, startedAt, status: 'held' };
  const reportFile = join(stage, 'restore.json');
  // A stopped or interrupted restore remains isolated, with an initial held record.
  await writeFile(reportFile, JSON.stringify(report, null, 2));
  try {
    const source = join(root, id);
    const file = join(stage, databaseName);
    const manifest = await snapshotManifest(source, id);
    check((await lstat(join(source, databaseName))).isFile(), 'Expected a snapshot database file');
    await copyFile(join(source, databaseName), file);
    const before = await readSnapshot(file, manifest);
    const witness = survivingPoint(liveFile);
    const evidence = auditSuffix(auditFile, before.cut, witness);
    const db = new DatabaseSync(file);
    let inventory, applied;
    try {
      db.exec('PRAGMA secure_delete = ON');
      applied = reconcileWorkspace(db, evidence);
      // Repack the isolated copy to remove old pages that held purged data.
      db.exec('VACUUM');
      inventory = inspectWorkspace(db);
    } finally {
      db.close();
    }
    await syncFile(file);
    const sha256 = await hashFile(file);
    report = { ...report, status: 'awaiting-it-review', capturedAt: manifest.capturedAt, from: before.cut,
      through: evidence.tip, survivingWorkspace: witness, applied, sha256, inventory };
  } catch (error) {
    report.reason = error.message;
  }
  report.completedAt = now();
  const pending = reportFile + '.pending';
  await writeFile(pending, JSON.stringify(report, null, 2));
  await syncFile(pending);
  await rename(pending, reportFile);
  return report;
}

export async function prepareRestore({ stageId, recoveryRoot, file: liveFile, auditFile, role }) {
  check(role === 'IT', 'Only IT can prepare a reviewed candidate');
  check(typeof stageId === 'string' && /^[a-f0-9-]{36}$/.test(stageId), 'Invalid restore ID');
  const stage = join(recoveryRoot, stageId);
  const report = JSON.parse(await readFile(join(stage, 'restore.json'), 'utf8'));
  check(report.stageId === stageId && report.status === 'awaiting-it-review', 'Restore is still held');
  const source = join(stage, databaseName);
  check(await hashFile(source) === report.sha256, 'Reviewed database checksum changed');
  const { cut } = inspectWorkspaceFile(source);
  check(['ledger', 'seq', 'head'].every(key => cut[key] === report.through?.[key]), 'Reviewed cutoff changed');
  check(!auditSuffix(auditFile, cut, survivingPoint(liveFile)).events.length, 'Audit has advanced; reconcile again before preparing');
  const candidate = join(stage, 'candidate.sqlite');
  const previewAudit = join(stage, 'preview-audit.sqlite');
  await copyFile(source, candidate, constants.COPYFILE_EXCL);
  try {
    const db = new DatabaseSync(candidate);
    try { db.exec('PRAGMA application_id = 0'); } finally { db.close(); }
    // The prepared candidate's older witness must never be paired directly with LIVE Audit.
    // Make an isolated online SQLite copy of the Audit ledger for Preview, then reseal only
    // that candidate + preview Audit pair. LIVE Audit is never modified by PREPARE.
    const liveAudit = new DatabaseSync(auditFile, { readOnly: true });
    try { await backup(liveAudit, previewAudit); } finally { liveAudit.close(); }
    check(!auditSuffix(previewAudit, cut, survivingPoint(liveFile)).events.length,
      'Preview Audit advanced after Restore; repeat recovery before opening Preview');
    enrollLegacyPreviewWitness(candidate, previewAudit);
    resealWitness(candidate, previewAudit);
    await syncFile(candidate);
    await syncFile(previewAudit);
    return { candidate, previewAudit, sha256: await hashFile(candidate), cut };
  } catch (error) {
    await rm(candidate, { force: true });
    await rm(previewAudit, { force: true });
    throw error;
  }
}

async function prune(root, now) {
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const match = snapshotId.exec(entry.name.replace(/^\.pending-/, ''));
    if (entry.isDirectory() && match && Number(match[1]) <= now - retention) {
      await rm(join(root, entry.name), { recursive: true, force: true });
    }
  }
}

// Canonical form of a possibly missing path: resolve junctions, symlinks and 8.3 short names
// on the nearest existing ancestor, then append the missing tail.
export function canonicalPath(path) {
  let head = resolve(path);
  const tail = [];
  while (!existsSync(head)) {
    const parent = dirname(head);
    if (parent === head) break;
    tail.unshift(basename(head));
    head = parent;
  }
  let real = head;
  try { real = realpathSync.native(head); } catch {}
  return join(real, ...tail);
}
function within(parent, child) {
  const rel = relative(parent.toLowerCase(), child.toLowerCase());
  return rel === '' || (rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel));
}
// The mirror must not alias the Data, Backup or Restore tree in either direction (DOC-01 review finding 1).
export function assertMirrorOutside(mirror, guarded) {
  return checkMirrorTarget(canonicalPath(mirror), guarded);
}
function checkMirrorTarget(target, guarded) {
  for (const root of guarded.filter(Boolean).map(canonicalPath)) {
    check(!within(root, target) && !within(target, root), 'PDCA_BACKUP_MIRROR_DIR must be outside the Data, Backup and Restore folders');
  }
  return target;
}

export async function snapshotIds(root, time) {
  // Include malformed entries occupying an ID so verification reports them.
  const ids = (await readdir(root)).filter(isSnapshotId).sort().reverse();
  return { latest: ids[0] ?? null, retained: ids.filter(id => Number(snapshotId.exec(id)[1]) > time - retention) };
}

// Compare existing copies as well as newly staged copies. Never open a SQLite
// connection on a network share; the local snapshot is the reference.
async function verifyLocal(root, id, signal) {
  const source = join(root, id);
  const manifest = await snapshotManifest(source, id);
  const file = join(source, databaseName);
  check((await lstat(file)).isFile() && await hashFile(file, signal) === manifest.sha256, 'Local snapshot checksum does not match');
  const db = new DatabaseSync(file, { readOnly: true });
  try { checkSnapshotCut(db, manifest); } finally { db.close(); }
  return manifest;
}

async function verifyCopy(folder, manifest, signal) {
  const copy = await snapshotManifest(folder, manifest.id);
  check(copy.sha256 === manifest.sha256 && ['ledger', 'seq', 'head'].every(key => copy.cut?.[key] === manifest.cut[key]),
    'Mirrored snapshot manifest does not match');
  const file = join(folder, databaseName);
  check((await lstat(file)).isFile() && await hashFile(file, signal) === manifest.sha256, 'Mirrored snapshot checksum does not match');
}

export async function verifyMirrorEntry(root, mirror, id, signal) {
  await verifyCopy(join(mirror, id), await verifyLocal(root, id, signal), signal);
}

// Off-machine copy of verified snapshots (DOC-01). The mirror root must already exist so an
// unplugged drive or missing share fails visibly instead of writing somewhere unexpected.
export async function mirrorSnapshots({ root, mirror, guarded = [], now = Date.now, signal }) {
  check(typeof mirror === 'string' && mirror, 'Backup mirror is not configured');
  const info = await stat(mirror).catch(() => null);
  check(info?.isDirectory(), 'Backup mirror folder not found or not a folder: ' + mirror);
  // Re-check after the folder exists: a junction created later must not redirect writes into Data.
  const target = checkMirrorTarget(await realpath(mirror), [root, ...guarded]);
  const time = now();
  const present = new Set((await snapshotIds(target, time)).retained);
  const { retained: local } = await snapshotIds(root, time);
  const copied = [], failures = [];
  // Copy missing snapshots newest first, before checking older existing copies.
  const ordered = [...local.filter(id => !present.has(id)), ...local.filter(id => present.has(id))];
  for (const id of ordered) {
    signal?.throwIfAborted();
    try {
      if (present.has(id)) {
        present.delete(id);
        await verifyMirrorEntry(root, target, id, signal);
        continue;
      }
      const manifest = await verifyLocal(root, id, signal);
      const pending = join(target, '.pending-' + id);
      await rm(pending, { recursive: true, force: true });
      await mkdir(pending);
      try {
        for (const name of [databaseName, 'snapshot.json']) {
          await copyFile(join(root, id, name), join(pending, name), constants.COPYFILE_EXCL);
        }
        await verifyCopy(pending, manifest, signal);
        await rename(pending, join(target, id));
        copied.push(id);
      } catch (error) {
        await rm(pending, { recursive: true, force: true }).catch(() => {});
        throw error;
      }
    } catch (error) {
      failures.push(id + ': ' + error.message);
    }
  }
  signal?.throwIfAborted();
  await prune(target, now());
  for (const id of present) failures.push(id + ': No matching local snapshot');
  check(!failures.length, `Backup mirror failed for ${failures.length} snapshot(s): ${failures.slice(0, 5).join('; ')}`);
  check(local.length, 'No retained local snapshot to verify');
  return { mirror, copied, latest: local[0] };
}

// Integrity checks, image hashing and VACUUM can be expensive on a full Host.
// Keep them off the request thread so leases and saves can continue.
export function runRecovery(job, options) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { job, options } });
    worker.once('message', resolve);
    worker.once('error', reject);
    worker.once('exit', code => reject(new Error('Recovery worker exited before reporting a result (' + code + ')')));
  });
}

if (!isMainThread && workerData?.job) {
  const run = workerData.job === 'backup' ? createSnapshot : restoreSnapshot;
  parentPort.postMessage(await run(workerData.options));
}

export function startBackups({ file, auditFile, root, notify, lowSpaceBytes = 1024 ** 3,
  now = Date.now, freeSpace = async root => {
    const { bsize, bavail } = await statfs(root);
    return bsize * bavail;
  }, snapshot = createSnapshot, setTimer = setTimeout, clearTimer = clearTimeout,
  mirror = null, guarded = [], mirrorCopy = mirrorSnapshots, mirrorStopWaitMs = 5000 }) {
  const interval = 2 * hour;
  const retry = 5 * 60_000;
  let timer, active, stopped = false, mirrorTimer, mirrorActive = null, mirrorAgain = false;
  let retentionTimer, pruning;
  const mirrorStop = new AbortController();
  const emit = (event, detail = {}) => notify({ event, at: now(), ...detail });

  // Mirror runs off the local backup path, one at a time (DOC-01 review findings 2 and 3).
  // Failures retry on their own timer so an unavailable share never multiplies local snapshots.
  async function syncMirror() {
    do {
      mirrorAgain = false;
      clearTimer(mirrorTimer);
      mirrorTimer = undefined;
      try {
        const result = await mirrorCopy({ root, mirror, guarded, now, signal: mirrorStop.signal });
        emit('backup-mirror-verified', result);
      } catch (error) {
        emit('backup-mirror-failed', { mirror, reason: error.message, retryInMs: retry });
        if (!stopped && !mirrorAgain) mirrorTimer = setTimer(launchMirror, retry);
      }
    } while (mirrorAgain && !stopped);
  }
  function launchMirror() {
    if (stopped) return Promise.resolve();
    if (mirrorActive) { mirrorAgain = true; return mirrorActive; }
    mirrorActive = syncMirror().finally(() => { mirrorActive = null; });
    return mirrorActive;
  }

  function cleanExpired() {
    if (stopped || pruning) return pruning;
    clearTimer(retentionTimer);
    retentionTimer = undefined;
    pruning = prune(root, now()).catch(error => {
      emit('backup-retention-failed', { reason: error.message, retryInMs: retry });
      if (!stopped) retentionTimer = setTimer(cleanExpired, retry);
    }).finally(() => { pruning = undefined; });
    return pruning;
  }

  async function run() {
    const started = now();
    let delay = interval;
    try {
      await mkdir(root, { recursive: true });
      const freeBytes = await freeSpace(root);
      const workspaceBytes = (await stat(file)).size;
      if (freeBytes < Math.max(workspaceBytes, lowSpaceBytes)) {
        emit('backup-low-space', { freeBytes, workspaceBytes, lowSpaceBytes });
      }
      check(freeBytes >= workspaceBytes, 'Insufficient space for a Workspace snapshot');
      const saved = await snapshot({ file, auditFile, root, now });
      emit('backup-verified', saved);
    } catch (error) {
      emit('backup-failed', { reason: error.message, retryInMs: retry });
      delay = retry;
    }
    await cleanExpired();
    if (!stopped) timer = setTimer(launch, Math.max(0, started + delay - now()));
    if (mirror && !stopped) launchMirror();
  }

  function launch() { if (!stopped) active = run(); return active; }
  const first = launch();
  return { first, mirrored: () => mirrorActive || Promise.resolve(), async stop() {
    stopped = true; clearTimer(timer); clearTimer(mirrorTimer); clearTimer(retentionTimer);
    await Promise.all([active, pruning]);
    // A hung share must not block Host shutdown; a stale .pending copy is replaced on the next run.
    if (mirrorActive) {
      let wait;
      await Promise.race([mirrorActive, new Promise(done => { wait = setTimeout(done, mirrorStopWaitMs); })]);
      clearTimeout(wait);
      mirrorStop.abort();
    }
  } };
}
