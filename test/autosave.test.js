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

async function openEditor(t, onRequest = () => {}) {
  const { sent, deliver } = channelFor(t);
  function element() {
    const listeners = new Map();
    return {
      dataset: {}, options: [], value: '', classList: { contains: () => false, remove() {} },
      addEventListener(name, fn) { listeners.set(name, fn); },
      fire(name) { return listeners.get(name)({ preventDefault() {} }); },
      append() {}, replaceChildren() {}, open: false,
      showModal() { this.open = true; }, close() { this.open = false; }, querySelector: element,
    };
  }
  const elements = new Map();
  const el = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  globalThis.document = { getElementById: el, createElement: element, querySelector: element };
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
    if (path.endsWith('/edit/n') || (path.endsWith('/tab') && method === 'POST')) owns = true;
    const unchanged = new URL(path, 'http://localhost').searchParams.get('revision') === String(workspace.revision);
    const response = Response.json({ ...(!unchanged && { workspace }), revision: workspace.revision,
      editTab: owns ? { token: 'tab' } : null, locks: owns ? [{ nodeId: 'n', mine: true, token: 'lock' }] : [] });
    await onRequest(path);
    return response;
  });
  const editor = installWorkspaces({
    onOpen(ws) { current = ws; }, onSync() {}, onHome() {}, canvasBusy: () => false,
  });
  await el('identityForm').fire('submit');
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
  return { actor, current, editor, el, sent, deliver, interrupt, workspace, writes };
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
  await deliver({ session: actor.id, type: 'draft-request' });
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
