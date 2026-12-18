import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { test } from 'node:test';
import { makeServer } from '../src/server.js';
import { openStore } from '../src/store.js';
import { wp01 } from './fixtures/wp01.js';

const FIXED = Date.parse('2026-12-17T17:00:00.000Z');

function seed(store, title, nodes) {
  const ws = store.create(title);
  store.save(ws.id, {
    graph: { ...ws, nodes, edges: [] }, revision: 0, saveId: randomUUID(), uploads: [], displayName: 'WP01 API QA',
  });
  return ws.id;
}

async function serve(t, store) {
  const server = makeServer(store, undefined, () => true).listen(0, '127.0.0.1');
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    store.close();
  });
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const request = (path, { method = 'GET', token, body } = {}) => fetch(base + path, {
    method,
    headers: {
      ...(token && { Authorization: 'Bearer ' + token }),
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body && JSON.stringify(body),
  });
  return { request };
}

test('authenticated GET /api/pdca?metrics=1 adds snapshot summaries; q is optional and other values default', async t => {
  const store = openStore(':memory:', { now: () => FIXED });
  const id = seed(store, wp01.summary.workspace.title, [...wp01.summary.nodes, ...wp01.summary.excluded]);
  const { request } = await serve(t, store);
  const session = await request('/api/session', { method: 'POST', body: { displayName: 'WP01 API QA' } });
  assert.equal(session.status, 201);
  const { token } = await session.json();

  const response = await request('/api/pdca?metrics=1', { token });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const hits = await response.json();
  assert.equal(hits.length, 1);
  assert.equal(hits[0].id, id);
  assert.equal(hits[0].title, wp01.summary.workspace.title);
  assert.equal(Object.hasOwn(hits[0], 'nodeId'), false);
  assert.equal(hits[0].asOf, '2026-12-17T17:00:00.000Z');
  assert.deepEqual(hits[0].actionSummary, wp01.summary.expected);

  const target = wp01.summary.nodes.find(node => node.title === 'งานวันนี้');
  const query = await request('/api/pdca?metrics=1&q=' + encodeURIComponent(target.title), { token });
  assert.equal(query.status, 200);
  const nodeHits = await query.json();
  assert.equal(nodeHits.length, 1);
  assert.equal(nodeHits[0].nodeId, target.id);
  assert.equal(nodeHits[0].nodeTitle, target.title);
  assert.equal(Object.hasOwn(nodeHits[0], 'actionSummary'), false);
  assert.equal(Object.hasOwn(nodeHits[0], 'asOf'), false);

  for (const suffix of ['', '?metrics=0', '?metrics=true', '?metrics=2', '?metrics=']) {
    const plainResponse = await request('/api/pdca' + suffix, { token });
    assert.equal(plainResponse.status, 200);
    const plain = await plainResponse.json();
    assert.equal(plain.length, 1);
    assert.equal(plain[0].id, id);
    assert.equal(Object.hasOwn(plain[0], 'actionSummary'), false, suffix || 'omitted metrics');
    assert.equal(Object.hasOwn(plain[0], 'asOf'), false, suffix || 'omitted metrics');
  }
});

test('metrics API denies missing/revoked sessions and serves allowlisted /action-metrics.js', async t => {
  const store = openStore(':memory:', { now: () => FIXED });
  const { request } = await serve(t, store);

  assert.equal((await request('/api/pdca?metrics=1')).status, 403);

  const asset = await request('/action-metrics.js');
  assert.equal(asset.status, 200);
  assert.equal(asset.headers.get('content-type'), 'text/javascript; charset=utf-8');
  assert.equal(asset.headers.get('cache-control'), 'no-store');
  const source = await asset.text();
  assert.match(source, /export function bangkokDate/);
  assert.match(source, /export function actionRows/);
  assert.match(source, /export function actionSummary/);

  const session = await request('/api/session', { method: 'POST', body: { displayName: 'WP01 API QA' } });
  assert.equal(session.status, 201);
  const { token } = await session.json();
  assert.equal((await request('/api/pdca?metrics=1', { token })).status, 200);

  assert.equal((await request('/api/session', { method: 'DELETE', token })).status, 200);
  assert.equal((await request('/api/pdca?metrics=1', { token })).status, 403);
});
