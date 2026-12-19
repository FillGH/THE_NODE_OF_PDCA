import assert from 'node:assert/strict';

// For the authorized isolated Edge runner only. Invoke after synthetic sign-in
// on a fresh ten-Action board (two of each status, all due 2020-01-01).
// Use a separate guest DB from the WP-01 smoke: this scenario edits one Action.
export async function verifyWp02Browser({ js, until, ws }) {
  const click = selector => js(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const card = `[data-pdca="${ws.id}"][data-node=""]`;
  const target = ws.nodes[1].id;
  const source = `[data-workspace-id="${ws.id}"][data-action-id="${target}"]`;
  const counts = selector => js(`[...document.querySelectorAll('${selector} .metric-strip b')].map(n=>Number(n.textContent))`);
  await until(`!!document.querySelector('${card} .completion')`);
  assert.deepEqual(await counts(card), [10, 6, 2, 2, 6]);
  assert.equal(await js(`document.querySelector('${card} .completion b').textContent`), '25.0%');
  await click('#centerNav');
  await until(`!!document.querySelector('${source}')`);
  assert.deepEqual(await counts('#centerMetrics'), [10, 6, 2, 2, 6]);
  await click('#centerLate');
  await until(`document.querySelectorAll('#centerRows tr').length===6`);
  assert.deepEqual(await counts('#centerMetrics'), [6, 6, 0, 0, 6]);
  await click(source);
  await until(`document.querySelector('#nodeTitle')?.value==='Action 0-1'`);
  await click('#nodeTitle');
  await until(`document.querySelector('#nodeTitle')?.readOnly===false`);
  await js(`{
    const field=document.querySelector('#actionStatus');
    field.value='Completed';
    field.dispatchEvent(new Event('change',{bubbles:true}));
    document.querySelector('#centerNav').click();
  }`);
  await until(`document.querySelectorAll('#centerRows tr').length===5`);
  assert.equal(await js(`document.querySelector('#centerLate').checked`), true);
  assert.equal(await js(`!!document.querySelector('${source}')`), false);
  await click('#resetCenter');
  await until(`!!document.querySelector('${source}')`);
  assert.deepEqual(await counts('#centerMetrics'), [10, 5, 3, 2, 5]);
  await click('#home');
  await until(`document.querySelector('${card} .completion b')?.textContent==='37.5%'`);
  assert.deepEqual(await counts(card), [10, 5, 3, 2, 5]);

  // Delay the earlier full response until a filtered response has rendered.
  // Simulate a failed refresh separately. Restore fetch even on assertion failure.
  try {
    await js(`{
      window.originalFetch=window.fetch;
      window.fetch=async (...args)=>{
        if(!String(args[0]).startsWith('/api/action-center?')) return originalFetch(...args);
        const response=await originalFetch(...args);
        if(!window.resumeCenter) {
          await new Promise(resolve=>{window.resumeCenter=resolve});
          const data=await response.json();
          return {ok:true,json:async()=>{
            setTimeout(()=>{window.oldReplyDelivered=true},0);
            return data;
          }};
        }
        return response;
      };
    }`);
    await click('#centerNav');
    await until(`typeof window.resumeCenter==='function'`);
    await click('#centerLate');
    await until(`document.querySelectorAll('#centerRows tr').length===5`);
    await js('window.resumeCenter()');
    await until('window.oldReplyDelivered===true');
    assert.deepEqual(await counts('#centerMetrics'), [5, 5, 0, 0, 5]);
    await js(`window.fetch=(...args)=>String(args[0]).startsWith('/api/action-center?')
      ? Promise.resolve(new Response('{"error":"Synthetic failure"}',{status:500}))
      : originalFetch(...args); true`);
    await click('#refreshCenter');
    await until(`document.querySelector('#centerMessage').textContent.includes('Synthetic failure')`);
    assert.equal(await js(`document.querySelectorAll('#centerRows tr,#centerMetrics b').length`), 0);
  } finally {
    await js(`window.resumeCenter?.();window.fetch=window.originalFetch;delete window.originalFetch;
      delete window.resumeCenter;delete window.oldReplyDelivered`);
  }
  await click('#refreshCenter');
  await until(`document.querySelectorAll('#centerRows tr').length===5`);
  await click('#sessionEnd');
  await until(`document.querySelector('#identityDialog').open`);
  assert.equal(await js(`document.querySelectorAll('#centerRows tr,#centerMetrics b,#workspaceCards article').length`), 0);
  assert.equal(await js(`document.querySelector('#centerPic').options.length`), 1);
}
