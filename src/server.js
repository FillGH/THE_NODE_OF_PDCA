import { exportData, exportFormats } from './exports.js';
import { randomUUID } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openStore, RequestError } from './store.js';
import { collaboration } from './collaboration.js';
import { mirrorGuarded, operationsConfig, secretMatches } from './ops.js';
import { isSnapshotId, runRecovery, startBackups } from './recovery.js';
import { inspectActivePair } from './active-db.js';
import { normalizeEnv } from './network-config.js';
import { acquireManagedLease, rejectUnmanagedManagedRoot } from './host-exclusion.js';

const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/canvas.css', ['canvas.css', 'text/css; charset=utf-8']],
  ['/canvas.js', ['canvas.js', 'text/javascript; charset=utf-8']],
  ['/model.js', ['model.js', 'text/javascript; charset=utf-8']],
  ['/uuid.js', ['uuid.js', 'text/javascript; charset=utf-8']],
  ['/changes.js', ['changes.js', 'text/javascript; charset=utf-8']],
  ['/session.js', ['session.js', 'text/javascript; charset=utf-8']],
  ['/autosave.js', ['autosave.js', 'text/javascript; charset=utf-8']],
  ['/workspaces.js', ['workspaces.js', 'text/javascript; charset=utf-8']],
  ['/build3.js', ['build3.js', 'text/javascript; charset=utf-8']],
  ['/action-metrics.js', ['action-metrics.js', 'text/javascript; charset=utf-8']],
  ['/action-center.js', ['action-center.js', 'text/javascript; charset=utf-8']],
  ['/yokoten.js', ['yokoten.js', 'text/javascript; charset=utf-8']],
  ['/inspector.js', ['inspector.js', 'text/javascript; charset=utf-8']],
  ['/dialogs.js', ['dialogs.js', 'text/javascript; charset=utf-8']],
  ['/fonts/sarabun.ttf', ['../assets/fonts/Sarabun-Regular.ttf', 'font/ttf']],
  ['/fonts/ibm-plex-sans-thai.ttf', ['../assets/fonts/IBM-Plex-Sans-Thai-Regular.ttf', 'font/ttf']],
  ['/fonts/noto-serif-thai.ttf', ['../assets/fonts/Noto-Serif-Thai.ttf', 'font/ttf']],
  ['/favicon.ico', ['favicon.svg', 'image/svg+xml']],
]);
const maxBody = 32 * 1024 * 1024;

async function readJson(req, limit = maxBody) {
  if (req.headers['content-type'] !== 'application/json') {
    throw new RequestError(415, 'ต้องส่งข้อมูลเป็น JSON');
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) {
      req.resume();
      throw new RequestError(413, 'ข้อมูลบันทึกชุดนี้ใหญ่เกินไป');
    }
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid JSON object');
    return data;
  } catch {
    throw new RequestError(400, 'ข้อมูล JSON ไม่ถูกต้อง');
  }
}

export function makeServer(store, sessions = collaboration(), allowRequest = () => true, allowAudit = () => false,
  operations = {}) {
  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
    const reply = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data));
    };
    try {
      const origin = operations.origin || 'http://127.0.0.1:' + req.socket.localPort;
      if (req.headers.host !== new URL(origin).host || (req.headers.origin && req.headers.origin !== origin)) {
        throw new RequestError(403, 'ที่อยู่หรือ Origin ไม่ตรงกับที่กำหนด');
      }
      if (operations.direct && (!req.url.startsWith('/') || req.url.startsWith('//'))) throw new RequestError(403, 'Direct LAN: invalid request target');
      const url = new URL(req.url, origin);
      const path = url.pathname;
      if (operations.direct && (Object.keys(req.headers).some(k => k === 'forwarded' || k.startsWith('x-forwarded-') || k === 'x-pdca-operator-key' || k === 'x-pdca-ingress-key') ||
          req.headers['sec-fetch-site'] === 'cross-site' || path === '/api/deletion-audit' || path.startsWith('/api/operations/'))) {
        throw new RequestError(403, 'Direct LAN: privileged or forwarded request denied');
      }
      const token = req.headers.authorization?.replace(/^Bearer /, '');
      const checkAccess = () => {
        if (allowRequest(req)) return;
        if (token) {
          try { sessions.end(sessions.authenticate(token)); } catch {}
        }
        throw new RequestError(403, 'ไม่มีสิทธิ์เข้าถึง');
      };
      checkAccess();
      if (req.method === 'GET' && path === '/demo/evidence' && operations.demoEvidence) {
        const body = await readFile(new URL('../demo/evidence.html', import.meta.url));
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(body);
        return;
      }
      if (req.method === 'GET' && files.has(path)) {
        const [file, mime] = files.get(path);
        const body = await readFile(new URL('../web/' + file, import.meta.url));
        res.writeHead(200, { 'Content-Type': mime });
        res.end(body);
        return;
      }
      if (path === '/api/operations/restore' && req.method === 'POST' && operations.restore) {
        const role = operations.role(req);
        if (!role) throw new RequestError(403, 'เฉพาะ IT และ Phil เริ่มกู้ Backup ได้');
        const { snapshot } = await readJson(req);
        checkAccess();
        if (!isSnapshotId(snapshot)) {
          throw new RequestError(400, 'รหัส Backup ไม่ถูกต้อง');
        }
        const report = await operations.restore(snapshot, role);
        reply(report.status === 'held' ? 409 : 200, report);
        return;
      }
      if (path === '/api/session' && req.method === 'POST') {
        const body = await readJson(req, 4096);
        checkAccess();
        const created = sessions.create(body.displayName, req.socket.remoteAddress);
        reply(201, { ...created, canReadAudit: allowAudit(req, created) });
        return;
      }
      const actor = sessions.authenticate(token);
      store.purge();
      if (path === '/api/session' && req.method === 'GET') {
        reply(200, { id: actor.id, displayName: actor.displayName, canReadAudit: allowAudit(req, actor) });
      } else if (path === '/api/session' && req.method === 'DELETE') {
        sessions.end(actor);
        reply(200, {});
      } else if (path === '/api/trash' && req.method === 'GET') {
        reply(200, store.trash());
      } else if (path === '/api/deletion-audit' && req.method === 'GET') {
        if (!allowAudit(req, actor)) throw new RequestError(403, 'สำหรับ IT เท่านั้น');
        reply(200, store.auditLog());
      } else if (path === '/api/workspace-categories' && req.method === 'GET') {
        reply(200, store.listCategories());
      } else if (path === '/api/workspace-categories' && ['POST', 'PUT', 'DELETE'].includes(req.method)) {
        const { id, name, expectedName } = await readJson(req);
        checkAccess();
        sessions.authenticate(actor.token);
        if (req.method === 'POST') reply(201, store.changeCategory(null, name));
        else {
          if (typeof id !== 'string' || typeof expectedName !== 'string') throw new RequestError(400, 'หมวด Workspace ไม่ถูกต้อง');
          if (req.method === 'PUT') reply(200, store.changeCategory(id, name, expectedName));
          else { store.removeCategory(id, expectedName); reply(200, {}); }
        }
      } else if (path === '/api/yokoten' && req.method === 'GET') {
        reply(200, store.yokoten(url.searchParams));
      } else if (path === '/api/action-center' && req.method === 'GET') {
        reply(200, store.actionCenter(url.searchParams));
      } else if (path === '/api/pdca' && req.method === 'GET') {
        const q = url.searchParams.get('q') || '';
        reply(200, url.searchParams.get('metrics') === '1' ? store.search(q, { metrics: true }) : store.search(q));
      } else if (path === '/api/pdca' && req.method === 'POST') {
        const body = await readJson(req);
        checkAccess();
        sessions.authenticate(actor.token);
        reply(201, store.create(body.title));
      } else if (path.startsWith('/api/pdca/')) {
        const [, , , id, resource, subject, extra] = path.split('/');
        const method = req.method;
        if (extra !== undefined) throw new RequestError(404, 'ไม่พบรายการ');
        if (!resource && method === 'GET') {
          reply(200, store.load(id));
        } else if (!resource && method === 'PUT') {
          const body = await readJson(req);
          checkAccess();
          sessions.authenticate(actor.token);
          // Only a new transaction can report the revision it actually merged into.
          // A duplicate save returns just its original receipt.
          let previousRevision;
          const result = store.apply(id, body, actor, (input, revision) => {
            sessions.authorize(actor, id, input);
            previousRevision = revision;
          });
          reply(200, { ...result, previousRevision });
        } else if (resource === 'workspace-category' && !subject && method === 'PUT') {
          const { categoryId, expectedCategoryId } = await readJson(req);
          checkAccess();
          sessions.authenticate(actor.token);
          store.assignCategory(id, categoryId, expectedCategoryId);
          reply(200, {});
        } else if (resource === 'export' && method === 'GET' && Object.hasOwn(exportFormats, subject)) {
          const [mime, render] = exportFormats[subject];
          const data = exportData(store, id);
          const bytes = await render(data);
          checkAccess();
          sessions.authenticate(actor.token);
          if (store.revision(id) !== data.pdca.revision) {
            throw new RequestError(409, 'ผังเปลี่ยนระหว่างส่งออก กรุณาลองอีกครั้ง');
          }
          res.writeHead(200, { 'Content-Type': mime,
            'Content-Disposition': 'attachment; filename="PDCA-' + id + '.' + subject + '"' });
          res.end(bytes);
        } else if (resource === 'history' && method === 'GET') {
          reply(200, { revision: store.revision(id), entries: store.history(id) });
        } else if (resource === 'history' && subject && method === 'POST') {
          const { revision, tabId, tabToken, nodeTokens } = await readJson(req);
          checkAccess();
          sessions.authenticate(actor.token);
          const op = store.restoreOperation(id, Number(subject), revision);
          const input = { saveId: randomUUID(), guard: revision, ops: [op], uploads: [], tabId, tabToken, nodeTokens };
          reply(200, store.apply(id, input, actor, input => sessions.authorize(actor, id, input),
            op.kind === 'edge-add' ? op.id : undefined));
        } else if (resource === 'trash' && ['POST', 'DELETE'].includes(method)) {
          const { revision } = await readJson(req);
          checkAccess();
          sessions.authenticate(actor.token);
          const target = subject || id;
          const result = store.setVisibility(id, target, revision, method === 'DELETE', actor);
          if (result.changed) sessions.invalidate(id, target === id ? undefined : target);
          reply(200, result);
        } else if (resource === 'state' && method === 'GET') {
          const revision = store.revision(id);
          const info = sessions.state(actor, id, url.searchParams.get('tab'), url.searchParams.get('renew') !== '0');
          reply(200, { ...info, revision, ...(Number(url.searchParams.get('revision') ?? -1) !== revision &&
            { workspace: store.load(id) }) });
        } else if (resource === 'receipt' && subject && method === 'GET') {
          reply(200, { receipt: store.receipt(id, actor, subject) });
        } else if (resource === 'edit' && subject && method === 'POST') {
          const { tabId } = await readJson(req);
          checkAccess();
          if (!store.hasNode(id, subject)) throw new RequestError(404, 'ไม่พบ Node ใน PDCA นี้');
          const workspace = store.load(id);
          reply(200, { ...sessions.startEdit(actor, id, tabId, subject), workspace });
        } else if (['tab', 'lock'].includes(resource) && ['POST', 'DELETE'].includes(method)) {
          const body = await readJson(req);
          checkAccess();
          store.revision(id);
          const { tabId, tabToken, nodeToken, rotate } = body;
          if (resource === 'tab') {
            if (method === 'POST') reply(200, sessions.takeTab(actor, id, tabId, rotate === true));
            else { sessions.releaseTab(actor, id, tabId, tabToken); reply(200, {}); }
          } else {
            if (!store.hasNode(id, subject)) throw new RequestError(404, 'ไม่พบ Node ใน PDCA นี้');
            if (method === 'POST') reply(200, sessions.takeNode(actor, id, tabId, tabToken, subject));
            else { sessions.releaseNode(actor, id, tabId, tabToken, subject, nodeToken); reply(200, {}); }
          }
        } else throw new RequestError(404, 'ไม่พบรายการ');
      } else if (path.startsWith('/api/images/') && req.method === 'GET') {
        const { mime, bytes } = store.image(path.slice('/api/images/'.length));
        res.writeHead(200, { 'Content-Type': mime });
        res.end(bytes);
      } else {
        reply(404, { error: 'ไม่พบรายการ' });
      }
    } catch (error) {
      if (!(error instanceof RequestError)) console.error(error);
      reply(error.status || 500, { error: error.status ? error.message : 'ที่เก็บข้อมูลในเครื่องขัดข้อง',
        ...(error.code && error.status === 409 && { code: error.code }) });
    }
  });
  const timer = setInterval(() => {
    try { store.purge(); } catch (error) { console.error(error); }
  }, 60_000);
  timer.unref();
  server.once('close', () => clearInterval(timer));
  return server;
}

export async function startHost(env = process.env, { demoEvidence = false } = {}) {
  env = normalizeEnv(env);
  const release = acquireManagedLease(env);
  let store, server;
  try {
  const { file, auditFile, root, recoveryRoot, origin, ingress, authorize, direct, bind, port, mirror } = operationsConfig(env);
  if (!env.PDCA_ACTIVE_DB_POINTER) rejectUnmanagedManagedRoot(file, auditFile);
  const log = resolve(env.PDCA_OPS_LOG || resolve(dirname(file), 'operations.jsonl'));
  const lowSpaceBytes = Number(env.PDCA_LOW_SPACE_BYTES ?? 1024 ** 3);
  if (!Number.isSafeInteger(lowSpaceBytes) || lowSpaceBytes < 0) throw new Error('Invalid low-space threshold');
  const role = req => direct ? null : authorize(req.headers['x-pdca-operator-key']);
  const notify = event => {
    const line = JSON.stringify(event);
    try { appendFileSync(log, line + '\n'); } catch (error) { console.error('Operations log unavailable', error.message); }
    if (event.event !== 'backup-verified' && event.event !== 'backup-mirror-verified') console.error(line);
  };
  for (const path of [file, auditFile, log]) await mkdir(dirname(path), { recursive: true });
  // A managed pointer must select a fully consistent Workspace/Audit pair before opening the live store.
  if (env.PDCA_ACTIVE_DB_POINTER) inspectActivePair(file, auditFile);
  store = openStore(file, { auditFile });
  // Direct mode is explicit and relies on IT-controlled endpoint/network admission.
  const allowRequest = req => direct || !origin || secretMatches(req.headers['x-pdca-ingress-key'], ingress);
  let restoring = false;
  server = makeServer(store, undefined, allowRequest, req => role(req) === 'IT', {
    origin, role, demoEvidence, direct,
    async restore(id, role) {
      if (restoring) throw new RequestError(409, 'กำลังกู้ Backup อีกชุด');
      restoring = true;
      try {
        const report = await runRecovery('restore', { id, role, root, recoveryRoot, file, auditFile });
        notify({ event: 'restore-' + report.status, stageId: report.stageId, role, at: report.completedAt });
        return report;
      } finally {
        restoring = false;
      }
    },
  });
  store.purge();
  await new Promise((ready, reject) => {
    server.once('error', reject);
    server.listen({ port, host: bind, exclusive: true }, () => {
      server.off('error', reject);
      ready();
    });
  });
  const backups = startBackups({ file, auditFile, root, notify, lowSpaceBytes, mirror,
    guarded: mirror ? mirrorGuarded(env, { file, root, recoveryRoot }) : [],
    snapshot: () => runRecovery('backup', { file, auditFile, root }),
  });
  let stopping;
  return { server, backups, async stop() {
    return stopping ??= (async () => {
      await Promise.all([backups.stop(), new Promise(done => server.close(done))]);
      store.close();
      release();
    })();
  } };
  } catch (error) {
    if (server?.listening) await new Promise(done => server.close(done));
    store?.close();
    release();
    throw error;
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const host = await startHost();
  console.log('PDCA BUILD 4 · ' + (process.env.PDCA_ORIGIN || 'http://' + host.server.address().address + ':' + host.server.address().port));
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => host.stop().catch(error => {
    console.error('Host shutdown failed:', error.message);
    process.exitCode = 1;
  }));
}
