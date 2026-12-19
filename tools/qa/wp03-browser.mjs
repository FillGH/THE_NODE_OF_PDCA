import assert from 'node:assert/strict';

// For the authorized isolated Edge runner only (WP-03B). Invoke after synthetic
// sign-in on a guest DB seeded with the WP-03 fixture described in PROJECT.md:
// `fx` = { P, n } where n.m1/n.r1/n.a1/n.f1 are the node objects.
// `trash(nodeId, restore)` hides/restores a node through the store between steps.
export async function verifyWp03Browser({ js, until, fx, trash }) {
  const click = selector => js(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const rows = () => js(`[...document.querySelectorAll('#yokotenRows button')].map(b=>b.dataset.yokotenNode)`);
  const search = async (q, cat) => {
    await js(`{const r=document.querySelector('#yokotenCats input[value="${cat}"]');r.checked=true;
      const q=document.querySelector('#yokotenQuery');q.value=${JSON.stringify(q)};
      document.querySelector('#yokotenForm').requestSubmit()}`);
  };
  await click('#yokotenNav');
  await until(`document.querySelector('#yokoten').classList.contains('open') && !!document.querySelector('#yokotenTime').textContent`);
  assert.equal(await js(`document.querySelector('#yokotenCats input:checked').value`), '5');
  assert.match(await js(`document.querySelector('#yokotenNotice').textContent`), /ไม่ใช่มาตรฐานที่ได้รับอนุมัติ/);
  assert.equal(await js(`document.querySelectorAll('#yokotenRows tr').length`), 4);

  await search('torque', 'all');
  await until(`document.querySelectorAll('#yokotenRows tr').length===4 && document.querySelector('#yokotenRows button').dataset.yokotenNode==='${fx.n.m1.id}'`);
  assert.deepEqual(await rows(), [fx.n.m1.id, fx.n.r1.id, fx.n.f1.id, fx.n.a1.id]);

  await search('nomatch-xyz', 'all');
  await until(`document.querySelector('#yokotenMessage').textContent.includes('ไม่พบ')`);
  assert.equal(await js(`document.querySelector('#yokotenResults').hidden`), true);

  // Exact stable-ID source navigation and return.
  await search('torque', 'all');
  await until(`!!document.querySelector('[data-yokoten-node="${fx.n.r1.id}"]')`);
  await click(`[data-yokoten-node="${fx.n.r1.id}"]`);
  await until(`document.querySelector('#nodeTitle')?.value==='Result report'`);
  await click('#yokotenNav');
  await until(`document.querySelectorAll('#yokotenRows tr').length>0`);

  // A node trashed after listing is refused explicitly, never substituted.
  await search('torque', 'all');
  await until(`!!document.querySelector('[data-yokoten-node="${fx.n.f1.id}"]')`);
  trash(fx.n.f1.id, false);
  await click(`[data-yokoten-node="${fx.n.f1.id}"]`);
  await until(`!!document.querySelector('#navigationError').textContent && document.querySelectorAll('#yokotenRows tr').length===3`);
  assert.equal(await js(`document.querySelector('#canvasPanel').hidden`), true);
  trash(fx.n.f1.id, true);

  // Failure is explicit and distinct from an empty result; stale replies are ignored.
  try {
    await js(`window.originalFetch=window.fetch;window.fetch=(p,...a)=>String(p).startsWith('/api/yokoten')
      ?Promise.resolve(new Response('{"error":"Synthetic failure"}',{status:500})):originalFetch(p,...a);true`);
    await click('#refreshYokoten');
    await until(`document.querySelector('#yokotenMessage').textContent.includes('Synthetic failure')`);
    assert.equal(await js(`document.querySelectorAll('#yokotenRows tr').length`), 0);
  } finally {
    await js(`window.fetch=window.originalFetch;delete window.originalFetch;true`);
  }
  await click('#refreshYokoten');
  await until(`document.querySelectorAll('#yokotenRows tr').length===4`);

  await click('#sessionEnd');
  await until(`document.querySelector('#identityDialog').open`);
  assert.equal(await js(`document.querySelectorAll('#yokotenRows tr').length`), 0);
  assert.equal(await js(`document.querySelector('#yokotenQuery').value`), '');
}
