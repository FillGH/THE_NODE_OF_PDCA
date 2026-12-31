// DOC-01 D-13: HTML guides are offline-safe, internally linked and consistent with the code.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFileSync(join(root, p), 'utf8');
const pages = ['docs/it', 'docs/maintainer'].flatMap(dir =>
  readdirSync(join(root, dir)).filter(f => f.endsWith('.html')).map(f => dir + '/' + f));

test('DOC-01 guides exist for A1-A6 and M1-M4', () => {
  for (const p of ['docs/it/index.html', 'docs/it/01-install.html', 'docs/it/02-operations.html', 'docs/it/03-backup-restore.html',
    'docs/it/04-restore-drill.html', 'docs/it/05-troubleshooting.html', 'docs/it/06-security.html', 'docs/maintainer/index.html',
    'docs/maintainer/01-architecture.html', 'docs/maintainer/02-release-candidate.html', 'docs/maintainer/03-testing.html',
    'docs/maintainer/04-handover.html']) assert.ok(pages.includes(p), p);
});

test('DOC-01 guides are offline-safe Thai HTML with resolvable internal links', () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<html lang="th">/, page);
    assert.match(html, /default-src 'none'[^"]*connect-src 'none'/, page);
    assert.doesNotMatch(html, /<script|<link\b|<img\b|<iframe|\bsrc=|fetch\(|localStorage|sessionStorage/i, page);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      assert.doesNotMatch(href, /^[a-z]+:/i, page + ' external link ' + href);
      if (page.startsWith('docs/it/')) assert.doesNotMatch(href, /maintainer/, page + ' links to repo-only Maintainer docs (not in the package)');
      const [file, anchor] = href.split('#');
      const target = file ? resolve(dirname(join(root, page)), file) : join(root, page);
      assert.ok(existsSync(target), page + ' broken link ' + href);
      if (anchor) assert.match(readFileSync(target, 'utf8'), new RegExp('id="' + anchor + '"'), page + ' missing anchor ' + href);
    }
  }
});

test('DOC-01 guides quote names that exist in the code', () => {
  const it = pages.filter(p => p.startsWith('docs/it/')).map(read).join('\n');
  const code = { ops: read('src/ops.js'), recovery: read('src/recovery.js'), launcher: read('tools/onboarding/launcher.mjs'),
    menu: read('tools/recovery/recovery-menu.ps1'), network: read('src/network-config.js'), active: read('src/active-db.js') };
  const quoted = [
    ['PDCA_BACKUP_MIRROR_DIR', code.ops], ['backup-mirror-verified', code.recovery], ['backup-mirror-failed', code.recovery],
    ['backup-low-space', code.recovery], ['backup-failed', code.recovery], ['backup-retention-failed', code.recovery],
    ['Backup mirror folder not found', code.recovery], ['Mirrored snapshot checksum does not match', code.recovery],
    ['Insufficient space for a Workspace snapshot', code.recovery], ['Audit has advanced; reconcile again before preparing', code.recovery],
    ['SETUP.cmd is running from a Temp folder', code.launcher], ['Install folder is inside a Windows Temp folder', code.launcher],
    ['Wrong candidate.', code.launcher], ['Invalid endpoint.', code.launcher], ['Install outside the delivery folder.', code.launcher],
    ['Open a clean console without PDCA_* variables.', code.launcher], ['PDCA_BIND_HOST must be an assigned RFC1918 IPv4 on this Host', code.network],
    ['Active DB pointer missing; service startup blocked until IT ADOPT', code.active], ['No previous database to roll back to', code.active],
    ['sameDriveWarning', code.ops], ['latestMirrored', code.ops], ['upToDate', code.ops],
  ];
  for (const [name, source] of quoted) {
    assert.ok(it.includes(name.replaceAll('&', '&amp;')) || it.includes(name), 'guide does not mention ' + name);
    assert.ok(source.includes(name), 'code no longer contains ' + name);
  }
  for (const item of ['1 Status', '2 List Backup IDs', '4 Restore to staging', '5 Prepare candidate', '6 ACTIVATE', '7 ROLLBACK']) {
    assert.ok(code.menu.includes(item), 'menu changed: ' + item);
  }
  assert.match(read('PROJECT.md'), /153426be8d236d45f59d903156f502a3ce0a813b0fe0a92079af559601907f58/);
  assert.match(it, /153426BE8D236D45F59D903156F502A3CE0A813B0FE0A92079AF559601907F58/);
  assert.match(read('PROJECT.md'), /a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e/);
  assert.match(it, /A64E11C4F2C483624C0AC7F46143BB3B0C35CA525D228D6566F72801D406E93E/);
});

test('FIX01 F6: frozen RC2 identity, managed start and the two distinct recovery outcomes', () => {
  const erratum = read('docs/it/RC2-erratum.html');
  const update = read('deployment/PREBUILT_WINDOWS.md').split('## 6.')[1];
  for (const id of ['74226adc62c4861ca73f37020f1108376bf08bdbe0391cd90371438ad0252dc7',
    'a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e',
    '8d0b4ba640c790ffdc0b1fbf60114e56a2929a45']) {
    for (const text of [erratum, update, read('PROJECT.md')]) assert.ok(text.toLowerCase().includes(id), id);
  }
  assert.match(read('docs/it/index.html'), /href="RC2-erratum\.html"/);
  const boot = read('docs/it/02-operations.html');
  assert.match(boot, /Maintenance\\launcher\.mjs" start --no-browser/);
  assert.match(read('tools/onboarding/launcher.mjs'), /mode==='start'&&basename\(base\)==='Maintenance'/);
  assert.match(read('tools/onboarding/START.cmd'), /Maintenance\\launcher\.mjs" start %\*/);
  const drill = read('docs/it/04-restore-drill.html');
  const [normal, guarded] = drill.split('<h2>B ·');
  assert.match(normal, /DRILL-BEFORE[\s\S]*ACTIVATE[\s\S]*ROLLBACK/);
  assert.doesNotMatch(normal, /DRILL-AFTER/);
  assert.match(guarded, /ต้องไม่มี ID ของ DRILL-AFTER[\s\S]*Candidate differs from live data[\s\S]*ยังอยู่ในฐานเดิม/);
  assert.match(guarded, /T_ready − T_incident/);
  assert.match(guarded, /T_incident − T_snapshot/);
  assert.doesNotMatch(drill, /Audit เติมให้|เกือบเป็นศูนย์/);
});

test('FIX01 F6: operator guide distinguishes the manual backup command from the actual recovery menu', () => {
  const menu = read('tools/recovery/recovery-menu.ps1');
  const security = read('docs/it/06-security.html');
  assert.doesNotMatch(menu, /@\('backup'\)/);
  assert.match(menu, /Remove-Item Env:PDCA_OPERATOR_KEY/);
  assert.match(security, /href="03-backup-restore\.html#backup-command"/);
  assert.match(security, /ไม่มีเมนูสำรอง/);
  assert.doesNotMatch(security, /ลบออกจากหน่วยความจำเมื่อออก/);
  assert.match(read('docs/it/03-backup-restore.html'), /id="backup-command"[\s\S]*ops\.js" backup[\s\S]*finally[\s\S]*Remove-Item Env:PDCA_OPERATOR_KEY/);
  assert.match(read('docs/maintainer/04-handover.html'), /Q01-B[^<]*Clipboard/);
});

test('RC3 guides separate synthetic, blank and existing installations and bind promotion to both archives', () => {
  const install = read('docs/it/01-install.html');
  for (const guide of [read('README4IT.html'), install, read('docs/it/index.html')]) {
    assert.match(guide, /RC3/);
    assert.match(guide, /<code>GO<\/code>[^<]*ตัวอย่าง/);
    assert.match(guide, /<code>EMPTY<\/code>[^<]*ว่าง/);
    assert.match(guide, /ห้ามรัน SETUP/);
    assert.match(guide, /SHA-256 ทั้งสองชั้น/);
  }
  assert.match(install, /<details>.*ห้ามใช้ตรวจ RC3[\s\S]+A64E11C4[\s\S]+<\/details>/);
  assert.doesNotMatch(install, /ใช้ตัวนี้|ข้อมูลสมมติชุดใหม่<\/b>เสมอ/);
  const appendix = read('deployment/PREBUILT_WINDOWS.md');
  assert.match(appendix, /IT verifies the outer ZIP before extraction and `PDCA\.zip` before running SETUP/);
  assert.doesNotMatch(appendix, /No archive hash or sidecar required/);
  const update = appendix.split('## 6.')[1];
  assert.match(update, /RC2 → RC3 → RC2/);
  assert.match(update, /Application\.next[\s\S]*launcher\.prev\.mjs[\s\S]*README4IT\.prev\.html/);
  assert.match(update, /ตรวจงานที่เพิ่มหลังอัปเดต/);
  const plan = read('design/PILOT_VERIFY.md');
  for (const text of [install, read('README4IT.html'), appendix, plan]) assert.ok(text.includes('"projects": 0'));
  assert.match(plan, /STOP\/GO 1[\s\S]*STOP\/GO 2[\s\S]*SHA-256 ทั้งสองชั้น[\s\S]*ไม่ต้องสร้าง RC ใหม่/);
});
