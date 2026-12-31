import { timingSafeEqual } from 'node:crypto';
import { networkConfig, normalizeEnv } from './network-config.js';
import { mkdir, readdir } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { auditPath, readPair } from './audit.js';
import {
  assertMirrorOutside, canonicalPath, createSnapshot, inspectWorkspace, isSnapshotId, mirrorSnapshots,
  prepareRestore, restoreSnapshot, snapshotIds, snapshotManifest, verifyMirrorEntry,
} from './recovery.js';
import { selectedFiles, adoptActive, prepareLegacyAdoption, activeStatus, activatePrepared, rollbackActive, inspectActivePair, readDeletionAudit } from './active-db.js';

export function secretMatches(value, secret) {
  if (!secret || typeof value !== 'string') return false;
  const input = Buffer.from(value), expected = Buffer.from(secret);
  return input.length === expected.length && timingSafeEqual(input, expected);
}

function contains(parent, child) {
  const rel = relative(parent.toLowerCase(), child.toLowerCase());
  return rel === '' || (rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel));
}

// DOC-01: optional off-machine copy of verified snapshots (another drive or a network share).
export function backupMirrorConfig(env, { file, root, recoveryRoot }) {
  const raw = env.PDCA_BACKUP_MIRROR_DIR;
  if (raw === undefined) return null;
  const absolute = process.platform === 'win32'
    ? /^[A-Za-z]:\\/.test(raw || '') || /^\\\\[^\\?.][^\\]*\\[^\\]+/.test(raw || '')
    : isAbsolute(raw || '');
  if (!raw || !absolute || /[\r\n"]/.test(raw)) {
    throw new Error('PDCA_BACKUP_MIRROR_DIR must be an absolute drive folder (E:\\PDCA-Backup) or network share (\\\\server\\share\\PDCA)');
  }
  const mirror = resolve(raw);
  for (const guarded of mirrorGuarded(env, { file, root, recoveryRoot }).map(p => resolve(p))) {
    if (contains(guarded, mirror) || contains(mirror, guarded)) {
      throw new Error('PDCA_BACKUP_MIRROR_DIR must be outside the Data, Backup and Restore folders');
    }
  }
  // Also compare canonical paths so junctions, symlinks and 8.3 names cannot alias Data (review finding 1).
  assertMirrorOutside(mirror, mirrorGuarded(env, { file, root, recoveryRoot }));
  return mirror;
}
export function mirrorGuarded(env, { file, root, recoveryRoot }) {
  return [root, recoveryRoot, env.PDCA_DATA_ROOT || dirname(file)];
}

export async function backupMirrorStatus(env, config) {
  if (!config.mirror) return { configured: false,
    warning: 'Off-machine backup copy is not configured (PDCA_BACKUP_MIRROR_DIR); backups exist only on this disk' };
  const time = Date.now();
  const status = { configured: true, mirror: config.mirror, latestLocal: null,
    reachable: false, latestMirrored: null, upToDate: false };
  let local, remote;
  try {
    local = await snapshotIds(config.root, time);
    status.latestLocal = local.latest;
    if (!local.retained.length) status.warning = 'No retained local snapshot';
  } catch (error) { status.warning = 'Cannot list local backups: ' + error.message; }
  try {
    remote = await snapshotIds(config.mirror, time);
    status.latestMirrored = remote.latest;
    status.reachable = true;
  } catch (error) { status.warning = [status.warning, 'Backup mirror unreachable: ' + error.message].filter(Boolean).join('; '); }
  if (local?.retained.length && remote) {
    const present = new Set(remote.retained);
    for (const id of local.retained) {
      try {
        if (!present.delete(id)) throw new Error('Missing mirror copy');
        await verifyMirrorEntry(config.root, config.mirror, id);
      } catch (error) {
        status.warning = id + ': ' + error.message;
        break;
      }
    }
    if (!status.warning && present.size) status.warning = present.values().next().value + ': No matching local snapshot';
    status.upToDate = !status.warning;
  }
  const drive = p => /^[A-Za-z]:/.test(p) ? p[0].toUpperCase() : null;
  const data = drive(canonicalPath(env.PDCA_DATA_ROOT || dirname(config.file)));
  if (data && drive(canonicalPath(config.mirror)) === data) {
    status.sameDriveWarning = 'Backup mirror is on the same drive as Data (' + data + ':); it does not protect against disk loss';
  }
  return status;
}

export function operationsConfig(env, { skipPointer = false } = {}) {
  env = normalizeEnv(env);
  const network = networkConfig(env);
  const original = resolve(env.PDCA_DB || '.pdca-dev/pdca.sqlite');
  const selected = !skipPointer && selectedFiles(env);
  const file = selected?.workspace || original;
  const auditFile = selected?.audit || resolve(env.PDCA_AUDIT || auditPath(original));
  const root = resolve(env.PDCA_BACKUP_DIR || resolve(dirname(original), 'backups'));
  const recoveryRoot = resolve(env.PDCA_RESTORE_DIR || resolve(dirname(original), 'restore'));
  const { PDCA_INGRESS_KEY: ingress, PDCA_IT_KEY: it, PDCA_PHIL_KEY: phil } = env;
  const { origin, direct, bind, port } = network;
  const keys = [ingress, it, phil].filter(Boolean);
  if (keys.some(key => !/^[A-Za-z0-9_-]{32,}$/.test(key)) || new Set(keys).size !== keys.length ||
      (!direct && origin && (new URL(origin).origin !== origin || !origin.startsWith('https://') || !ingress)) ||
      (ingress && !origin) || (direct && (!it || !phil))) throw new Error('Invalid Host origin or operation keys');
  if (file.toLowerCase() === auditFile.toLowerCase() || root.toLowerCase() === recoveryRoot.toLowerCase()) {
    throw new Error('Workspace, Audit, Backup and Restore require separate locations');
  }
  if (direct) {
    const protectedPaths = [file,auditFile,root,recoveryRoot,resolve(env.PDCA_ACTIVE_DB_POINTER),resolve(env.PDCA_OPS_LOG)].map(p=>p.toLowerCase());
    if (new Set(protectedPaths).size !== protectedPaths.length) throw new Error('Active managed paths must be distinct');
  }
  function authorize(key) {
    if (secretMatches(key, it)) return 'IT';
    if (secretMatches(key, phil)) return 'Phil';
    return null;
  }
  const mirror = backupMirrorConfig(env, { file, root, recoveryRoot });
  return { file, auditFile, root, recoveryRoot, origin, ingress, authorize, direct, bind, port, mirror };
}

export function inspectPair(file, auditFile) {
  // Preview candidates can legitimately have a different witness from LIVE.
  return readPair(file, auditFile, inspectWorkspace);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const [command, id, confirmation] = process.argv.slice(2);
  try {
    const env = normalizeEnv(process.env);
    const { PDCA_OPERATOR_KEY: key } = env;
    const config = operationsConfig(env, { skipPointer: command === 'adopt' || command === 'migrate-legacy' });
    const role = config.authorize(key);
    let result;
    if (command === 'adopt') result = await adoptActive(env, role, id);
    else if (command === 'migrate-legacy') result = await prepareLegacyAdoption(env, role, id);
    else if (command === 'status') result = { ...await activeStatus(env, role), backupMirror: await backupMirrorStatus(env, config) };
    else if (command === 'deletion-audit') result = await readDeletionAudit(env, role);
    else if (command === 'activate') result = await activatePrepared(env, role, id, confirmation);
    else if (command === 'rollback') result = await rollbackActive(env, role, id);
    else if (command === 'backups' && role === 'IT') {
      const records = [];
      await mkdir(config.root, { recursive: true });
      for (const dir of await readdir(config.root, { withFileTypes: true })) {
        if (!isSnapshotId(dir.name)) continue;
        try {
          const item = await snapshotManifest(resolve(config.root, dir.name), dir.name);
          records.push({ id: item.id, capturedAt: item.capturedAt,
            cut: item.cut, integrity: 'NOT VERIFIED — restore validates before use' });
        } catch { records.push({ id: dir.name, integrity: 'INVALID MANIFEST' }); }
      }
      result = { snapshots: records.sort((a, b) => b.id.localeCompare(a.id)) };
    }
    else if (command === 'restore') result = await restoreSnapshot({ ...config, id, role });
    else if (command === 'prepare') result = await prepareRestore({ ...config, stageId: id, role });
    else if (command === 'inspect' && role === 'IT') result = env.PDCA_ACTIVE_DB_POINTER
      ? inspectActivePair(config.file, config.auditFile) : inspectPair(config.file, config.auditFile);
    else if (command === 'backup' && role === 'IT') {
      if (env.PDCA_ACTIVE_DB_POINTER) inspectActivePair(config.file, config.auditFile);
      await mkdir(config.root, { recursive: true });
      result = await createSnapshot(config);
      if (config.mirror) {
        try { result = { ...result, mirror: await mirrorSnapshots({ root: config.root, mirror: config.mirror, guarded: mirrorGuarded(env, config) }) }; }
        catch (error) { result = { ...result, mirror: { failed: true, reason: error.message } }; }
      }
    } else throw new Error('Use status, deletion-audit (stopped Host; IT only), backups, migrate-legacy MIGRATE-LEGACY, adopt ADOPT, restore <snapshot ID>, prepare <stage ID>, activate <stage ID> ACTIVATE|ACTIVATE-RECOVERY, rollback ROLLBACK, inspect, or backup with the required role');
    console.log(JSON.stringify(result, null, 2));
    if (result.status === 'held') process.exitCode = 2;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
