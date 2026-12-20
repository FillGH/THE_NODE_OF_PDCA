// DOC-01 Setup Temp guard. Expected results: PROJECT.md "DOC-01 … expected results" D-1..D-3.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const template = readFileSync(new URL('../tools/onboarding/launcher.mjs', import.meta.url), 'utf8');
const windows = process.platform === 'win32';

function delivery(parent) {
  const support = join(parent, 'Delivery', '_support');
  mkdirSync(support, { recursive: true });
  writeFileSync(join(support, 'launcher.mjs'), template.replace('const DELIVERY = null;',
    'const DELIVERY = ' + JSON.stringify({ source: 'a'.repeat(40), zip: 'PDCA.zip' }) + ';'));
  return join(support, 'launcher.mjs');
}
function setup(launcher, base, input) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^PDCA_/i.test(k)));
  const fakeTemp = join(base, 'Temp Area');
  Object.assign(env, { TEMP: fakeTemp, TMP: fakeTemp, LOCALAPPDATA: join(base, 'LocalAppData') });
  const r = spawnSync(process.execPath, [launcher, 'setup'], { env, input, encoding: 'utf8', timeout: 30000 });
  return { status: r.status, out: r.stdout + r.stderr };
}

test('SETUP-TEMP guard refuses Temp delivery and Temp install folder; permanent folder continues', { skip: !windows }, t => {
  const base = realpathSync.native(mkdtempSync(join(tmpdir(), 'pdca-setup-temp-')));
  t.after(() => rmSync(base, { recursive: true, force: true, maxRetries: 3 }));
  const fakeTemp = join(base, 'Temp Area');
  mkdirSync(fakeTemp);

  // D-1: delivery extracted by Explorer into Temp (running from inside the ZIP).
  const inZip = setup(delivery(join(fakeTemp, 'abc_Direct-Candidate.zip.123')), base, '');
  assert.equal(inZip.status, 1, inZip.out);
  assert.match(inZip.out, /STOP: SETUP\.cmd is running from a Temp folder[\s\S]*Extract All/);
  assert.doesNotMatch(inZip.out, /\[1\/4\]/);
  assert.ok(!existsSync(join(fakeTemp, 'abc_Direct-Candidate.zip.123', 'THE NODE OF PDCA')));

  // D-2: permanent delivery, but the chosen install folder is in Temp (case-insensitive).
  const launcher = delivery(join(base, 'Permanent'));
  for (const target of [join(fakeTemp, 'THE NODE OF PDCA'), join(fakeTemp, 'THE NODE OF PDCA').toUpperCase()]) {
    const r = setup(launcher, base, target + '\n');
    assert.equal(r.status, 1, r.out);
    assert.match(r.out, /STOP: Install folder is inside a Windows Temp folder/);
    assert.ok(!existsSync(join(fakeTemp, 'THE NODE OF PDCA')));
  }
  const local = join(base, 'LocalAppData', 'Temp');
  mkdirSync(local, { recursive: true });
  const r2 = setup(launcher, base, join(local, 'THE NODE OF PDCA') + '\n');
  assert.match(r2.out, /STOP: Install folder is inside a Windows Temp folder/);

  // D-3: a permanent folder passes the Temp guard and reaches the endpoint check.
  mkdirSync(join(base, 'Apps'));
  const ok = setup(launcher, base, join(base, 'Apps', 'THE NODE OF PDCA') + '\nnot-an-ip\n\n');
  assert.equal(ok.status, 1, ok.out);
  assert.match(ok.out, /\[2\/4\][\s\S]*STOP: Invalid endpoint\./);
  assert.doesNotMatch(ok.out, /Temp folder/);
  assert.ok(!existsSync(join(base, 'Apps', 'THE NODE OF PDCA')));
});
