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

// Expected results are literals recorded in PROJECT.md before implementation.
const THAI_NFC = '\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25';
const THAI_REORDERED = '\u0E1C\u0E49\u0E39\u0E14\u0E39\u0E41\u0E25';

function fixture(t, disk = false) {
  const dir = disk && mkdtempSync(join(tmpdir(), 'pdca-wp03-'));
  const file = dir ? join(dir, 'test.sqlite') : ':memory:';
  const store = openStore(file, { now: () => Date.parse('2026-12-19T05:00:00.000Z') });
  t.after(() => {
    store.close();
    if (dir) rmSync(dir, { recursive: true, force: true });
  });
  const actor = { id: randomUUID(), displayName: 'Synthetic' };
  const seed = (title, nodes) => {
    const ws = store.create(title);
    store.save(ws.id, { graph: { ...ws, nodes }, revision: 0, uploads: [], saveId: randomUUID(), displayName: 'Synthetic' });
    return ws.id;
  };
  const node = (cat, title, sideNote = '') => makeNode({ cat, title, sideNote });
  const n = {
    m1: node(5, 'Torque standard', 'Check torque every shift'),
    m2: node(5, THAI_REORDERED),
    dup1: node(5, 'Same name', 'x'.repeat(300)),
    r1: node(4, 'Result report', 'A'.repeat(200) + ' torque ' + 'B'.repeat(200)),
    a1: node(3, 'Torque action'),
    f1: node(1, 'Fact torque'),
    h1: node(5, 'Hidden torque'),
    dup2: node(5, 'Same name'),
    g1: node(5, 'Gone torque'),
  };
  const P = seed('Twin', [n.m1, n.m2, n.dup1, n.r1, n.a1, n.f1, n.h1]);
  const Q = seed('Twin', [n.dup2]);
  const G = seed('Gone', [n.g1]);
  store.setVisibility(P, n.h1.id, store.revision(P), false, actor);
  store.setVisibility(G, G, store.revision(G), false, actor);
  const restore = () => store.setVisibility(P, n.h1.id, store.revision(P), true, actor);
  const query = params => store.yokoten(new URLSearchParams(params));
  const ids = params => query(params).rows.map(row => row.nodeId);
  return { store, file, P, Q, G, n, restore, query, ids };
}

test('AC07-01/02/03/06/07: keyword, category priority, browse, Thai NFC, Trash exclusion', t => {
  const { P, Q, n, restore, query, ids } = fixture(t);
  assert.deepEqual(ids('q=torque&cat=all'), [n.m1.id, n.r1.id, n.f1.id, n.a1.id]);
  assert.deepEqual(ids('q=TORQUE&cat=all'), ids('q=torque&cat=all'));
  assert.deepEqual(ids('q=torque'), ids('q=torque&cat=all'));
  assert.deepEqual(ids('cat=4&q=torque'), [n.r1.id]);
  for (const q of [THAI_NFC, THAI_REORDERED]) assert.deepEqual(ids({ q, cat: 'all' }), [n.m2.id]);

  const browse = query('cat=5');
  assert.equal(browse.page.totalMatches, 4);
  const [first, second] = [P, Q].sort();
  const dups = { [P]: n.dup1.id, [Q]: n.dup2.id };
  // Owner-approved oracle amendment (PROJECT.md): Thai collation puts the Thai title first.
  assert.deepEqual(browse.rows.map(row => row.nodeId), [n.m2.id, dups[first], dups[second], n.m1.id]);
  assert(!browse.rows.some(row => row.title.includes('Hidden') || row.title.includes('Gone')));

  restore();
  assert.equal(query('cat=5').page.totalMatches, 5);
});

test('AC07-04: restricted projection, bounded plain excerpts and paging before slicing', t => {
  const { n, query } = fixture(t);
  const all = query('cat=all&q=torque');
  for (const row of all.rows) {
    assert.deepEqual(Object.keys(row).sort(), ['cat', 'excerpt', 'nodeId', 'pdcaId', 'pdcaTitle', 'title']);
  }
  const by = id => all.rows.find(row => row.nodeId === id);
  assert.equal(by(n.m1.id).excerpt, 'Check torque every shift');
  assert.equal(by(n.a1.id).excerpt, '');
  const r1 = by(n.r1.id).excerpt;
  assert(r1.startsWith('…') && r1.endsWith('…') && r1.includes(' torque '));
  assert(Array.from(r1).length <= 162);
  const dup1 = query('cat=5').rows.find(row => row.nodeId === n.dup1.id).excerpt;
  assert.equal(dup1, 'x'.repeat(160) + '…');

  const full = query('cat=5').rows;
  const pages = [...query('cat=5&limit=2').rows, ...query('cat=5&limit=2&offset=2').rows];
  assert.deepEqual(pages, full);
  assert.deepEqual(query('cat=5&limit=2').page, { limit: 2, offset: 0, totalMatches: 4 });
  assert.equal(typeof all.asOf, 'string');
});

test('AC07-08/09: read is side-effect free; reclassified node leaves the category', t => {
  const { store, P, n, restore, query, ids } = fixture(t);
  const before = { revision: store.revision(P), history: store.history(P), audit: store.auditLog(), graph: store.load(P) };
  query('cat=all&q=torque');
  query('cat=5');
  assert.deepEqual({ revision: store.revision(P), history: store.history(P), audit: store.auditLog(), graph: store.load(P) }, before);

  // A loaded graph omits trashed nodes; saving it would be a deletion, so restore h1 first.
  restore();
  const saved = store.load(P);
  saved.nodes.find(node => node.id === n.m1.id).cat = 1;
  store.save(P, { graph: saved, revision: saved.revision, uploads: [], saveId: randomUUID(), displayName: 'Synthetic' });
  assert(!ids('cat=5').includes(n.m1.id));
  assert(ids('cat=1').includes(n.m1.id));
});

test('invalid Yokoten parameters are rejected with 400', t => {
  const { query } = fixture(t);
  for (const bad of ['', 'q=', 'q=%20%20', 'cat=7', 'cat=-1', 'cat=x', 'cat=1.5', 'q=' + 'a'.repeat(201),
    'cat=5&limit=0', 'cat=5&limit=201', 'cat=5&offset=-1', 'cat=5&unknown=1', 'q=a&q=b', 'cat=1&cat=2']) {
    assert.throws(() => query(bad), { status: 400 }, bad);
  }
});

test('malformed persisted node text fails explicitly without repair', t => {
  const { store, P, file } = fixture(t, true);
  const db = new DatabaseSync(file);
  try {
    const read = () => db.prepare('SELECT graph FROM workspaces WHERE id=?').get(P).graph;
    const graph = JSON.parse(read());
    graph.nodes.find(node => node.cat === 1).title = 42;
    const invalid = JSON.stringify(graph);
    db.prepare('UPDATE workspaces SET graph=? WHERE id=?').run(invalid, P);
    assert.throws(() => store.yokoten(new URLSearchParams('cat=all&q=torque')), { status: 500 });
    assert.equal(read(), invalid);
  } finally { db.close(); }
});

test('Yokoten API requires a session, is no-store and serves its module', async t => {
  const { store } = fixture(t);
  const server = makeServer(store).listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    assert.equal((await fetch(base + '/api/yokoten?cat=5')).status, 403);
    const login = await fetch(base + '/api/session', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName: 'Synthetic' }) });
    const { token } = await login.json();
    const headers = { Authorization: 'Bearer ' + token };
    const ok = await fetch(base + '/api/yokoten?cat=5', { headers });
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get('cache-control'), 'no-store');
    assert.equal((await ok.json()).page.totalMatches, 4);
    assert.equal((await fetch(base + '/api/yokoten', { headers })).status, 400);
    assert.equal((await fetch(base + '/api/yokoten?cat=5', { headers: { ...headers, Origin: 'https://example.invalid' } })).status, 403);
    const asset = await fetch(base + '/yokoten.js');
    assert.equal(asset.status, 200);
    assert.match(await asset.text(), /export function installYokoten/);
    await fetch(base + '/api/session', { method: 'DELETE', headers });
    assert.equal((await fetch(base + '/api/yokoten?cat=5', { headers })).status, 403);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
