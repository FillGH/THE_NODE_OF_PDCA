import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { actionRows, actionSummary, bangkokDate } from '../web/action-metrics.js';
import { actionOverview, installRecords } from '../web/build3.js';
import { makeNode, wp01 } from './fixtures/wp01.js';

const STATUSES = ['Not Started', 'In Progress', 'Completed', 'Blocked', 'Canceled'];
const OVERVIEW_NOW = Date.parse('2026-12-17T17:00:00.000Z');

function makeDom() {
  const elements = new Map();
  const simple = id => {
    let html = '';
    const listeners = new Map();
    const el = {
      id,
      dataset: {},
      open: false,
      textContent: '',
      checked: true,
      indeterminate: false,
      get innerHTML() { return html; },
      set innerHTML(value) { html = value; },
      addEventListener(type, fn) { listeners.set(type, fn); },
      fire(type, event = {}) { return listeners.get(type)?.(event); },
      replaceChildren() { html = ''; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      showModal() { el.open = true; },
      close() { el.open = false; el.fire('close'); },
    };
    return el;
  };
  for (const id of ['recordDialog', 'recordFilters', 'recordList', 'recordError', 'recordTitle',
    'closeRecords', 'showOverview', 'showHistory', 'showTrash', 'showAudit', 'trashPdca',
    'drawerContent', 'showExport', 'actionFilter']) elements.set(id, simple(id));
  const filter = elements.get('actionFilter');
  const allBox = { checked: true, indeterminate: false };
  const boxes = STATUSES.map(value => ({ value, checked: true }));
  filter.querySelector = selector => selector === '[data-all-statuses]' ? allBox : null;
  filter.querySelectorAll = selector => selector === '[data-status]' ? boxes :
    selector === '[data-status]:checked' ? boxes.filter(box => box.checked) : [];
  return { elements, boxes, allBox, document: { getElementById: id => elements.get(id) ?? null } };
}

function withDom(run) {
  const previous = globalThis.document;
  const dom = makeDom();
  globalThis.document = dom.document;
  try { return run(dom); }
  finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
}

function overviewHtml(workspace, saved) {
  return withDom(({ elements }) => {
    installRecords({ savedWorkspace: () => saved }, () => workspace, () => {});
    elements.get('showOverview').fire('click');
    return elements.get('recordList').innerHTML;
  });
}

test('oracle summaries, 0/nonzero completion, midnight boundaries and Overview rows', () => {
  const { summary, empty, allCanceled, duplicateTitles, draftTrash } = wp01;
  const merged = { nodes: [...summary.nodes, ...summary.excluded] };
  assert.deepEqual(actionSummary(merged, summary.today), summary.expected);
  assert.deepEqual(actionSummary(empty.workspace, empty.today), empty.expected);
  assert.deepEqual(actionSummary(allCanceled.workspace, allCanceled.today), allCanceled.expected);
  assert.deepEqual(actionSummary(duplicateTitles.workspaceA, duplicateTitles.today), duplicateTitles.expected.workspaceA);
  assert.deepEqual(actionSummary(duplicateTitles.workspaceB, duplicateTitles.today), duplicateTitles.expected.workspaceB);
  assert.deepEqual(
    actionSummary({ nodes: [...duplicateTitles.workspaceA.nodes, ...duplicateTitles.workspaceB.nodes] }, duplicateTitles.today),
    duplicateTitles.expected.combined,
  );

  // 0/nonzero: completed is 0 over a nonzero eligible denominator => 0, not N/A.
  const zeroNonzero = { nodes: [
    makeNode({ title: 'Open A', status: 'Not Started', due: '2026-12-18' }),
    makeNode({ title: 'Open B', status: 'In Progress', due: '2026-12-20' }),
    makeNode({ title: 'Canceled', status: 'Canceled', due: '2026-12-01' }),
  ] };
  assert.deepEqual(actionSummary(zeroNonzero, '2026-12-18'), {
    total: 3, open: 2, completed: 0, canceled: 1, overdue: 0, completion: 0,
    byStatus: { 'Not Started': 1, 'In Progress': 1, Completed: 0, Blocked: 0, Canceled: 1 },
  });
  assert.deepEqual(actionSummary({ nodes: draftTrash.baselineNodes }, draftTrash.today), draftTrash.expected.committed);
  assert.deepEqual(actionSummary({ nodes: draftTrash.draftNodes }, draftTrash.today), draftTrash.expected.draftSaved);

  for (const boundary of summary.boundaries) {
    assert.equal(bangkokDate(Date.parse(boundary.asOf)), boundary.today);
    const result = actionSummary(merged, boundary.today);
    assert.equal(result.total, summary.expected.total);
    assert.equal(result.completion, summary.expected.completion);
    assert.equal(result.overdue, boundary.overdue);
    assert.equal(actionRows(merged, boundary.today).filter(row => row.overdue).length, boundary.overdue);
    const overview = actionOverview(merged, Date.parse(boundary.asOf));
    assert.equal(overview.length, summary.expected.total);
    assert.equal(overview.filter(row => row.overdue).length, boundary.overdue);
  }
});

test('actionRows/actionSummary reject malformed workspaces, IDs, categories, Action fields and dates', () => {
  const valid = () => ({ nodes: [makeNode({ title: 'Valid', status: 'In Progress', due: '2026-12-18' })] });
  for (const workspace of [null, {}, { nodes: 'not-an-array' }]) {
    assert.throws(() => actionSummary(workspace, '2026-12-18'), /Invalid workspace nodes/);
  }
  const duplicateId = randomUUID();
  const malformedIds = [
    { nodes: [makeNode({ id: '' })] },
    { nodes: [makeNode({ id: 42 })] },
    { nodes: [makeNode({ id: 'not-a-uuid' })] },
    { nodes: [makeNode({ id: 'ABCDEFAB-CDEF-4ABC-8ABC-ABCDEFABCDEF' })] }, // UUID must be lowercase
  ];
  for (const workspace of malformedIds) {
    assert.throws(() => actionRows(workspace, '2026-12-18'), /Invalid node id/);
    assert.throws(() => actionSummary(workspace, '2026-12-18'), /Invalid node id/);
  }
  const duplicate = { nodes: [makeNode({ id: duplicateId }), makeNode({ id: duplicateId, cat: 1 })] };
  assert.throws(() => actionRows(duplicate, '2026-12-18'), /Duplicate node id/);
  assert.throws(() => actionSummary(duplicate, '2026-12-18'), /Duplicate node id/);

  const malformed = [
    { nodes: [makeNode({ cat: 7 })] },
    { nodes: [makeNode({ cat: null })] },
    { nodes: [makeNode({ cat: '3' })] },
    { nodes: [makeNode({ title: 7 })] },
    { nodes: [makeNode({ title: undefined })] },
    { nodes: [makeNode({ sideNote: null })] },
    { nodes: [makeNode({ sideNote: 7 })] },
    { nodes: [makeNode({ sideNote: undefined })] },
    { nodes: [makeNode({ pic: null })] },
    { nodes: [makeNode({ pic: 7 })] },
    { nodes: [makeNode({ status: 'Done' })] },
    { nodes: [makeNode({ status: undefined })] },
    { nodes: [makeNode({ due: '2026-02-30' })] },
    { nodes: [makeNode({ due: '0000-01-01' })] },
    { nodes: [makeNode({ due: '2026-12-18T00:00:00Z' })] },
    { nodes: [makeNode({ due: undefined })] },
  ];
  for (const workspace of malformed) {
    assert.throws(() => actionRows(workspace, '2026-12-18'), /Invalid/);
    assert.throws(() => actionSummary(workspace, '2026-12-18'), /Invalid/);
  }
  for (const today of ['2026-02-30', '0000-01-01', '2026-12-18T00:00:00Z', '2026/12/18']) {
    assert.throws(() => actionRows(valid(), today), /Invalid Bangkok date/);
    assert.throws(() => actionSummary(valid(), today), /Invalid Bangkok date/);
  }
  // Only Actions contribute to the metrics, so other categories skip Action field checks.
  const nonAction = makeNode({ cat: 1, title: 7, sideNote: null, pic: null, status: 'Not An Action Status', due: 'not-a-date' });
  const result = actionSummary({ nodes: [nonAction, ...valid().nodes] }, '2026-12-18');
  assert.equal(result.total, 1);
  assert.equal(result.open, 1);
});

test('Overview uses one committed snapshot and never falls back to unsaved draft state', t => {
  t.mock.method(Date, 'now', () => OVERVIEW_NOW);
  const missing = 'Action Overview ไม่พร้อมใช้งาน: ไม่พบข้อมูลที่บันทึกแล้วของ PDCA นี้';
  const malformed = 'Action Overview ไม่พร้อมใช้งาน: ข้อมูล Action ที่บันทึกไว้ไม่ถูกต้อง';
  const { workspace, baselineNodes, draftNodes, draftNewId } = wp01.draftTrash;
  const saved = { ...workspace, nodes: baselineNodes };
  const draft = { ...workspace, nodes: draftNodes };

  let html = overviewHtml(draft, null);
  assert.ok(html.includes(missing), 'missing saved snapshot must be explicit');
  assert.ok(!html.includes('Action ทั้งหมด'));

  html = overviewHtml(draft, { ...saved, id: randomUUID() });
  assert.ok(html.includes(missing), 'wrong committed snapshot ID must not fall back to draft');

  const badSaved = { ...saved, nodes: [...saved.nodes, makeNode({ id: draftNewId, status: 'Done' })] };
  html = overviewHtml(draft, badSaved);
  assert.ok(html.includes(malformed), 'malformed saved Action must be explicit');
  assert.ok(!html.includes('Action ทั้งหมด'));

  withDom(({ elements }) => {
    // A save acknowledgement can arrive before the server's next full snapshot.
    const acknowledged = { ...draft, revision: 5 };
    let committed = { ...saved, revision: 4 };
    const records = installRecords({ savedWorkspace: () => committed }, () => acknowledged, () => {});
    elements.get('showOverview').fire('click');
    const list = elements.get('recordList');
    assert.match(list.innerHTML, /กำลังรอข้อมูลที่บันทึกล่าสุด/);
    assert.ok(!list.innerHTML.includes('Action ทั้งหมด'));
    assert.ok(!list.innerHTML.includes('งานใหม่ในร่าง'));

    committed = { ...saved, revision: acknowledged.revision };
    records.refresh();
    assert.match(list.innerHTML, /Action ทั้งหมด 2/);
    assert.equal((list.innerHTML.match(/data-open-action=/g) ?? []).length, 2);
    assert.ok(list.innerHTML.includes('งานที่บันทึกเสร็จ'));
    assert.ok(list.innerHTML.includes('งานที่กำลังทำ'));
    assert.ok(!list.innerHTML.includes('งานใหม่ในร่าง'));
  });
});

test('Overview distribution denominator is all saved rows; status filter trims only the table', t => {
  t.mock.method(Date, 'now', () => OVERVIEW_NOW);
  const { workspace, baselineNodes, draftNodes } = wp01.draftTrash;
  const saved = { ...workspace, nodes: baselineNodes };
  const draft = { ...workspace, nodes: draftNodes };
  withDom(({ elements, boxes }) => {
    installRecords({ savedWorkspace: () => saved }, () => draft, () => {});
    elements.get('showOverview').fire('click');
    const list = elements.get('recordList');
    let html = list.innerHTML;
    assert.match(html, /Action ทั้งหมด 2/);
    assert.match(html, /เกินกำหนด 0/);
    for (const [status, count, percent] of [
      ['Not Started', 0, '0%'], ['In Progress', 1, '50%'], ['Completed', 1, '50%'],
      ['Blocked', 0, '0%'], ['Canceled', 0, '0%'],
    ]) {
      assert.ok(html.includes(`<span>${status}</span><strong>${count}</strong><span>${percent}</span>`), status);
    }
    assert.equal((html.match(/data-open-action=/g) ?? []).length, 2);
    assert.ok(html.includes('งานที่บันทึกเสร็จ'));
    assert.ok(html.includes('งานที่กำลังทำ'));
    assert.ok(!html.includes('งานใหม่ในร่าง'));

    for (const box of boxes) box.checked = box.value === 'Completed';
    elements.get('actionFilter').fire('change', { target: boxes[1] });
    html = list.innerHTML;
    // Distribution still divides by both saved rows, not the one filtered row.
    assert.ok(html.includes('<span>In Progress</span><strong>1</strong><span>50%</span>'));
    assert.ok(html.includes('<span>Completed</span><strong>1</strong><span>50%</span>'));
    assert.ok(html.includes('<span>Canceled</span><strong>0</strong><span>0%</span>'));
    assert.match(html, /Action ทั้งหมด 2/);
    const table = html.slice(html.indexOf('<div class="action-table">'));
    assert.equal((table.match(/data-open-action=/g) ?? []).length, 1);
    assert.ok(table.includes('งานที่บันทึกเสร็จ'));
    assert.ok(!table.includes('งานที่กำลังทำ'));
  });
});
