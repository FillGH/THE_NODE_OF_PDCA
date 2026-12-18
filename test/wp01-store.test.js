import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { openStore, RequestError } from '../src/store.js';
import { actionOverview } from '../web/build3.js';
import { makeNode, wp01 } from './fixtures/wp01.js';

const FIXED = Date.parse('2026-12-17T17:00:00.000Z');
const STATUS_ORDER = ['Not Started', 'In Progress', 'Completed', 'Blocked', 'Canceled'];

function seed(store, title, nodes) {
  const ws = store.create(title);
  store.save(ws.id, {
    graph: { ...ws, nodes, edges: [] }, revision: 0, saveId: randomUUID(), uploads: [], displayName: 'WP01 QA',
  });
  return ws.id;
}

test('metrics search reconciles oracle cards by stable IDs with literal counts and saved Overview', t => {
  const store = openStore(':memory:', { now: () => FIXED });
  t.after(store.close);
  const summaryId = seed(store, wp01.summary.workspace.title, [...wp01.summary.nodes, ...wp01.summary.excluded]);
  const emptyId = seed(store, wp01.empty.workspace.title, []);
  const canceledId = seed(store, wp01.allCanceled.workspace.title, wp01.allCanceled.workspace.nodes);
  const dupAId = seed(store, wp01.duplicateTitles.workspaceA.title, wp01.duplicateTitles.workspaceA.nodes);
  const dupBId = seed(store, wp01.duplicateTitles.workspaceB.title, wp01.duplicateTitles.workspaceB.nodes);

  const hits = store.search('', { metrics: true });
  const cards = new Map(hits.map(hit => [hit.id, hit]));
  assert.equal(hits.length, 5);
  assert.ok(hits.every(hit => !Object.hasOwn(hit, 'nodeId')));
  for (const [id, expected] of [
    [summaryId, wp01.summary.expected],
    [emptyId, wp01.empty.expected],
    [canceledId, wp01.allCanceled.expected],
    [dupAId, wp01.duplicateTitles.expected.workspaceA],
    [dupBId, wp01.duplicateTitles.expected.workspaceB],
  ]) {
    assert.deepEqual(cards.get(id).actionSummary, expected);
    assert.equal(cards.get(id).asOf, '2026-12-17T17:00:00.000Z');
  }

  const saved = store.load(summaryId);
  const overview = actionOverview(saved, FIXED);
  assert.deepEqual(new Set(overview.map(row => row.id)), new Set(wp01.summary.nodes.map(node => node.id)));
  const byStatus = Object.fromEntries(STATUS_ORDER.map(status =>
    [status, overview.filter(row => row.status === status).length]));
  const total = overview.length;
  const completed = byStatus.Completed;
  const canceled = byStatus.Canceled;
  const eligible = total - canceled;
  const reconciled = {
    total,
    open: eligible - completed,
    completed,
    canceled,
    overdue: overview.filter(row => row.overdue).length,
    completion: eligible ? Math.round(completed * 1000 / eligible) / 10 : null,
    byStatus,
  };
  assert.deepEqual(reconciled, wp01.summary.expected);
  assert.deepEqual(cards.get(summaryId).actionSummary, reconciled);
});

test('metrics search calls now once per read; mixed, node-only, category and plain hits keep their contract', t => {
  let calls = 0;
  const store = openStore(':memory:', { now: () => { calls++; return FIXED; } });
  t.after(store.close);
  const first = makeNode({ title: 'First needle action', status: 'Completed', due: '2026-12-17' });
  const fact = makeNode({ cat: 1, title: 'Fact record', sideNote: 'Second NEEDLE mention' });
  const third = makeNode({ title: 'Third needle task', sideNote: 'needle again', status: 'In Progress', due: '2026-12-20' });
  const unique = makeNode({ cat: 1, title: 'OnlyNodeWord' });
  const unrelated = makeNode({ cat: 4, title: 'Unrelated work', status: 'Blocked' });
  const other = makeNode({ title: 'Another needle node' });
  const ws1 = seed(store, 'Needle Program', [first, fact, third, unique, unrelated]);
  const ws2 = seed(store, 'Other Synthetic', [other]);
  const category = store.changeCategory(null, 'Synthetic Category');
  store.assignCategory(ws1, category.id, null);

  calls = 0;
  const mixed = store.search('needle', { metrics: true });
  assert.equal(calls, 1);
  assert.equal(mixed.length, 5);
  const summaries = mixed.filter(hit => !Object.hasOwn(hit, 'nodeId'));
  const nodeHits = mixed.filter(hit => Object.hasOwn(hit, 'nodeId'));
  assert.equal(summaries.length, 1);
  assert.equal(summaries[0].id, ws1);
  assert.equal(summaries[0].categoryId, category.id);
  assert.equal(summaries[0].asOf, '2026-12-17T17:00:00.000Z');
  assert.deepEqual(summaries[0].actionSummary, {
    total: 2, open: 1, completed: 1, canceled: 0, overdue: 0, completion: 50.0,
    byStatus: { 'Not Started': 0, 'In Progress': 1, Completed: 1, Blocked: 0, Canceled: 0 },
  });
  assert.deepEqual(nodeHits.map(hit => hit.nodeId).sort(), [first.id, fact.id, third.id, other.id].sort());
  assert.ok(nodeHits.every(hit => !Object.hasOwn(hit, 'actionSummary') && !Object.hasOwn(hit, 'asOf')));
  assert.ok(nodeHits.filter(hit => hit.id === ws1).every(hit => hit.categoryId === category.id));
  assert.equal(nodeHits.find(hit => hit.nodeId === fact.id).cat, 1);

  calls = 0;
  const plain = store.search('needle');
  assert.equal(calls, 0);
  assert.equal(plain.length, 5);
  assert.ok(plain.every(hit => !Object.hasOwn(hit, 'actionSummary') && !Object.hasOwn(hit, 'asOf')));
  assert.equal(plain.find(hit => hit.id === ws1 && !Object.hasOwn(hit, 'nodeId')).categoryId, category.id);

  calls = 0;
  const nodeOnly = store.search('onlynodeword', { metrics: true });
  assert.equal(calls, 1);
  assert.equal(nodeOnly.length, 1);
  assert.equal(nodeOnly[0].nodeId, unique.id);
  assert.equal(Object.hasOwn(nodeOnly[0], 'actionSummary'), false);
  assert.equal(Object.hasOwn(nodeOnly[0], 'asOf'), false);

  calls = 0;
  const all = store.search('', { metrics: true });
  assert.equal(calls, 1);
  assert.equal(all.length, 2);
  assert.ok(all.every(hit => !Object.hasOwn(hit, 'nodeId')));
  const ws2Card = all.find(hit => hit.id === ws2).actionSummary;
  assert.equal(ws2Card.total, 1);
  assert.equal(ws2Card.open, 1);
  assert.equal(ws2Card.completion, 0);
});

test('workspace-title metrics summary includes a non-matching Action from that workspace', t => {
  const store = openStore(':memory:', { now: () => FIXED });
  t.after(store.close);
  const matched = makeNode({ title: 'Needle task', status: 'Completed', due: '2026-12-17' });
  const nonMatching = makeNode({ title: 'Different Action', status: 'In Progress', due: '2026-12-20' });
  const fact = makeNode({ cat: 1, title: 'Needle fact' });
  const id = seed(store, 'Needle workspace', [matched, nonMatching, fact]);
  const hits = store.search('needle', { metrics: true });
  const summary = hits.find(hit => hit.id === id && !Object.hasOwn(hit, 'nodeId'));
  const nodeIds = hits.filter(hit => hit.id === id && Object.hasOwn(hit, 'nodeId')).map(hit => hit.nodeId).sort();
  assert.deepEqual(nodeIds, [matched.id, fact.id].sort());
  assert.equal(nodeIds.includes(nonMatching.id), false);
  assert.deepEqual(summary.actionSummary, {
    total: 2, open: 1, completed: 1, canceled: 0, overdue: 0, completion: 50.0,
    byStatus: { 'Not Started': 0, 'In Progress': 1, Completed: 1, Blocked: 0, Canceled: 0 },
  });
});

test('metrics/node search NFC-normalizes stored Thai titles and sideNotes; Latin query ignores case', t => {
  const store = openStore(':memory:', { now: () => FIXED });
  t.after(store.close);
  // Same canonically equivalent, reordered input as the fixture's unnormalized Thai title.
  const reordered = '\u0E1C\u0E49\u0E39\u0E14\u0E39\u0E41\u0E25';
  const sideOnly = makeNode({ title: 'บันทึกช่วยจำ', sideNote: reordered + ' ประจำวัน' });
  const id = seed(store, wp01.thaiNfc.workspace.title, [...wp01.thaiNfc.workspace.nodes, sideOnly]);
  const expected = wp01.thaiNfc.expected;
  const ids = [...expected.nfcMatchIds, sideOnly.id].sort();

  const hits = store.search(expected.nfcQuery, { metrics: true });
  assert.equal(hits.length, 3);
  assert.deepEqual(hits.map(hit => hit.nodeId).sort(), ids);
  assert.ok(hits.every(hit => hit.id === id && Object.hasOwn(hit, 'nodeId') &&
    !Object.hasOwn(hit, 'actionSummary') && !Object.hasOwn(hit, 'asOf')));
  assert.equal(hits.find(hit => hit.nodeId === sideOnly.id).nodeTitle, 'บันทึกช่วยจำ');

  const fromReordered = store.search(reordered, { metrics: true });
  assert.deepEqual(fromReordered.map(hit => hit.nodeId).sort(), ids);

  const latin = store.search('VISIT', { metrics: true });
  assert.equal(latin.length, expected.latinMatchCount);
  assert.deepEqual(latin.map(hit => hit.nodeId), expected.latinMatchIds);
  assert.ok(!Object.hasOwn(latin[0], 'actionSummary') && !Object.hasOwn(latin[0], 'asOf'));
});

test('Trash lifecycle hides child and parent, restores by stable ID, and purge never adds counts', t => {
  let time = FIXED;
  const store = openStore(':memory:', { now: () => time });
  t.after(store.close);
  const { workspace, baselineNodes, expected } = wp01.draftTrash;
  const id = seed(store, workspace.title, baselineNodes);
  const [done, active] = baselineNodes;
  const actor = { id: randomUUID(), displayName: 'WP01 QA' };
  const visibility = (subject, restore = false) => {
    const expectedRevision = subject === id
      ? (store.trash().find(item => item.id === id && item.subject === id)?.revision ?? store.revision(id))
      : store.revision(id);
    return store.setVisibility(id, subject, expectedRevision, restore, actor);
  };
  const card = () => store.search('', { metrics: true })
    .find(hit => hit.id === id && !Object.hasOwn(hit, 'nodeId'));
  const actionIds = () => store.load(id).nodes.filter(node => node.cat === 3).map(node => node.id).sort();

  assert.deepEqual(card().actionSummary, expected.committed);
  assert.deepEqual(actionIds(), [done.id, active.id].sort());

  visibility(active.id);
  assert.deepEqual(card().actionSummary, expected.childTrashed);
  assert.deepEqual(actionIds(), [done.id]);
  assert.equal(store.search(active.title, { metrics: true }).length, 0);

  visibility(id);
  assert.equal(card(), undefined);
  assert.equal(store.search('', { metrics: true }).some(hit => hit.id === id), false);
  assert.throws(() => store.load(id), error => error instanceof RequestError &&
    error.status === 409 && error.code === 'TRASHED' && error.message === 'PDCA นี้อยู่ใน Trash');

  visibility(id, true);
  assert.deepEqual(card().actionSummary, expected.parentRestoredChildStillTrashed);
  assert.deepEqual(actionIds(), [done.id]);

  visibility(active.id, true);
  assert.deepEqual(card().actionSummary, expected.childRestored);
  assert.deepEqual(actionIds(), [done.id, active.id].sort());

  visibility(active.id);
  time = store.trash().find(item => item.subject === active.id).expires;
  store.purge();
  store.purge();
  assert.deepEqual(card().actionSummary, expected.childTrashed);
  assert.deepEqual(actionIds(), [done.id]);
  assert.equal(store.load(id).nodes.some(node => node.id === active.id), false);

  visibility(id);
  time = store.trash().find(item => item.id === id && item.subject === id).expires;
  store.purge();
  store.purge();
  assert.equal(card(), undefined);
  assert.equal(store.search('', { metrics: true }).length, 0);
  assert.equal(store.trash().some(item => item.id === id), false);
  assert.throws(() => store.load(id), error => error instanceof RequestError &&
    error.status === 404 && error.code === undefined && error.message === 'ไม่พบ PDCA');
});

test('query and Overview reads perform no visible store writes and exclude trashed nodes', t => {
  const store = openStore(':memory:', { now: () => FIXED });
  t.after(store.close);
  const { workspace, baselineNodes, expected } = wp01.draftTrash;
  const id = seed(store, workspace.title, baselineNodes);
  const active = baselineNodes[1];
  store.setVisibility(id, active.id, store.revision(id), false, { id: randomUUID(), displayName: 'WP01 QA' });
  const before = {
    revision: store.revision(id),
    graph: store.load(id),
    trash: store.trash(),
    audit: store.auditLog(),
    history: store.history(id),
  };

  const metricHits = store.search('ร่าง', { metrics: true });
  assert.equal(metricHits.length, 1);
  assert.deepEqual(metricHits[0].actionSummary, expected.childTrashed);
  const nodeHits = store.search('งาน', { metrics: true });
  assert.equal(nodeHits.length, 1);
  assert.equal(nodeHits[0].nodeId, baselineNodes[0].id);
  assert.equal(Object.hasOwn(nodeHits[0], 'actionSummary'), false);
  store.search('');
  actionOverview(before.graph, FIXED);

  assert.equal(store.revision(id), before.revision);
  assert.deepEqual(store.load(id), before.graph);
  assert.deepEqual(store.trash(), before.trash);
  assert.deepEqual(store.auditLog(), before.audit);
  assert.deepEqual(store.history(id), before.history);
});

test('real save of draftTrash draftNodes changes committed metrics from baseline to saved', t => {
  const store = openStore(':memory:', { now: () => FIXED });
  t.after(store.close);
  const { workspace, baselineNodes, draftNodes, expected } = wp01.draftTrash;
  const id = seed(store, workspace.title, baselineNodes);
  const card = () => store.search('', { metrics: true })
    .find(hit => hit.id === id && !Object.hasOwn(hit, 'nodeId'));
  assert.deepEqual(card().actionSummary, expected.committed);

  const before = store.load(id);
  const saved = store.save(id, {
    graph: { ...before, nodes: draftNodes, edges: [] },
    revision: before.revision, saveId: randomUUID(), displayName: 'WP01 QA', uploads: [],
  });
  assert.equal(saved.revision, before.revision + 1);
  assert.deepEqual(card().actionSummary, expected.draftSaved);
  const overview = actionOverview(store.load(id), FIXED);
  assert.deepEqual(new Set(overview.map(row => row.id)), new Set(draftNodes.map(node => node.id)));
  assert.equal(overview.length, 3);
  assert.equal(overview.filter(row => row.status === 'Canceled').length, 1);
});

test('malformed persisted Action makes metrics search throw RequestError 500 without repair', t => {
  const dir = mkdtempSync(join(tmpdir(), 'pdca-wp01-'));
  const file = join(dir, 'test.sqlite');
  const store = openStore(file);
  t.after(() => { store.close(); rmSync(dir, { recursive: true, force: true }); });
  const id = seed(store, 'Malformed persisted Action', [makeNode({ title: 'Bad Action', status: 'Completed' })]);
  const db = new DatabaseSync(file);
  const graph = JSON.parse(db.prepare('SELECT graph FROM workspaces WHERE id = ?').get(id).graph);
  graph.nodes[0].status = 'Not A Status';
  const badJson = JSON.stringify(graph);
  db.prepare('UPDATE workspaces SET graph = ? WHERE id = ?').run(badJson, id);
  db.close();

  assert.throws(() => store.search('', { metrics: true }), error =>
    error instanceof RequestError && error.status === 500 &&
    error.message === 'ข้อมูล Action ที่บันทึกไว้ไม่ถูกต้อง');
  assert.equal(store.search('').length, 1);
  const verify = new DatabaseSync(file);
  assert.equal(verify.prepare('SELECT graph FROM workspaces WHERE id = ?').get(id).graph, badJson);
  verify.close();
});
