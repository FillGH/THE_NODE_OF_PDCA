import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ApiError, autosave } from '../web/autosave.js';
import * as changes from '../web/changes.js';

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
