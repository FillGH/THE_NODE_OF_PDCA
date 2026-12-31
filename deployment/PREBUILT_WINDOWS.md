# Prebuilt Windows Package — Technical Appendix

**IT เริ่มจาก [README4IT.html](../README4IT.html) ก่อนเสมอ** — ไฟล์นี้มีรายละเอียดทางเทคนิคเพื่อใช้ตรวจสอบความถูกต้องและจัดการ Failure ไม่ใช่ชุดคำสั่งติดตั้งที่ IT ต้องอ่านตั้งแต่ต้น

**สถานะ:** อ้างผล Windows CI ได้เฉพาะ Commit และ Artifact ที่บันทึกใน `PROJECT.md` ของ Repository ต้นทาง ยังต้องผ่าน IT Review และ Factory LAN V-01..V-08 สำหรับ RC2 ใช้ [เอกสารแนบฉบับแก้ไข](../docs/it/RC2-erratum.html) จาก Engineering ประกอบเสมอ

## 1. Packaging Provenance & Dependency Boundary

- WP-08/WP-09 are historical accepted candidates. For new changes, use PROJECT.md risk-based C0–C3 policy: record-only changes do not rebuild; a changed ZIP needs new identity, SHA-256, manifest, runtime/dependency equivalence and impact-based independent verification. Use the approved artifact and manifest source commit. For new Direct candidates the separate delivery contains PDCA.zip, README4IT.html, SETUP.cmd and _support (launcher and START/RECOVERY templates); installed root contains exactly START.cmd, Application, Configuration, Data and Maintenance. IT checks both archive hashes against a trusted external record before installation. Setup never prompts for a digest. Historical packages retain their original records.
- Windows CI Node.js 24.11.0 builds the pinned package with locked dependencies; the separate regression workflow runs the full source suite for material source/packaging/CI changes. Package workflow independently verifies the archive and affected extracted runtime; independent Windows target has no source checkout, uses extracted node_modules, isolated Node runtime, verifies manifest and runs applicable Direct/Recovery regression and actual Edge. Historical LAN contracts remain source-level tests for lean Direct-IP packaging. No npm/Registry dependency on target. Not a physical airgap.
- Allowlist packages app, dependencies, tools and docs only. Runtime data/config/keys external. SHA-256 is integrity, not source authentication; compare approved GitHub source/run/record.
- Candidate artifact is NOT RELEASE until separate authorization. Historic proxy workflow artifacts do not authorize Direct deployment.

## 2. Runtime / Service Boundary

- For a new RC3 installation, follow [A1](../docs/it/01-install.html). `GO` seeds synthetic fixtures. `EMPTY` exclusively creates an empty Workspace/Audit pair before authenticated ADOPT. Neither choice is an update, reset, migration or permission to use real data. Check `"projects": 0` before the first write to an empty installation. For existing installations use §6.
- Assigned RFC1918 IPv4 and fixed approved port; default loopback remains local only. Direct HTTP derives origin, no proxy/ingress key, no remote operator/audit/restore route. Local IT CLI/menu only.
- HTTP is cleartext, display name not authentication; actual IT admission, denied unapproved/VPN/guest/Internet and data classification acceptance mandatory. If TLS required, STOP.
- External config and canonical local NTFS data root with restricted ACL; one writable Host per dataset; managed lock held through Host/maintenance, never delete/replace lock file. See [Direct operator guide](DIRECT_PRIVATE_IP_CANDIDATE.md).
- Legacy HTTPS proxy scripts and docs remain historical. Direct-IP supports stable Windows x64 Node >=24.11.0 and <25.0.0; legacy remains exact-version. CI checks the same package on 24.11.0 and 24.14.1. IT selects a security-patched runtime and rechecks start/save/backup/recovery after updates. Other Node versions require their own verification.
- IT verifies the outer ZIP before extraction and `PDCA.zip` before running SETUP. Compare both SHA-256 values and the source with the trusted record in §1. The inner and outer copies of README4IT.html are identical. SETUP checks the extracted manifest and accepts a single renamed program ZIP. START checks the source and profile of the installed Application. Maintenance/RECOVERY.cmd opens the Application recovery menu with Configuration/host.env. Archive the delivery separately; installed startup does not depend on it. Never move the installed root or use SETUP for upgrade/migration.

## 3. Managed Recovery Architecture

**Operator Entry:** `tools/recovery/recovery-menu.cmd "<IT host.env>"` เรียก `recovery-menu.ps1`; PS Script เป็น Logic ที่จำเป็น และไม่ใช่ redundant BAT. CLI เชิงเทคนิคอยู่ที่ `src/ops.js`.

**Authority:** `PDCA_ACTIVE_DB_POINTER` (ไฟล์ `active-db.json` ที่ IT คุม) เป็น Single Selector ของ **Workspace + Audit**. Startup, Offline Status/Inspect, Backup และ Recovery ต้องอ่านคู่เดียวกัน. Pointer ต้องอยู่ภายใต้ `PDCA_DATA_ROOT`; host.env แยกภายนอก app และห้ามแก้ Pointer ด้วยมือ

**ขั้นตอน:** `ADOPT → Status → List Backup → Restore to Staging → Review restore.json → IT Prepare → ACTIVATE / ACTIVATE-RECOVERY → Restart & Verify → Optional ROLLBACK`

- `ADOPT` ตรวจคู่ Workspace/Audit, สร้าง Pointer และปรับ Witness ข้าม SQLite ทั้งสองไฟล์ให้เป็น Baseline ของชุด Active ใหม่ ต้องทำขณะ Server ปิด
- `RESTORE` คัด Snapshot ไปยัง Staging ตรวจ Checksum และ Reconcile เหตุการณ์จาก Audit ที่มี Ledger/Sequence/Head ตรงกัน; `held` หมายถึง **ไม่ผ่าน**
- `PREPARE` สำหรับ IT เท่านั้น สร้าง `candidate.sqlite` และ `preview-audit.sqlite` ด้วย SQLite Online Backup ของ Audit. Reseal Witness เฉพาะคู่ Preview ใน Staging; **ห้ามใช้ Live Audit คู่กับ Preview Candidate** และห้าม Activate โดยอัตโนมัติ
- `ACTIVATE` จะผ่านก็ต่อเมื่อ Candidate มี **Full Inventory** ตรงกับ Live Workspace/Audit รวมถึง Graph Edits และ Conflict Metadata ที่ไม่ได้เพิ่ม Deletion Audit Event. Candidate จะถูก **Promote ไปยัง `PDCA_DATA_ROOT/active-db/.../workspace.sqlite`** นอก Restore Staging ก่อน Reseal Workspace/Audit Witness และเปลี่ยน Pointer
- `ACTIVATE-RECOVERY` เป็นการยอมรับ Recovery Point และความเสี่ยงข้อมูลสูญหายอย่างเจาะจงโดย IT เมื่อ Live แตกต่าง/เสียหาย ต้องตรวจ Snapshot Time, Recent Work, Audit, RPO/RTO และ Record Evidence ก่อนดำเนินการ
- `ROLLBACK` ใช้ได้ต่อเมื่อ Full Inventory ของ Current/Previous ตรงกัน รวมทั้ง `last_save_id`, `scope_versions` และ `save_receipts`; หากมีงานเขียนหลัง Cutover ปฏิเสธและให้ IT ทำ Recovery/Reconciliation แทน. หากผ่านจึง Reseal คู่ Previous/Audit ก่อนสลับ Pointer
- Managed exclusion lease และ TCP reservation ใช้ร่วมกัน; IT ยังต้อง Disable Auto-restart, ตรวจว่ามี Single Writer เท่านั้น และไม่แก้ DB Paths/Pointer เพื่อข้ามการป้องกัน

**Audit-specific Limit:** Snapshot มี Workspace + Metadata แต่ไม่มีสำเนา Audit ทั้งชุด ต้องรักษา Latest Authorized Audit จาก Host ที่รับการเขียน ถ้า Audit หาย/ไม่ครบ การ Replay ไม่ถือว่าปลอดภัย ระบบต้องคง Candidate ไว้ใน Staging; ห้ามเปิดไฟล์เก่าโดยเดา

## 4. Downgrade / Rollback STOP Gate

**Source BUILD 4 ก่อนเพิ่ม Active Pointer ไม่รู้จัก `PDCA_ACTIVE_DB_POINTER`** และอาจเปิด `PDCA_DB` เก่าหลังระบบสลับ Candidate แล้ว จึงห้ามติดตั้ง Source รุ่นเก่าทับหรือเปิดผ่าน BAT/Script รุ่นเก่าโดยตรง

Source Rollback และ Database Rollback เป็นคนละขั้นตอน ต้องหยุด Service, Preserve Latest Workspace/Audit, ตรวจข้อมูลเขียนหลัง Cutover (ทั้ง Audit/Non-Audit) และให้ IT อนุมัติ Source Migration + Verified Return Path. หากพิสูจน์ฐานข้อมูลปัจจุบันไม่ได้ให้ STOP ไม่ใช่สลับกลับอัตโนมัติ

## 5. Verification and Acceptance

- **CI Check:** Package Integrity, smoke/local API/JSON-XLSX-PDF, all Node Tests, Recovery Operator Guard Tests, Windows Launcher Usage Guard
- **Factory Acceptance:** [design/PILOT_VERIFY.md](../design/PILOT_VERIFY.md) V-01..V-08, รันบน Windows Factory Host + Authorized/Unauthorized Clients จริง และวัด RPO/RTO ของ Restore Drill จริง
- **NO-GO:** Manifest/source ไม่ตรง, Missing Audit/Pointer, ผู้ไม่รับอนุญาตเข้าถึง Direct endpoint, Incorrect Active DB, Silent Data Loss, Permission/Restore Failure หรือไม่มีหลักฐาน Recovery

Operational Runbook: [Direct operator guide](DIRECT_PRIVATE_IP_CANDIDATE.md). Historical references (repository only): [BUILD4_HOST_RUNBOOK.md](https://github.com/FillGH/THE_NODE_OF_PDCA/blob/codex/direct-private-ip-implementation/design/BUILD4_HOST_RUNBOOK.md), [IT_HANDOFF.md](https://github.com/FillGH/THE_NODE_OF_PDCA/blob/codex/direct-private-ip-implementation/design/IT_HANDOFF.md).

## F-01/F-05/F-06 — Data Integrity and Crash Recovery

1. **Permanent Active Storage:** The activated Workspace is located under `PDCA_DATA_ROOT/active-db/release-<stageId>-<serial>/workspace.sqlite`. The staging candidate remains in `PDCA_RESTORE_DIR`; deleting old Restore Staging does not delete Active Workspace. IT MUST preserve the entire active-db directory as operational data, not a temporary staging directory.
2. **Cross-file Mutation Witness:** Legitimate application writes update Workspace and Audit witness generation/token in a single SQLite multi-file transaction, including creates, saves, category changes, trash and purge. On managed Startup/Status, mismatched witness rejects an older Workspace even when Deletion Audit seq/head are unchanged. The witness is not a substitute for off-host backup or an independent forensic ledger.
3. **Full Inventory:** Recovery compares graph, images, history, Trash, revisions, `last_save_id`, `scope_versions`, `save_receipts` and workspace category keys/assignments. Different non-deletion content requires IT-explicit `ACTIVATE-RECOVERY`, never silent rollback.
4. **Cutover crash:** Pointer file replacement cannot be atomically committed alongside two SQLite files. If power fails after resealing candidate+Audit but before the pointer is written, the stale pointer fails closed. IT must STOP, preserve both versions and Audit, re-run Restore/Prepare from a fresh Stage and obtain recovery-point approval. Do not edit Active DB Pointer by hand.
5. **Legacy data enrollment:** Earlier BUILD 4 databases without the witness have no proof of the previous non-Audit history. IT must preserve a verified baseline and migrate on an approved copy before managed adoption; never enable the new mode by blindly pointing at old files.
6. **Acceptance:** Factory V-07 needs evidence for deleting Staging after ACTIVATE, a rejected pre-write Workspace substitution with unchanged deletion ledger, guarded Rollback of post-cutover metadata, and recovery from an interrupted cutover.


## C-01/C-02/C-03 Recovery Hardening — Codex findings

- **C-01:** Managed Startup/Status first invokes SQLite Native Hot Journal Recovery with a writable connection to EXISTING Workspace + Audit (`create:false`, never create missing files), then STRICT read-only SQLite/Workspace/Audit/Witness validation. Missing files, mismatched witness, and substituted stale Workspace remain blocked. No automatic ADOPT or reseal.
- **C-02:** Original pre-Witness Snapshot remains immutable. Following checksum, cutoff, and Audit validation, `prepareRestore()` enrolls any missing Witness table ONLY on isolated `candidate.sqlite` + COPIED `preview-audit.sqlite`. Never mutate original Backup or authoritative Live Audit to permit Preview.
- **C-03:** IT stops all writers and preserves the existing original Workspace/Audit pair. With Active Pointer ABSENT, Menu Option **8 MIGRATE LEGACY COPY** creates and migrates an isolated pair under `PDCA_DATA_ROOT/legacy-upgrade-<UUID>`. IT compares Inventory, then sets external `PDCA_DB`/`PDCA_AUDIT` to approved candidate paths BEFORE ADOPT. No automatic cutover.
- SQLite-native hot journal rollback of an uncommitted transaction is DISTINCT from an interruption between successful cross-file Witness reseal and separate Active JSON Pointer replacement; the latter remains FAIL CLOSED requiring IT-controlled recovery.


### F-07 — Operational Status contention control

IT-only `activeStatus()` retries only SQLite `SQLITE_BUSY` / exact `database is locked` errors from the complete Active Workspace/Audit validation, with a nominal 5,000 ms retry window and 75 ms delay between attempts. Errors outside transient SQLite contention (including witness/ledger mismatch and missing database) are NEVER retried as success. A sustained writer may cause a clear nonzero `BUSY/RETRY` result; this is not proof of corruption and not a verified status. Existing managed Startup, Backup, Restore, and Rollback controls are unchanged. Test with concurrent writes on the target Windows runtime and record the observed latency/failure counts before accepting F-07.

**F-07:** RC2 sets a 1,500 ms SQLite-native busy timeout on the Status inventory and application-ID reads. In RC3 (FIX-01) this timeout also covers native journal recovery for Status. One attached read transaction holds both files during the active inventory, cutoff and generation checks. The retry window covers transient SQLite contention; it does not bound inventory processing or access to a network share. Measure Status completion and writer cost on the intended Host.

## 6. อัปเดตเฉพาะโปรแกรมและถอยรุ่นโดยรักษาข้อมูลเดิม

**ขอบเขต:** ใช้กับระบบที่มีโครงสร้างติดตั้งตาม A1 พร้อม Managed Host และ Active Pointer ให้ IT ยืนยันรุ่นที่ติดตั้งจริงและซ้อมด้วยข้อมูลสมมติแยกทั้งขาไปและขากลับก่อนเริ่ม เช่น RC2 → RC3 → RC2 หากเป็นรุ่นอื่น เช่น `57c5486` อย่าใช้ผลซ้อมจาก RC2 แทน ให้ตรวจโครงสร้าง ความเข้ากันได้ของข้อมูล การตั้งค่า และวิธีถอยรุ่นสำหรับต้นทางนั้นก่อนเสมอ RC3 ไม่เปลี่ยน Schema หรือรุ่น Dependency จาก RC2 การใช้ระบบจริงต้องได้รับอนุมัติแยก

**ห้าม:** ใช้ `SETUP.cmd` ทับระบบที่ติดตั้งอยู่, ADOPT ซ้ำ, แก้ `Configuration\host.env`, ย้ายหรือคัดลอก `Data\`, หรือ Restore ฐานข้อมูลเพียงเพื่อถอย Application

ตัวอย่างด้านล่างใช้ `R` แทน Folder ที่ติดตั้ง ซึ่งมี `START.cmd`, `Application\`, `Configuration\`, `Data\` และ `Maintenance\` ส่วน `D` แทน Folder ชุดส่งมอบเป้าหมายที่แตกไว้ ซึ่งมี `PDCA.zip`, `README4IT.html`, `SETUP.cmd` และ `_support\`

**อ้างอิงเฉพาะ RC2 เดิม:** Source `8d0b4ba640c790ffdc0b1fbf60114e56a2929a45` · Artifact ZIP `74226adc62c4861ca73f37020f1108376bf08bdbe0391cd90371438ad0252dc7` · `PDCA.zip` `a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e` · ใช้ [ข้อแก้ไข RC2](../docs/it/RC2-erratum.html) ประกอบ ห้ามใช้ค่าเหล่านี้ตรวจ RC3

1. **ตรวจก่อนเริ่ม**
   - ตรวจ Source เต็ม, Run ID, Artifact ID และ SHA-256 ทั้งสองชั้นจากบันทึกอนุมัติเทียบกับรุ่นที่จะใช้จริง ตรวจ Artifact ZIP ก่อน Extract All แล้วตรวจ `D\PDCA.zip` ตาม A1 ถ้าขาดหลักฐานให้หยุด
   - `R\Application\DEPLOYMENT_MANIFEST.json` ต้องเป็น `sourceCommit` ของรุ่นที่ติดตั้งอยู่
   - เรียกคืนชุดเดิมที่ตรวจแล้วจาก Archive ให้ได้ก่อนเริ่ม บันทึกเวอร์ชัน Node และตรวจว่าไฟล์ START/RECOVERY ที่จะคงไว้ตรงกับชุดที่รองรับและผ่านการซ้อม ถ้ามี `Application.next`, `Application.prev`, `Application.failed` หรือ Launcher/คู่มือสำรองอยู่ก่อนแล้ว ให้หยุดและทบทวนกับ IT ห้ามเขียนทับ
   - `Maintenance\RECOVERY.cmd` → 1 Status ต้องผ่าน
2. **ปิดการใช้งาน** แจ้งให้ผู้ใช้จัดการฉบับร่าง บันทึกงานและปิด Browser ระงับการเริ่มงานอัตโนมัติชั่วคราวตามขั้นตอน IT หยุด Host ตาม A2 ตรวจว่าไม่มี Process ของแอปเหลืออยู่
3. **Backup ขณะหยุดระบบ** เปิด PowerShell ใหม่ที่ไม่มีตัวแปร `PDCA_*` แล้วรัน:
   ```powershell
   $R = 'D:\Apps\THE NODE OF PDCA'
   if (Get-ChildItem Env:PDCA_*) { throw 'Use a clean console' }
   $k = Read-Host 'IT operator key' -AsSecureString
   try {
     $env:PDCA_OPERATOR_KEY = [PSCredential]::new('IT',$k).GetNetworkCredential().Password
     node.exe "--env-file=$R\Configuration\host.env" "$R\Application\src\ops.js" backup
     if ($LASTEXITCODE -ne 0) { throw 'Backup failed' }
     node.exe "--env-file=$R\Configuration\host.env" "$R\Application\src\ops.js" status
     if ($LASTEXITCODE -ne 0) { throw 'Status failed' }
   } finally {
     Remove-Item Env:PDCA_OPERATOR_KEY -ErrorAction SilentlyContinue
     $k.Dispose()
   }
   ```
   บันทึก Snapshot ID, SHA-256, `serial`, `current`, `projects` และ `currentCut` จากผล Backup และ Status เก็บค่า SHA-256 ของ `host.env` และ `active-db.json` ในบันทึกภายในเพื่อเทียบหลังสลับ ห้ามเผยแพร่ Key ถ้า Backup หรือ Status ไม่ผ่าน ให้หยุด ตรวจ `mirror.failed` แยกหากมี Mirror และยืนยันสำเนาและจุดกู้ตามนโยบาย IT
4. **เตรียมรุ่นใหม่ไว้ข้างกัน** แตก `D\PDCA.zip` ไปที่ `R\Application.next` ซึ่งต้องอยู่นอก `Data\` และ `Configuration\` แล้วรัน `node "R\Application.next\tools\prebuilt\verify.mjs" "R\Application.next"` ผลต้องเป็น `PREBUILT VERIFY PASS` และ `sourceCommit` ต้องตรงกับบันทึกรุ่นเป้าหมาย, `DELIVERY.source` ใน `D\_support\launcher.mjs` และ Source ใน `D\README4IT.html`
5. **สลับขณะหยุดระบบ** มีสองชุดคู่กัน ต้องสลับให้ครบทั้งสอง:
   - เปลี่ยนชื่อ `R\Application` เป็น `R\Application.prev` แล้วเปลี่ยนชื่อ `R\Application.next` เป็น `R\Application`
   - เปลี่ยนชื่อ `R\Maintenance\launcher.mjs` เป็น `launcher.prev.mjs` แล้วคัดลอก `D\_support\launcher.mjs` ไปไว้ที่ `R\Maintenance\launcher.mjs` ต้องทำขั้นนี้ด้วย เพราะ `launcher.mjs` ตัวเดิมยอมเปิดเฉพาะ `sourceCommit` เดิม หากไม่สลับ `START.cmd` จะแจ้ง "Wrong candidate"
   - เก็บคู่มือเดิมเป็น `R\Maintenance\README4IT.prev.html` แล้วคัดลอก `D\README4IT.html` เข้า `R\Maintenance\` เก็บเอกสารแนบแก้ไข RC2 แยกจาก Application
   - `START.cmd`, `RECOVERY.cmd`, `Configuration\` และ `Data\` ไม่เปลี่ยน
6. **ตรวจหลังสลับ** รัน `verify.mjs` กับ `R\Application` และ `R\Application.prev` จากแต่ละรุ่น ตรวจ Launcher และคู่มือให้ตรงชุด แล้วรัน `RECOVERY.cmd` → 1 Status ต้องผ่านทั้งหมด ตรวจว่า serial คู่ปัจจุบัน จำนวนผังและจุดตัด Audit ตรงกับข้อ 3 และ `host.env` กับ Pointer ไม่เปลี่ยน หากสลับไม่ครบให้ปิดบริการไว้จนกว่า IT จะยืนยันรุ่นที่ตรงกันได้
7. **เปิดและทดสอบ** เปิด `START.cmd` แล้วตรวจ:
   - เข้าสู่ระบบ, การ์ดในหน้า Workspaces, Action Center และ Yokoten Library
   - เปิด Canvas, รูป, Export JSON/XLSX/PDF, History/Trash
   - ผู้ใช้สองคนบันทึกพร้อมกัน
   - เมนู 2 แสดง Backup ที่สร้างตอนเปิดระบบ

   ทดสอบการคืนค่าการเปิดอัตโนมัติและการหยุด Host ตามแผนที่ซ้อมไว้ ตรวจสิทธิ์และผลสำรอง ให้ IT และ Owner พิจารณาก่อนเปิดใช้งาน

**ถอยกลับเป็น Application เดิม:**
1. หยุดระบบตามข้อ 2 รักษางานใหม่และสำรองจุดล่าสุด ตรวจว่ารุ่นเดิมอ่านข้อมูลและ Configuration ปัจจุบันได้ รวมถึงวิธีรักษาสำเนานอกเครื่องหากรุ่นเดิมไม่มี Mirror ถ้าไม่แน่ใจให้หยุด
2. เปลี่ยนชื่อ `Application` เป็น `Application.failed` และ `Application.prev` เป็น `Application`
3. แยก Launcher และคู่มือของรุ่นที่ไม่ผ่านไว้เป็นหลักฐาน ใส่ `Maintenance\launcher.prev.mjs` กลับเป็น `launcher.mjs` และ `Maintenance\README4IT.prev.html` กลับเป็น `README4IT.html`
4. ตรวจ `verify.mjs`, `sourceCommit` และ `RECOVERY.cmd` → 1 Status แล้วเปิด `START.cmd` ตรวจงานที่เพิ่มหลังอัปเดตและการสำรองก่อนคืนบริการ

WP-04 U-7/U-8 มีผลซ้อมบนข้อมูลสมมติตามรุ่นที่ทดสอบเท่านั้น **ห้ามถอยฐานข้อมูล** เพื่อถอย Application

**กู้ฐานข้อมูล (แยกจากการอัปเดต):** ใช้เฉพาะเส้นทางเดิม คือ `RECOVERY.cmd` → 4 Restore → 5 Prepare → 6 ACTIVATE หากข้อมูลจริงมีการเขียนใหม่หลัง Snapshot ระบบจะปฏิเสธ ACTIVATE แบบปกติ ส่วน ACTIVATE-RECOVERY ต้องได้รับอนุมัติ Recovery Point จาก IT (ซ้อมแล้วใน WP-04 U-9)

**STOP แล้วติดต่อ IT เมื่อเจอกรณีใดต่อไปนี้:**
- Hash หรือ `sourceCommit` ไม่ตรง
- `verify.mjs` หรือ Status ไม่ผ่าน
- มี Process ค้างอยู่
- Backup ไม่สำเร็จ
- `START.cmd` แจ้ง "Wrong candidate"
- ข้อมูลหาย หรือไม่แน่ใจว่าระบบกำลังใช้ Pointer หรือ Data ชุดใดอยู่

เมื่อ STOP ห้ามบังคับถอยรุ่นหรือลบข้อมูล
