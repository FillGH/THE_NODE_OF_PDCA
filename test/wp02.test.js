import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { openStore } from '../src/store.js';
import { makeServer } from '../src/server.js';
import { makeNode } from './fixtures/wp01.js';
import { metricMarkup, sortCards } from '../web/action-center.js';

function fixture(t, disk = false) {
  let time = Date.parse('2026-12-18T16:59:59.999Z');
  const dir = disk && mkdtempSync(join(tmpdir(), 'pdca-wp02-'));
  const file = dir ? join(dir, 'test.sqlite') : ':memory:';
  const store = openStore(file, { now: () => time });
  t.after(() => {
    store.close();
    if (dir) rmSync(dir, { recursive: true, force: true });
  });
  const actor = { id: randomUUID(), displayName: 'Synthetic' };
  const node = (status, due = '', pic = '') => makeNode({ title: 'Twin', status, due, pic, sideNote: 'private text' });
  function seed(nodes) {
    const ws = store.create('Twin');
    store.save(ws.id, { graph: { ...ws, nodes }, revision: 0, uploads: [], saveId: randomUUID(), displayName: actor.displayName });
    return ws.id;
  }
  const a = node('Blocked', '2026-12-17', ' Nok ');
  const b = node('Completed', '2026-12-18', 'Nok');
  const c = node('Canceled');
  const d = node('Not Started', '2026-12-18', '  ');
  const e = node('In Progress', '', 'nok');
  const hidden = node('Blocked', '', 'Hidden');
  const A = seed([a, b, c, hidden, makeNode({ cat: 1 })]);
  const B = seed([d, e]);
  const C = seed([node('Blocked', '', 'Hidden')]);
  const category = store.changeCategory(null, 'Quality').id;
  store.assignCategory(A, category, null);
  const trash = (id, subject, restore = false) => {
    // The active workspace revision endpoint intentionally rejects trashed parents.
    const revision = restore
      ? store.trash().find(item => item.id === id && item.subject === subject).revision
      : store.revision(id);
    return store.setVisibility(id, subject, revision, restore, actor);
  };
  trash(A, hidden.id);
  trash(C, C);
  return { store, file, A, B, C, category, a, b, c, d, e, hidden, trash, midnight: () => time++ };
}

const counts = m => [m.total, m.open, m.completed, m.canceled, m.overdue];

test('dashboard sorts only cards, distinguishes N/A, valid zero and failed summaries', () => {
  const first = { id: 'a', title: 'Beta', actionSummary: { total: 2, open: 1, completed: 1, canceled: 0, overdue: 1, completion: 50 } };
  const second = { id: 'b', title: 'Alpha', actionSummary: { total: 2, open: 2, completed: 0, canceled: 0, overdue: 0, completion: 0 } };
  const hit = { id: 'a', nodeId: 'distinct' };
  const records = [first, hit, second];
  for (const key of ['open', 'name']) assert.deepEqual(sortCards(records, key), [second, hit, first]);
  assert.deepEqual(sortCards([second, hit, first], 'overdue'), records);
  assert.deepEqual(sortCards(records, ''), records);
  assert.match(metricMarkup(second.actionSummary, true), /Action Completion .*0\.0%/);
  for (const total of [0, 3]) {
    assert.match(metricMarkup({ total, open: 0, completed: 0, canceled: total, overdue: 0, completion: null }, true), /N\/A/);
  }
  assert.throws(() => metricMarkup(undefined, true));
  assert.throws(() => metricMarkup({ ...first.actionSummary, completion: null }, true));
});

test('center reads committed changes only and excludes a reclassified Action', t => {
  const { store, B, d, e } = fixture(t);
  const saved = store.load(B);
  const current = () => store.actionCenter(new URLSearchParams({ workspaceId: B }));
  saved.nodes.find(n => n.id === d.id).cat = 1;
  saved.nodes.find(n => n.id === e.id).status = 'Completed';
  assert.deepEqual(counts(current().totals), [2,2,0,0,0]);
  store.save(B, { graph: saved, revision: saved.revision, uploads: [], saveId: randomUUID(), displayName: 'Synthetic' });
  assert.deepEqual(counts(current().totals), [1,0,1,0,0]);
  assert.deepEqual(current().rows.map(row => row.nodeId), [e.id]);
  const revision = store.revision(B);
  const before = store.auditLog();
  current();
  assert.equal(store.revision(B), revision);
  assert.deepEqual(store.auditLog(), before);
});
test('same-name cards count saved actions once; center filters before paging and uses Bangkok dates', t => {
  const { store, A, B, C, category, a, b, c, d, e, hidden, trash, midnight } = fixture(t);
  const query = (params = '') => store.actionCenter(new URLSearchParams(params));
  const cards = store.search('Twin', { metrics: true });
  assert.equal(cards.length, 7);
  assert.equal(cards.filter(x => x.actionSummary).length, 2);
  for (const [id, expected] of [[A, [3,1,1,1,1,50]], [B, [2,2,0,0,0,0]]]) {
    const m = cards.find(x => x.id === id && !x.nodeId).actionSummary;
    assert.deepEqual([...counts(m), m.completion], expected);
  }
  const first = query('limit=1');
  assert.deepEqual(counts(first.totals), [5,3,1,1,1]);
  assert.equal(first.rows.length, 1);
  assert.equal(first.page.totalMatches, 5);
  assert.equal(first.rows[0].nodeId, a.id);
  assert.deepEqual(first.options.pics.sort(), ['', 'Nok', 'nok']);
  assert(!first.options.workspaces.some(w => w.id === C));
  assert.deepEqual(query('limit=2&offset=1').rows, query().rows.slice(1,3));
  assert.deepEqual(query('sort=desc').rows.map(x => x.due), ['2026-12-18','2026-12-18','2026-12-17','','']);
  const keys = params => query(params).rows.map(r => r.pdcaId + '/' + r.nodeId).sort();
  assert.deepEqual(keys('pic=Nok&status=Completed&status=Blocked'), [A+'/'+a.id,A+'/'+b.id].sort());
  assert.deepEqual(keys(`workspaceId=${A}&categoryId=${category}&pic=Nok&overdue=1&status=Blocked`), [A+'/'+a.id]);
  assert.deepEqual(keys('pic='), [A+'/'+c.id,B+'/'+d.id].sort());
  assert.deepEqual(keys('categoryId=none&pic=nok'), [B+'/'+e.id]);
  assert.deepEqual(keys('overdue=1&status=Completed'), []);
  assert.deepEqual(keys(`workspaceId=${C}`), []);
  midnight();
  assert.deepEqual(counts(query().totals), [5,3,1,1,2]);
  store.assignCategory(A, null, category);
  assert.equal(query('categoryId=none').totals.total, 5);
  trash(A, hidden.id, true);
  trash(C, C, true);
  assert.equal(query().totals.total, 7);
});

test('malformed active Action fails the entire read without repairing persisted fields', t => {
  const { store, A, file } = fixture(t, true);
  const db = new DatabaseSync(file);
  try {
    const read = () => db.prepare('SELECT graph FROM workspaces WHERE id=?').get(A).graph;
    const graph = JSON.parse(read());
    graph.nodes[0].sideNote = null;
    const invalid = JSON.stringify(graph);
    db.prepare('UPDATE workspaces SET graph=? WHERE id=?').run(invalid, A);
    assert.throws(() => store.actionCenter(), { status: 500 });
    assert.throws(() => store.search('', { metrics: true }), { status: 500 });
    assert.equal(read(), invalid);
  } finally { db.close(); }
});

test('Action Center API: restricted projection, session revocation and invalid query rejection', async t => {
  const { store } = fixture(t);
  const server = makeServer(store).listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const base = `http://127.0.0.1:${server.address().port}/api/`;
    const login = await fetch(base+'session', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName: 'Synthetic' }) });
    const { token } = await login.json();
    const headers = { Authorization: 'Bearer '+token };
    const get = suffix => fetch(base+'action-center'+suffix, { headers });
    assert.equal((await fetch(base+'action-center')).status, 403);
    assert.equal((await fetch(base+'action-center', { headers: { ...headers, Origin: 'https://example.invalid' } })).status, 403);
    const result = await get('?limit=2');
    assert.equal(result.status, 200);
    assert.equal(result.headers.get('cache-control'), 'no-store');
    const data = await result.json();
    assert.equal(data.today, '2026-12-18');
    assert.equal(data.rows.length, 2);
    assert.deepEqual(Object.keys(data.rows[0]).sort(),
      ['pdcaId','pdcaTitle','workspaceCategoryId','nodeId','title','pic','status','due','overdue'].sort());
    assert(!JSON.stringify(data).includes('private text'));
    for (const bad of ['q=x','limit=201','limit=0','offset=-1','sort=latest','status=Unknown','overdue=yes',
      'workspaceId=1','categoryId=1','pic=x&pic=y','limit=2&limit=3']) {
      assert.equal((await get('?'+bad)).status, 400, bad);
    }
    await fetch(base+'session', { method:'DELETE', headers });
    assert.equal((await get('')).status, 403);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
