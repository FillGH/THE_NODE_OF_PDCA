import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('README4IT.html'),launcher=read('tools/onboarding/launcher.mjs');
test('FIX01 F5: Direct packaging checks the stable Node floor and x64 before staging', {
  skip: process.platform !== 'win32',
}, () => {
  const range = '>=24.11.0 <25';
  assert.equal(JSON.parse(read('package.json')).engines.node, range);
  assert.equal(JSON.parse(read('package-lock.json')).packages[''].engines.node, range);
  // Simulate version inputs in disposable processes. An invalid source SHA stops
  // accepted inputs at the next check, before any filesystem writes.
  const builder = new URL('../tools/prebuilt/package.mjs', import.meta.url);
  const guard = (version, arch, profile = '--direct') => {
    const script = `
      Object.defineProperty(process.versions, 'node', { value: ${JSON.stringify(version)} });
      Object.defineProperty(process, 'arch', { value: ${JSON.stringify(arch)} });
      process.argv = [process.execPath, 'package.mjs', 'unused', 'invalid', ${JSON.stringify(profile)}];
      await import(${JSON.stringify(builder.href)});`;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8', timeout: 10000 });
    assert.equal(result.status, 1, result.error?.message);
    return result.stderr;
  };
  for (const version of ['24.10.9', '24.11.0-rc.1', '25.0.0']) {
    assert.match(guard(version, 'x64'), /Stable Node 24\.x >=24\.11\.0 required/);
  }
  assert.match(guard('24.11.0', 'arm64'), /Windows x64/);
  assert.match(guard('24.11.0', 'x64'), /Supply the checked-out source commit/);
  assert.match(guard('24.10.9', 'x64', '--legacy'), /Supply the checked-out source commit/);
});

test('Offline guide describes separate delivery and exactly five stable installed entries',()=>{
  assert.match(html,/connect-src 'none'/);
  assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+href=|localStorage|sessionStorage|fetch\(/i);
  assert.match(html,/START\.cmd[\s\S]+Application\/[\s\S]+Configuration\/[\s\S]+Data\/[\s\S]+Maintenance\//);
  assert.match(html,/Maintenance\\RECOVERY\.cmd/);
  assert.match(html,/const DELIVERY = null;/);
});
test('Installed launchers resolve relative to stable directories',()=>{
  assert.match(read('tools/onboarding/START.cmd'),/Maintenance\\launcher\.mjs/);
  assert.match(read('tools/onboarding/RECOVERY.cmd'),/Application\\tools\\recovery\\recovery-menu\.cmd/);
  assert.match(read('tools/onboarding/RECOVERY.cmd'),/Configuration\\host\.env/);
  assert.match(launcher,/copyNew\(join\(base,'START\.cmd'\),join\(root,'START\.cmd'\)\)/);
  assert.match(launcher,/COPYFILE_EXCL/);
});
test('Fresh setup checks unrelated target, local path and empty data before creation',()=>{
  assert.match(launcher,/within\(deliveryRoot,destination\)\|\|within\(destination,deliveryRoot\)/);
  assert.match(launcher,/Existing installation or unrelated files/);
  assert.match(launcher,/freshRoot\(\);[\s\S]+mkdirSync\(app\);[\s\S]+manifest\(\);[\s\S]+directory\(path,true\)/);
  assert.doesNotMatch(launcher,/Remove-Item|rmSync|Set-ExecutionPolicy|New-NetFirewallRule/);
});

test('Recovery still uses authenticated existing menu; daily launch contains no setup action',()=>{
  assert.match(read('tools/onboarding/START.cmd'),/launcher\.mjs" start/);
  assert.doesNotMatch(read('tools/onboarding/START.cmd'),/seed|adopt|setup/);
  assert.match(read('tools/onboarding/RECOVERY.cmd'),/recovery-menu\.cmd/);
});

test('Setup instructions explain defaults and choices before inputs without extra prompts',()=>{
  const messages=['You will choose an install folder','[1/4] Choose where','Press Enter to use the recommended folder.','OR type or paste a full Windows folder path','must already exist','Install folder (Enter = recommended):','[2/4] Enter the IP address','There is no default IP.','IP address:','[3/4] Enter the network port','ONLY if IT has approved','Port (Enter = 4175):','[4/4] Review and confirm installation','Type GO and press Enter','Type EMPTY and press Enter','Press Enter without typing to cancel','Confirm installation (GO = demo, EMPTY = blank):'];
  let previous=-1;
  for(const message of messages){
    const pos=launcher.indexOf(message,previous+1);assert.ok(pos>previous,message);previous=pos;
  }
  assert.equal((launcher.match(/await ask\(/g)||[]).length,4);
  assert.match(html,/\[1\/4\] Install folder:[\s\S]+\[2\/4\] IP address:[\s\S]+\[3\/4\] Port:[\s\S]+\[4\/4\] Confirm installation:/);
});
