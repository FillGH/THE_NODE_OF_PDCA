import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ApiError, autosave } from '../web/autosave.js';
import * as changes from '../web/changes.js';
import { browserSession } from '../web/session.js';
import { installWorkspaces } from '../web/workspaces.js';

test('FIX01 F3: guard successive layout saves and batches of positions only from a known common revision', () => {
  const positions = ['a', 'b'].map(id => ({ kind: 'position', id }));
  const layout = [{ kind: 'layout' }];
  let known = 7;
  assert.equal(changes.guardedRevision(positions.slice(1), known), null);
  assert.equal(changes.guardedRevision(positions, known), 7);
  assert.equal(changes.guardedRevision([{ kind: 'content' }], known, true), 7);
  known = changes.acknowledgedRevision(known, { previousRevision: 7, revision: 8 });
  assert.equal(changes.guardedRevision(layout, known), 8);
  known = changes.acknowledgedRevision(known, { previousRevision: 8, revision: 9 });
  assert.equal(changes.guardedRevision(positions, known), 9);
  // A peer wrote r10; even a no-op reply at r10 cannot certify that we saw it.
  for (const reply of [{ previousRevision: 10, revision: 10 }, { previousRevision: 10, revision: 11 }, { revision: 10 }]) {
    assert.equal(changes.acknowledgedRevision(known, reply), 9);
  }
});

test('a late acknowledgement does not clear newer edits and ambiguous retries keep the original snapshot', async () => {
  const attempts = [];
  const states = [];
  let draft = 'first';
  let firstReply;
  const saver = autosave({
    snapshot: () => draft,
    send: async body => {
      attempts.push(body);
      if (attempts.length === 1) await new Promise((resolve, reject) => { firstReply = reject; });
      if (attempts.length === 3) assert.equal(saver.dirty(), true);
      return { revision: attempts.length };
    },
    acknowledge: () => {},
    show: state => states.push(state),
  });
  saver.mark();
  const saving = saver.flush();
  draft = 'newer';
  saver.mark();
  firstReply(new Error('response lost'));
  assert.equal(await saving, false);
  assert.equal(saver.dirty(), true);
  assert.equal(states.at(-1), 'error');
  assert.equal(await saver.flush(), true);
  assert.deepEqual(attempts, ['first', 'first', 'newer']);
  assert.equal(saver.dirty(), false);
  assert.equal(states.at(-1), 'saved');
});

test('retry after a definite rejection uses the newest draft', async () => {
  const attempts = [];
  let draft = 'rejected';
  const saver = autosave({
    snapshot: () => draft,
    async send(body) {
      attempts.push(body);
      if (attempts.length === 1) throw new ApiError('write rolled back');
      return {};
    },
    acknowledge: () => {},
    show: () => {},
  });
  saver.mark();
  assert.equal(await saver.flush(), false);
  draft = 'fixed';
  saver.mark();
  assert.equal(await saver.flush(), true);
  assert.deepEqual(attempts, ['rejected', 'fixed']);
});

// Simulate delivery order at the browser boundary. Real Edge exercises both
// tabs with HTTP and SQLite separately, including confirmation and discard.
function channelFor(t) {
  const sent = [];
  let receive;
  t.mock.timers.enable({ apis: ['setInterval', 'setTimeout'] });
  const original = globalThis.BroadcastChannel;
  globalThis.BroadcastChannel = class {
    addEventListener(name, listener) { assert.equal(name, 'message'); receive = listener; }
    postMessage(message) { sent.push(structuredClone(message)); }
  };
  t.after(() => { globalThis.BroadcastChannel = original; });
  return { sent, deliver: data => receive({ data }) };
}

async function openEditor(t, onRequest = () => {}, join = false) {
  const { sent, deliver } = channelFor(t);
  function element() {
    const listeners = new Map();
    return {
      dataset: {}, options: [], value: '', classList: { contains: () => false, remove() {} },
      addEventListener(name, fn) { listeners.set(name, fn); },
      fire(name) { return listeners.get(name)({ preventDefault() {} }); },
      append() {}, replaceChildren() {}, select() {}, removeAttribute() {}, open: false,
      showModal() { this.open = true; }, close() { this.open = false; }, querySelector: element,
    };
  }
  const elements = new Map();
  const el = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  globalThis.document = { getElementById: el, createElement: element, querySelector: element,
    querySelectorAll: () => [...elements.values()].filter(item => item.open) };
  globalThis.window = element();
  t.after(() => { delete globalThis.window; delete globalThis.document; });
  const actor = { id: 'session', token: 'synthetic', displayName: 'A' };
  const workspace = { id: 'w', revision: 1, title: 'W', edges: [], nodes: [
    { id: 'n', cat: 3, title: 'Action', sideNote: 'saved', status: 'In Progress', pic: 'A', due: '', images: [], documents: [] },
  ] };
  let current, owns = false;
  const writes = [];
  t.mock.method(globalThis, 'fetch', async (path, { method }) => {
    if (method === 'PUT') writes.push(path);
    if (path === '/api/session') return Response.json(actor);
    if (path === '/api/pdca') return Response.json(workspace);
    const result = await onRequest(path, method);
    if (result) return result;
    if (path.endsWith('/edit/n') || (path.endsWith('/tab') && method === 'POST')) owns = true;
    if (path.endsWith('/tab') && method === 'DELETE') owns = false;
    const unchanged = new URL(path, 'http://localhost').searchParams.get('revision') === String(workspace.revision);
    return Response.json({ ...(!unchanged && { workspace }), revision: workspace.revision,
      editTab: owns ? { token: 'tab' } : null, locks: owns ? [{ nodeId: 'n', mine: true, token: 'lock' }] : [] });
  });
  const editor = installWorkspaces({
    onOpen(ws) { current = ws; }, onSync() {}, onHome() {}, canvasBusy: () => false,
  });
  if (join) {
    t.mock.timers.tick(1);
    const { ask } = sent.find(event => event.type === 'discover');
    await deliver({ type: 'join', actor, session: actor.id, ask });
  } else await el('identityForm').fire('submit');
  el('pdcaName').value = 'W';
  await el('pdcaForm').fire('submit');
  async function interrupt(text) {
    assert.equal(await editor.editNode('n', () => true), true);
    current.nodes[0].sideNote = text;
    editor.markNode('n');
    window.fire('offline');
    owns = false;
    await window.fire('online');
    assert.equal(el('retrySave').hidden, false);
    assert.equal(current.nodes[0].sideNote, 'saved');
    return sent.findLast(event => event.type === 'draft').draft;
  }
  function siblingDraft(text) {
    const base = changes.graphSnapshot(workspace);
    const graph = structuredClone(base);
    graph.nodes[0].sideNote = text;
    return deliver({ session: actor.id, type: 'draft', draft: { id: workspace.id, draftId: 'pending', base, graph } });
  }
  return { actor, current, editor, el, sent, deliver, interrupt, siblingDraft, workspace, writes };
}

test('FIX01 F3: editing after a refresh leaves the saved Action Overview snapshot untouched', async t => {
  const { current, editor, workspace, writes } = await openEditor(t);
  workspace.revision++;
  workspace.nodes[0].title = 'New peer title';
  assert.equal(await editor.editNode('n', () => true), true);
  assert.equal(current.nodes[0].title, 'New peer title');
  current.nodes[0].status = 'Completed';
  editor.markNode('n');
  assert.deepEqual(editor.savedWorkspace(), workspace);
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a sibling resolving the same blocked draft clears it without erasing a later edit', async t => {
  const { actor, editor, el, sent, deliver, interrupt, workspace, writes } = await openEditor(t);
  const first = await interrupt('first');
  const clear = { session: actor.id, type: 'draft-clear', workspace: workspace.id, draftId: first.draftId };
  await deliver(clear);
  assert.equal(el('retrySave').hidden, true, 'discard in another tab resolves the blocked copy');
  assert.equal(editor.canEditNode('n'), false);
  const second = await interrupt('second');
  assert.notEqual(second.draftId, first.draftId);
  await deliver(clear);
  assert.equal(el('retrySave').hidden, false, 'late clear must not remove a newer draft');
  await deliver({ session: actor.id, type: 'draft-request', tabId: 'joining-reader', ask: 'lookup' });
  assert.equal(sent.at(-1).to, 'joining-reader');
  assert.equal(sent.at(-1).draft.graph.nodes[0].sideNote, 'second');
  await deliver({ ...clear, draftId: second.draftId });
  assert.equal(el('retrySave').hidden, true);
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a clear arriving during a lock check cancels the review, even with a late draft echo', async t => {
  const locked = Promise.withResolvers(), resume = Promise.withResolvers();
  const { actor, el, deliver, interrupt, workspace, writes } = await openEditor(t, async path => {
    if (path.endsWith('/lock/n')) { locked.resolve(); await resume.promise; }
  });
  const draft = await interrupt('discarded');
  const checking = el('retrySave').fire('click');
  await locked.promise;
  await deliver({ session: actor.id, type: 'draft-clear', workspace: workspace.id, draftId: draft.draftId });
  resume.resolve();
  await checking;
  assert.equal(el('draftDialog').open, false, 'the completed check cannot reopen a resolved draft');
  assert.equal(el('retrySave').hidden, true);
  await deliver({ session: actor.id, type: 'draft', draft });
  assert.equal(el('retrySave').hidden, true, 'a second tab answering a draft request too late cannot revive it');
  assert.deepEqual(writes, []);
});

test('FIX01 F3: request a handoff when a sibling draft arrives before the next tab heartbeat', async t => {
  let occupied = true;
  const requests = [];
  const { actor, current, editor, sent, deliver, siblingDraft, workspace, writes } = await openEditor(t, (path, method) => {
    if (path.includes('/state?') && occupied) {
      return Response.json({ revision: 1, editTab: { occupied: true }, locks: [] });
    }
    if (method === 'POST') requests.push(path);
  });
  const message = { session: actor.id, workspace: workspace.id };
  await siblingDraft('sibling edit');
  const pending = editor.editNode('n', () => true);
  await new Promise(resolve => setImmediate(resolve));
  const handoff = sent.find(event => event.type === 'handoff');
  assert.ok(handoff, 'request handoff on the first click even before the next heartbeat');
  assert.deepEqual(requests, [], 'wait for settlement and release before acquiring the Node');
  assert.equal(editor.canEditNode('n'), false);
  workspace.revision++;
  workspace.nodes[0].sideNote = 'sibling edit';
  await deliver({ ...message, type: 'draft-clear', draftId: 'pending' });
  assert.deepEqual(requests, []);
  occupied = false;
  await deliver({ ...message, type: 'handoff-ready', requestId: handoff.requestId });
  assert.equal(await pending, true);
  assert.deepEqual(requests, ['/api/pdca/w/edit/n']);
  assert.equal(editor.canEditNode('n'), true);
  assert.equal(current.nodes[0].sideNote, 'sibling edit');
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a sibling draft without an owner still requires review before editing', async t => {
  const { editor, el, sent, siblingDraft, writes } = await openEditor(t);
  await siblingDraft('needs review');
  assert.equal(await editor.editNode('n', () => true), false);
  assert.equal(editor.canEditNode('n'), false);
  assert.equal(sent.some(event => event.type === 'handoff'), false);
  assert.equal(el('retrySave').hidden, false);
  assert.equal(el('retrySave').disabled, false);
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a surviving reader can pass an orphaned draft to a newly joined tab of the same Session', async t => {
  const { actor, sent, deliver, siblingDraft, workspace, writes } = await openEditor(t);
  await siblingDraft('only surviving copy');
  const request = { type: 'draft-request', session: actor.id, tabId: 'joining-reader', ask: 'lookup' };
  await deliver({ ...request, session: 'unrelated' });
  assert.equal(sent.some(event => event.type === 'draft'), false);
  await deliver(request);
  const reply = sent.find(event => event.type === 'draft');
  assert.equal(reply?.draft.graph.nodes[0].sideNote, 'only surviving copy');
  assert.equal(reply.to, request.tabId);
  assert.equal(reply.ask, request.ask);
  assert.equal(reply.relayed, true);
  await deliver({ type: 'draft-clear', session: actor.id, workspace: workspace.id, draftId: 'pending' });
  await deliver(request);
  assert.equal(sent.filter(event => event.type === 'draft').length, 1, 'discarded content cannot be relayed');
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a delayed reply intended for another tab cannot revive discarded work', async t => {
  const { actor, el, sent, deliver, interrupt, workspace, writes } = await openEditor(t);
  const first = await interrupt('first');
  const message = { session: actor.id, workspace: workspace.id };
  const clear = draft => deliver({ ...message, type: 'draft-clear', draftId: draft.draftId });
  const reply = { session: actor.id, type: 'draft', draft: first, to: 'different-tab' };
  await clear(first);
  const second = await interrupt('second');
  await clear(second);
  await deliver(reply);
  assert.equal(el('retrySave').hidden, true, 'ignore an answer intended for another tab');
  await deliver({ ...message, type: 'draft-request', tabId: 'third-tab', ask: 'lookup' });
  assert.equal(sent.some(event => event.to === 'third-tab'), false);
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a joining tab accepts a surviving copy without overwriting newer messages or a resolution', async t => {
  const { actor, el, sent, deliver, siblingDraft, workspace, writes } = await openEditor(t, undefined, true);
  const request = sent.find(event => event.type === 'draft-request');
  assert.ok(request.tabId && request.ask);
  const base = changes.graphSnapshot(workspace);
  const draft = { id: workspace.id, draftId: 'cached', base, graph: structuredClone(base) };
  draft.graph.nodes[0].sideNote = 'copy from reader';
  const reply = { type: 'draft', session: actor.id, draft, to: request.tabId, ask: request.ask, relayed: true };
  const readBack = async () => {
    await deliver({ type: 'draft-request', session: actor.id, tabId: 'next', ask: 'next-lookup' });
    return sent.at(-1).draft.graph.nodes[0].sideNote;
  };
  await deliver({ ...reply, ask: 'old-discovery' });
  assert.equal(el('retrySave').hidden, true);
  await deliver(reply);
  assert.equal(el('retrySave').hidden, false);
  assert.equal(await readBack(), 'copy from reader');
  await siblingDraft('live edit');
  await deliver(reply);
  await deliver({ ...reply, relayed: false });
  assert.equal(await readBack(), 'live edit');
  await deliver({ session: actor.id, type: 'draft-clear', workspace: workspace.id, draftId: 'pending' });
  await deliver(reply);
  assert.equal(el('retrySave').hidden, true);
  assert.deepEqual(writes, []);
});

test('FIX01 F3: a cancelled ownership check cannot start a late handoff', async t => {
  const reply = Promise.withResolvers();
  let selected = true, checks = 0;
  const { editor, sent, siblingDraft } = await openEditor(t, path => {
    if (path.includes('/state?')) { checks++; return reply.promise; }
  });
  await siblingDraft('pending');
  const pending = editor.editNode('n', () => selected);
  assert.equal(checks, 1);
  selected = false;
  reply.resolve(Response.json({ revision: 1, editTab: { occupied: true }, locks: [] }));
  assert.equal(await pending, false);
  assert.equal(editor.canEditNode('n'), false);
  assert.equal(sent.some(event => event.type === 'handoff'), false);
});

test('FIX01 F3: a handoff acknowledgement alone cannot supersede a newly received draft', async t => {
  let attempts = 0;
  const { actor, editor, sent, deliver, siblingDraft, workspace, el } = await openEditor(t, path => {
    if (path.endsWith('/edit/n') && ++attempts === 1) {
      return Response.json({ code: 'TAB_OCCUPIED', error: 'occupied' }, { status: 409 });
    }
  });
  const pending = editor.editNode('n', () => true);
  await new Promise(resolve => setImmediate(resolve));
  const handoff = sent.find(event => event.type === 'handoff');
  assert.ok(handoff);
  const message = { session: actor.id, workspace: workspace.id };
  await siblingDraft('new draft');
  await deliver({ ...message, type: 'handoff-ready', requestId: handoff.requestId });
  assert.equal(await pending, false);
  assert.equal(attempts, 1);
  assert.equal(editor.canEditNode('n'), false);
  assert.equal(el('retrySave').hidden, false);
});

for (const target of ['Node', 'graph']) {
  test(`FIX01 F3: a draft arriving during a ${target} grant leaves the draft and releases the unused lease`, async t => {
    const requested = Promise.withResolvers(), reply = Promise.withResolvers();
    const actions = [];
    const { editor, el, siblingDraft, workspace, writes } = await openEditor(t, (path, method) => {
      if (method === 'GET') {
        if (actions.at(-1)?.[0] === 'POST') {
          return Response.json({ workspace, revision: workspace.revision, editTab: { token: 'tab' }, locks: [] });
        }
        return;
      }
      actions.push([method, path]);
      if (method === 'POST') { requested.resolve(); return reply.promise; }
    });
    const node = target === 'Node';
    const pending = node ? editor.editNode('n', () => true) : editor.startGraph();
    await requested.promise;
    await siblingDraft('still needs review');
    reply.resolve(Response.json({ workspace, editTab: { token: 'tab' }, createdTab: true,
      locks: node ? [{ nodeId: 'n', mine: true, token: 'lock' }] : [] }));
    assert.equal(await pending, false);
    assert.deepEqual(actions, [['POST', '/api/pdca/w/' + (node ? 'edit/n' : 'tab')], ['DELETE', '/api/pdca/w/tab']]);
    assert.equal(editor.canEditNode('n'), false);
    assert.equal(editor.canEditGraph(), false);
    assert.equal(el('retrySave').hidden, false);
    assert.deepEqual(writes, []);
  });
}

test('FIX01 F5: leaving a page clears the previous name and form defaults before rediscovery', async t => {
  const { el, editor, workspace, writes } = await openEditor(t);
  el('displayName').value = 'prior editor';
  el('renamePdca').fire('click');
  assert.equal(el('pdcaName').defaultValue, workspace.title);
  el('pdcaName').value = 'unconfirmed name';
  window.fire('pagehide');
  assert.equal(el('app').hidden, true);
  assert.equal(el('pdcaDialog').open, false);
  assert.equal(el('pdcaName').value, '');
  assert.equal(el('pdcaName').defaultValue, '');
  assert.equal(el('displayName').value, '');
  assert.equal(editor.savedWorkspace(), undefined);
  assert.deepEqual(writes, []);
});

test('FIX01 F5: ending a Session during tab discovery invalidates a delayed join reply', async t => {
  const { sent, deliver } = channelFor(t);
  let respond;
  t.mock.method(globalThis, 'fetch', () => new Promise(resolve => { respond = resolve; }));
  const entered = [];
  const session = browserSession({ onEnter: who => entered.push(who.id), onExit() {}, onLogin() {} });
  const actor = { id: 'previous', token: 'synthetic' };
  session.discover();
  const joining = deliver({ type: 'join', session: actor.id, ask: sent[0].ask, actor });
  await deliver({ type: 'end', session: actor.id });
  respond(Response.json({ id: actor.id, displayName: 'A' }));
  await joining;
  assert.equal(session.active(), false);
  assert.deepEqual(entered, []);
  assert.equal(sent.some(event => event.type === 'draft-request'), false);
});
