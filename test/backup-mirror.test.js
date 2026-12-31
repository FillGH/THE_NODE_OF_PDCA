// DOC-01 backup mirror. Expected results: PROJECT.md "DOC-01 … expected results" D-4..D-10.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { auditPath } from '../src/audit.js';
import { adoptActive } from '../src/active-db.js';
import { backupMirrorConfig, backupMirrorStatus, operationsConfig } from '../src/ops.js';
import { createSnapshot, mirrorSnapshots, restoreSnapshot, startBackups } from '../src/recovery.js';
import { startHost } from '../src/server.js';
import { openStore } from '../src/store.js';

const hour = 3_600_000, day = 24 * hour;
const key = 'test-it-key-not-for-factory-use-00000000';
const sha = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const snapshotDirs = dir => readdirSync(dir).filter(n => /^\d{13}-[a-f0-9-]{36}$/.test(n)).sort();

function temp(t, name) {
  const dir = mkdtempSync(join(tmpdir(), name + '-'));
  t.after(() => rmSync(dir, { recursive: true, force: true, maxRetries: 3 }));
  return dir;
}
function managed(t) {
  const dir = temp(t, 'pdca-mirror-data');
  const file = join(dir, 'workspace.sqlite'), auditFile = auditPath(file);
  const root = join(dir, 'backups'), recoveryRoot = join(dir, 'restore');
  mkdirSync(root);
  const env = { ...process.env, PDCA_DB: file, PDCA_AUDIT: auditFile, PDCA_BACKUP_DIR: root,
    PDCA_RESTORE_DIR: recoveryRoot, PDCA_OPS_LOG: join(dir, 'operations.jsonl'),
    PDCA_DATA_ROOT: dir, PDCA_ACTIVE_DB_POINTER: join(dir, 'active-db.json'),
    PDCA_PORT: String(42740 + Math.floor(Math.random() * 200)), PDCA_IT_KEY: key };
  const store = openStore(file, { auditFile });
  store.create('Fictional mirror PDCA');
  store.close();
  return { dir, file, auditFile, root, recoveryRoot, env };
}
const cli = (env, ...args) => spawnSync(process.execPath, ['src/ops.js', ...args], {
  cwd: fileURLToPath(new URL('../', import.meta.url)),
  env: { ...env, PDCA_OPERATOR_KEY: key }, encoding: 'utf8', timeout: 60000,
});

test('MIRROR-01 configuration: optional, absolute, outside Data/Backup/Restore; Host refuses invalid mirror', async t => {
  const f = managed(t);
  const paths = { file: f.file, root: f.root, recoveryRoot: f.recoveryRoot };
  const env = { PDCA_DATA_ROOT: f.dir };
  assert.equal(backupMirrorConfig(env, paths), null);
  const outside = temp(t, 'pdca-mirror-target');
  assert.equal(backupMirrorConfig({ ...env, PDCA_BACKUP_MIRROR_DIR: outside }, paths), resolve(outside));
  for (const bad of ['', 'relative\\mirror', 'mirror']) {
    assert.throws(() => backupMirrorConfig({ ...env, PDCA_BACKUP_MIRROR_DIR: bad }, paths), /must be an absolute/);
  }
  for (const inside of [f.dir, join(f.dir, 'mirror'), f.root, join(f.root, 'x'), f.recoveryRoot, dirname(f.dir)]) {
    assert.throws(() => backupMirrorConfig({ ...env, PDCA_BACKUP_MIRROR_DIR: inside }, paths), /outside the Data, Backup and Restore/);
  }
  if (process.platform === 'win32') {
    assert.equal(backupMirrorConfig({ ...env, PDCA_BACKUP_MIRROR_DIR: '\\\\server\\share\\PDCA' }, paths), '\\\\server\\share\\PDCA');
    assert.throws(() => backupMirrorConfig({ ...env, PDCA_BACKUP_MIRROR_DIR: '\\\\?\\C:\\x' }, paths), /must be an absolute/);
  }
  await adoptActive(f.env, 'IT', 'ADOPT');
  assert.equal(operationsConfig(f.env).mirror, null);
  await assert.rejects(startHost({ ...f.env, PDCA_BACKUP_MIRROR_DIR: join(f.dir, 'mirror') }), /outside the Data, Backup and Restore/);
  assert.throws(() => operationsConfig({ ...f.env, PDCA_BACKUP_MIRROR_DIR: 'mirror' }), /PDCA_BACKUP_MIRROR_DIR/);
});

test('MIRROR-02 scheduler: verified copies newest first, failure retries mirror only, catch-up, safe pruning', async t => {
  const dir = temp(t, 'pdca-mirror-sched');
  const file = join(dir, 'live.sqlite'), auditFile = auditPath(file), root = join(dir, 'backups');
  mkdirSync(root);
  const store = openStore(file, { auditFile });
  store.create('Fictional scheduler PDCA');
  store.close();
  const mirrorBase = temp(t, 'pdca-mirror-dest'), mirror = join(mirrorBase, 'PDCA-Backup');
  mkdirSync(mirror);
  let time = Date.parse('2026-12-20T02:00:00Z');
  const now = () => time;
  const older = [await createSnapshot({ file, auditFile, root, now: () => time - 2 * hour }),
    await createSnapshot({ file, auditFile, root, now: () => time - hour })].map(m => m.id);
  const events = [], timers = [];
  const scheduler = startBackups({ file, auditFile, root, mirror, now, freeSpace: async () => 2 ** 40,
    notify: e => events.push(e), setTimer: (run, ms) => { const h = { run, ms }; timers.push(h); return h; }, clearTimer() {} });
  t.after(() => scheduler.stop());
  await scheduler.first;
  await scheduler.mirrored();
  assert.deepEqual(events.map(e => e.event), ['backup-verified', 'backup-mirror-verified']);
  const first = events[0].id;
  assert.deepEqual(events[1].copied, [first, ...older.slice().reverse()]);
  assert.deepEqual(snapshotDirs(mirror), snapshotDirs(root));
  assert.ok(!readdirSync(mirror).some(n => n.startsWith('.pending-')));
  for (const id of snapshotDirs(mirror)) {
    const manifest = JSON.parse(readFileSync(join(mirror, id, 'snapshot.json'), 'utf8'));
    assert.equal(manifest.id, id);
    assert.equal(sha(join(mirror, id, 'workspace.sqlite')), manifest.sha256);
  }
  assert.deepEqual(timers.map(x => x.ms), [2 * hour]);

  // Mirror unavailable: local backup still verified; mirror-only retry in 5 minutes; main stays 2 h.
  renameSync(mirror, mirror + '.offline');
  time += 2 * hour;
  await timers.at(-1).run();
  await scheduler.mirrored();
  assert.deepEqual(events.slice(-2).map(e => e.event), ['backup-verified', 'backup-mirror-failed']);
  assert.match(events.at(-1).reason, /not found/);
  const second = events.at(-2).id;
  assert.deepEqual(timers.slice(-2).map(x => x.ms), [2 * hour, 300_000]);
  const localCount = snapshotDirs(root).length;
  renameSync(mirror + '.offline', mirror);
  time += 300_000;
  await timers.at(-1).run();
  assert.equal(events.at(-1).event, 'backup-mirror-verified');
  assert.deepEqual(events.at(-1).copied, [second]);
  assert.equal(snapshotDirs(root).length, localCount, 'mirror retry must not create local snapshots');
  assert.deepEqual(snapshotDirs(mirror), snapshotDirs(root));

  // Pruning touches only expired snapshot-ID-named entries.
  const expired = (time - 31 * day) + '-' + randomUUID();
  mkdirSync(join(mirror, expired));
  mkdirSync(join(mirror, '.pending-' + expired));
  mkdirSync(join(mirror, 'IT-notes'));
  writeFileSync(join(mirror, 'keep.txt'), 'unrelated');
  const result = await mirrorSnapshots({ root, mirror, now });
  assert.deepEqual(result.copied, []);
  assert.ok(!existsSync(join(mirror, expired)) && !existsSync(join(mirror, '.pending-' + expired)));
  assert.ok(existsSync(join(mirror, 'IT-notes')) && existsSync(join(mirror, 'keep.txt')));
  assert.equal(result.latest, snapshotDirs(root).at(-1));
  t.diagnostic(JSON.stringify({ events: events.map(e => e.event), mirrored: snapshotDirs(mirror).length }));
});

test('MIRROR-03 Host startup, IT backup and status report the mirror; mirrored copy restores', async t => {
  const f = managed(t);
  await adoptActive(f.env, 'IT', 'ADOPT');
  let r = cli(f.env, 'status');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(JSON.parse(r.stdout).backupMirror.configured, false);
  assert.match(JSON.parse(r.stdout).backupMirror.warning, /not configured/);

  const mirror = temp(t, 'pdca-mirror-it');
  const env = { ...f.env, PDCA_BACKUP_MIRROR_DIR: mirror };
  const host = await startHost(env);
  try { await host.backups.first; } finally { await host.stop(); }
  assert.equal(snapshotDirs(mirror).length, 1, 'startup backup is mirrored');
  assert.deepEqual(snapshotDirs(mirror), snapshotDirs(f.root));

  r = cli(env, 'backup');
  assert.equal(r.status, 0, r.stderr);
  const backup = JSON.parse(r.stdout);
  assert.deepEqual(backup.mirror.copied, [backup.id]);
  r = cli(env, 'status');
  const status = JSON.parse(r.stdout).backupMirror;
  assert.equal(status.configured, true);
  assert.equal(status.reachable, true);
  assert.equal(status.latestMirrored, backup.id);
  assert.equal(status.upToDate, true);
  if (process.platform === 'win32' && mirror[0].toUpperCase() === f.dir[0].toUpperCase()) assert.match(status.sameDriveWarning, /same drive/);

  r = cli({ ...f.env, PDCA_BACKUP_MIRROR_DIR: join(mirror, 'missing') }, 'backup');
  assert.equal(r.status, 0, 'mirror failure must not fail the local backup: ' + r.stderr);
  assert.equal(JSON.parse(r.stdout).mirror.failed, true);
  r = cli({ ...f.env, PDCA_BACKUP_MIRROR_DIR: join(mirror, 'missing') }, 'status');
  assert.equal(JSON.parse(r.stdout).backupMirror.reachable, false);

  // Disk-loss drill: the local snapshot is gone; IT copies the mirrored folder back and restores.
  rmSync(join(f.root, backup.id), { recursive: true });
  cpSync(join(mirror, backup.id), join(f.root, backup.id), { recursive: true });
  const report = await restoreSnapshot({ ...f, id: backup.id, role: 'IT' });
  assert.equal(report.status, 'awaiting-it-review', report.reason);
});

test('MIRROR-04 review fixes: junction/alias into Data refused; hung mirror blocks neither local schedule nor stop; single-flight', async t => {
  const f = managed(t);
  const paths = { file: f.file, root: f.root, recoveryRoot: f.recoveryRoot };
  // Finding 1: an alias that resolves into Data must be refused although its text is outside.
  if (process.platform === 'win32') {
    const aliasBase = temp(t, 'pdca-mirror-alias');
    const junction = join(aliasBase, 'Mirror');
    symlinkSync(f.root, junction, 'junction');
    assert.throws(() => backupMirrorConfig({ PDCA_DATA_ROOT: f.dir, PDCA_BACKUP_MIRROR_DIR: junction }, paths), /outside the Data, Backup and Restore/);
    assert.throws(() => backupMirrorConfig({ PDCA_DATA_ROOT: f.dir, PDCA_BACKUP_MIRROR_DIR: join(junction, 'sub') }, paths), /outside the Data, Backup and Restore/);
    await assert.rejects(mirrorSnapshots({ root: f.root, mirror: junction, guarded: [f.dir] }), /outside the Data, Backup and Restore/);
  }
  // Finding 2: a mirror that never settles must not delay the next local timer or stop().
  const events = [], timers = [];
  const fixedNow = Date.parse('2026-12-20T04:00:00Z');
  let calls = 0, release;
  const hung = new Promise(done => { release = done; });
  t.after(() => release());
  const scheduler = startBackups({ file: f.file, auditFile: f.auditFile, root: f.root, mirror: 'X:\\never', now: () => fixedNow,
    freeSpace: async () => 2 ** 40, notify: e => events.push(e), mirrorStopWaitMs: 50,
    setTimer: (run, ms) => { const h = { run, ms }; timers.push(h); return h; }, clearTimer() {},
    mirrorCopy: async () => { calls++; await hung; return { copied: [] }; } });
  await scheduler.first;
  assert.deepEqual(events.map(e => e.event), ['backup-verified']);
  assert.deepEqual(timers.map(x => x.ms), [2 * hour], 'local timer scheduled while mirror is still running');
  // Finding 3: a second local run while the mirror is in flight does not start a parallel copy.
  await timers.at(-1).run();
  assert.equal(calls, 1);
  const started = Date.now();
  await scheduler.stop();
  assert.ok(Date.now() - started < 5000, 'stop() is bounded while the mirror hangs');
  release();
  await scheduler.mirrored();
  assert.ok(calls <= 2, 'at most one coalesced rerun');
  assert.equal(timers.filter(x => x.ms === 300_000).length, 0);
});

test('FIX01 F1: retention failure retries cleanup alone, preserves cadence and stops all timers', async t => {
  const f = managed(t);
  const timers = new Set(), events = [];
  let time = Date.parse('2026-12-20T02:00:00Z');
  const expired = (time - 31 * day) + '-' + randomUUID();
  mkdirSync(join(f.root, expired));
  const scheduler = startBackups({ ...f, now: () => time, freeSpace: async () => 2 ** 40,
    notify: event => events.push(event),
    setTimer(run, ms) {
      const timer = { ms, fire() { timers.delete(timer); time += ms; return run(); } };
      timers.add(timer);
      return timer;
    },
    clearTimer: timer => timers.delete(timer),
    async snapshot(options) {
      const result = await createSnapshot(options);
      // A filesystem failure only after the snapshot was published.
      renameSync(f.root, f.root + '.saved');
      writeFileSync(f.root, 'unavailable');
      return result;
    },
  });
  t.after(() => scheduler.stop());
  await scheduler.first;
  assert.deepEqual(events.map(e => e.event), ['backup-verified', 'backup-retention-failed']);
  const main = [...timers].find(timer => timer.ms === 2 * hour);
  assert.ok(main, 'retention failure must leave the 2 h timer in place');
  await [...timers].find(timer => timer.ms === 300_000).fire();
  assert.equal(events.at(-1).event, 'backup-retention-failed');
  rmSync(f.root);
  renameSync(f.root + '.saved', f.root);
  await [...timers].find(timer => timer.ms === 300_000).fire();
  assert.deepEqual(snapshotDirs(f.root), [events[0].id]);
  assert.deepEqual([...timers], [main]);
  assert.equal(events.filter(e => e.event === 'backup-verified').length, 1);
  await scheduler.stop();
  assert.equal(timers.size, 0);
});

test('FIX01 F1: damaged local manifests fail visibly without starving valid mirror catch-up', async t => {
  const f = managed(t), mirror = temp(t, 'pdca-mirror-bad-source');
  const time = Date.now(), now = () => time;
  const good = await createSnapshot({ ...f, now: () => time - hour });
  const bad = await createSnapshot({ ...f, now });
  const manifest = join(f.root, bad.id, 'snapshot.json');
  const original = readFileSync(manifest);
  for (const data of ['{', JSON.stringify({ ...bad, sha256: 'bad' }),
    JSON.stringify({ ...bad, capturedAt: time + 1 }),
    JSON.stringify({ ...bad, cut: { ...bad.cut, seq: bad.cut.seq + 1 } })]) {
    writeFileSync(manifest, data);
    await assert.rejects(mirrorSnapshots({ ...f, mirror, now }), error => error.message.includes(bad.id));
    assert.deepEqual(snapshotDirs(mirror), [good.id]);
    assert.equal(sha(join(mirror, good.id, 'workspace.sqlite')), good.sha256);
    assert.ok(!readdirSync(mirror).some(n => n.startsWith('.pending-')));
  }
  writeFileSync(manifest, original);
  assert.deepEqual((await mirrorSnapshots({ ...f, mirror, now })).copied, [bad.id]);
  const status = await backupMirrorStatus(f.env, { ...f, mirror, root: join(f.dir, 'unavailable') });
  assert.equal(status.upToDate, false);
  assert.match(status.warning, /local/i);
});

test('FIX01 F1: existing damaged copies are preserved, fail verification and flag IT status', async t => {
  const f = managed(t), mirror = temp(t, 'pdca-mirror-bad-dest');
  const first = await createSnapshot(f);
  await mirrorSnapshots({ ...f, mirror });
  const file = join(mirror, first.id, 'workspace.sqlite');
  writeFileSync(file, 'damaged');
  const next = await createSnapshot({ ...f, now: () => first.capturedAt + 1 });
  await assert.rejects(mirrorSnapshots({ ...f, mirror }), /Mirrored snapshot checksum does not match/);
  assert.equal(readFileSync(file, 'utf8'), 'damaged');
  assert.equal(sha(join(mirror, next.id, 'workspace.sqlite')), next.sha256);
  const status = await backupMirrorStatus(f.env, { ...f, mirror });
  assert.equal(status.reachable, true);
  assert.equal(status.upToDate, false);
  assert.ok(status.warning.includes(first.id));
  cpSync(join(f.root, first.id, 'workspace.sqlite'), file);
  writeFileSync(join(mirror, first.id, 'snapshot.json'), JSON.stringify({ ...first, sha256: next.sha256, id: next.id }));
  await assert.rejects(mirrorSnapshots({ ...f, mirror }), error => error.message.includes(first.id));
  assert.equal(sha(join(f.root, first.id, 'workspace.sqlite')), first.sha256);
  await adoptActive(f.env, 'IT', 'ADOPT');
  const result = cli({ ...f.env, PDCA_BACKUP_MIRROR_DIR: mirror }, 'backup');
  assert.equal(result.status, 0, result.stderr);
  const saved = JSON.parse(result.stdout);
  assert.equal(saved.mirror.failed, true);
  assert.ok(saved.mirror.reason.includes(first.id));
  assert.equal(sha(join(f.root, saved.id, 'workspace.sqlite')), saved.sha256);
});

test('FIX01 F1: a matching latest ID cannot hide missing, orphaned or malformed older copies', async t => {
  const f = managed(t), mirror = temp(t, 'pdca-mirror-gaps');
  const status = () => backupMirrorStatus(f.env, { ...f, mirror });
  const time = Date.now();
  await assert.rejects(mirrorSnapshots({ ...f, mirror }), /No retained/);
  const older = await createSnapshot({ ...f, now: () => time - hour });
  const latest = await createSnapshot({ ...f, now: () => time });
  await mirrorSnapshots({ ...f, mirror });
  const original = join(f.root, older.id), copy = join(mirror, older.id);
  const missing = async reason => {
    const s = await status();
    assert.deepEqual([s.latestLocal, s.latestMirrored, s.reachable, s.upToDate], [latest.id, latest.id, true, false]);
    assert.ok(s.warning.includes(older.id), s.warning);
    assert.match(s.warning, reason);
  };
  rmSync(copy, { recursive: true });
  await missing(/Missing mirror/);
  writeFileSync(copy, 'reserved');
  await missing(/directory/);
  await assert.rejects(mirrorSnapshots({ ...f, mirror }), /directory/);
  assert.equal(readFileSync(copy, 'utf8'), 'reserved');
  rmSync(copy);
  assert.deepEqual((await mirrorSnapshots({ ...f, mirror })).copied, [older.id]);
  renameSync(original, original + '.away');
  await missing(/No matching local/);
  await assert.rejects(mirrorSnapshots({ ...f, mirror }), /No matching local/);
  assert.equal(sha(join(copy, 'workspace.sqlite')), older.sha256);
  renameSync(original + '.away', original);
  for (const folder of [original, copy]) {
    const file = join(folder, 'snapshot.json');
    renameSync(file, file + '.away');
    await missing(/snapshot\.json/);
    await assert.rejects(mirrorSnapshots({ ...f, mirror }), /snapshot\.json/);
    renameSync(file + '.away', file);
  }
  assert.equal((await status()).upToDate, true);
});

test('FIX01 F1: CLI list marks invalid metadata, restore stays held and the live pair is untouched', async t => {
  const f = managed(t);
  await adoptActive(f.env, 'IT', 'ADOPT');
  const snapshot = await createSnapshot(f);
  const pair = () => [f.file, f.auditFile, f.env.PDCA_ACTIVE_DB_POINTER].map(sha);
  const before = pair();
  writeFileSync(join(f.root, snapshot.id, 'snapshot.json'), JSON.stringify({ ...snapshot, cut: null }));
  const listed = cli(f.env, 'backups');
  assert.equal(listed.status, 0, listed.stderr);
  assert.deepEqual(JSON.parse(listed.stdout).snapshots, [{ id: snapshot.id, integrity: 'INVALID MANIFEST' }]);
  const result = cli(f.env, 'restore', snapshot.id);
  assert.equal(result.status, 2, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.status, 'held');
  assert.match(report.reason, /cutoff/);
  assert.deepEqual(pair(), before);
});
