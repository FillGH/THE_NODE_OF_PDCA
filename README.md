# THE NODE OF PDCA

**โรงงาน · Internal PDCA Web Application · Desktop Browser**

ระบบจัดการ PDCA แบบ Node และความสัมพันธ์เชื่อมโยง (หลายต่อหลาย) แทนการเก็บข้อมูลหลายประเด็นในเซลล์ Excel เดียว รองรับการไล่เหตุผลจาก Result กลับไปยัง Action, Hypothesis, Fact และ Problem ตลอดจนการทำงานร่วมกันบนข้อมูลชุดเดียวกัน

**สถานะรุ่นเดิม (7 ธันวาคม 2026):** Owner ปิดงานพัฒนาและ Freeze Candidate `57c5486` แล้ว; IT ติดตั้งและเปิดใช้งานได้ตามรายงาน Owner วันที่ 27 พฤศจิกายน. เข้าสู่ OPERATE & LEARN เพื่อเก็บ Feedback สำหรับ Patch/รุ่นถัดไป. **ไม่ใช่การรับรองว่า STOP/GO 1–2, Factory Security/Recovery หรือ Official Pilot ผ่านครบ**; Formal Release V1.0 / Merge ยัง HOLD ตามบันทึกใน Source Repository. ไม่มีการ Rebuild หรือติดตั้งซ้ำเพียงเพื่อปิดงานพัฒนา.

**สถานะสายพัฒนา NV-EC01 (20 ธันวาคม 2026):** Owner รับรอง WP-00, WP-01 (`15f7568`), WP-M01 (`aa0e0f9`) , WP-02 Workspaces + Action Center (`b7c508d`, UAT 16/16) และ WP-03 Yokoten Library (`310ed3b`, UAT 14/14) และ WP-04 Integrated Verification & Upgrade Readiness (ทดสอบรวมและซ้อมอัปเกรดใน Sandbox) และ WP-05 Release Candidate NV-EC01-RC1 แล้ว ต่อมา Owner รับรอง **NV-EC01-RC2** (tag `nv-ec01-rc2` → `8d0b4ba`, `PDCA.zip` SHA-256 `a64e11c4…e93e`; DOC-01 คู่มือ IT/Maintainer, Setup Temp guard, Backup mirror) ในขอบเขต Engineering ให้ใช้แทน RC1 ในการส่งมอบ IT (ยังไม่ใช่ Release) ยังไม่ได้รับอนุมัติให้ติดตั้ง

**NV-EC01-RC3 (31 ธันวาคม 2026):** รุ่นสำหรับตรวจรับที่รวม FIX-01 และทางเลือกสร้างฐานว่าง ตรวจสถานะจริงจากบันทึก Owner/IT ตาม Source และ SHA-256 ของชุดส่งมอบทั้งสองชั้น การใช้ข้อมูลจริงและเปิด Production ยังต้องผ่าน [เกณฑ์ตรวจรับ](design/PILOT_VERIFY.md)

## ใช้งานอะไรได้บ้าง

- Node 7 ประเภท: Problem, Fact, Assumption / Hypothesis, Action, Status & Result, Measures to be implemented, Link to document
- สร้าง/ค้นหา PDCA และติดตามเส้นเชื่อม, ภาพ, ลิงก์เอกสาร, History, Trash และ Action Overview
- หลาย Session ร่วมกันแก้ไขโดยมี Node Lock, Revision/Conflict Handling, Auto-save และการคืน Draft เมื่อเกิดข้อผิดพลาด
- Export JSON, Excel (.xlsx) และ PDF จากข้อมูลที่บันทึกแล้ว
- SQLite Workspace + Audit แยกไฟล์, Backup อัตโนมัติทุก 2 ชั่วโมงบน Host พร้อม Restore แบบตรวจสอบก่อนสลับ Active DB

การเข้าถึงจากเครื่องอื่นใช้ **Direct HTTP บน assigned private IPv4 และ fixed port ที่ IT อนุมัติ** ตาม ADR-001 revision 2; ไม่ใช้ reverse proxy. HTTP ไม่เข้ารหัส; IT ต้องควบคุม network admission และ data scope ก่อนเปิด LAN. `127.0.0.1` เป็น local test เท่านั้น.

## เริ่มต้นที่เอกสารไหน

| ผู้ใช้งาน / งาน | อ่านที่ |
| --- | --- |
| **IT ติดตั้ง Windows Server / รับ ZIP / Backup–Restore** | **[README4IT.html](README4IT.html)** — จุดเริ่มต้นหลัก |
| **IT ดูแลระบบประจำ / Backup mirror / ซ้อม Restore / แก้ปัญหา** | **[docs/it/index.html](docs/it/index.html)** (DOC-01) |
| **Maintainer พัฒนา / ออก RC / ทดสอบ / รับงานต่อ** | **[docs/maintainer/index.html](docs/maintainer/index.html)** (DOC-01) |
| Server Readiness / Official Pilot / หลักฐานตรวจรับที่ค้าง | [design/PILOT_VERIFY.md](design/PILOT_VERIFY.md) |
| รายละเอียดการสร้าง ZIP และ Recovery Safeguards | [deployment/PREBUILT_WINDOWS.md](deployment/PREBUILT_WINDOWS.md) |
| Recovery Engine / Host Migration แบบเชิงลึก | [deployment/DIRECT_PRIVATE_IP_CANDIDATE.md](deployment/DIRECT_PRIVATE_IP_CANDIDATE.md) |

**ติดตั้งครั้งแรกด้วย RC3:** IT ตรวจชุดส่งมอบและสิทธิ์ก่อนเปิด `SETUP.cmd` เลือก `GO` สำหรับตัวอย่าง หรือ `EMPTY` สำหรับฐานใหม่ที่ว่าง เปิด `START.cmd` ในระบบที่ติดตั้งแล้วสำหรับครั้งต่อไป หากมีระบบเดิมให้ใช้ [ขั้นตอนอัปเดต §6](deployment/PREBUILT_WINDOWS.md) รักษาข้อมูลเดิม ห้ามรัน SETUP ทับ

### สำหรับนักพัฒนาใน Source Repository

อ่าน [PROJECT.md](PROJECT.md) เพื่อยืนยัน Checkpoint ข้อกำหนดและสถานะการรับรองของ Branch ที่ใช้งาน แล้วตรวจ [AGENTS.md](AGENTS.md) สำหรับกฎการทำงาน ดู [บทเรียนจากรุ่นเดิม](LESSONS_LEARNED.md) และ [ผลรับรอง WP-01](design/NEXUS_PILOT_002_ACCEPTANCE.md) เมื่อต้องการประวัติ เอกสารกลุ่มนี้อาจไม่มีใน ZIP สำหรับ IT ให้ใช้ `README4IT.html` ในชุดส่งมอบสำหรับการติดตั้งและกู้คืน

## Developer Local Test (ไม่ใช่คำสั่งติดตั้งบน Factory Server)

ใช้คำสั่งต่อไปนี้เมื่อได้รับอนุมัติให้รันในสภาพแวดล้อมนั้นและตรวจข้อจำกัดที่เกี่ยวข้องแล้วเท่านั้น หากกำหนดให้ใช้ Sandbox หรือการติดตั้งแบบ Offline ให้ทำตามวิธีที่อนุมัติสำหรับงานนั้น ห้ามใช้ชุดคำสั่งทั่วไปนี้แทน

ต้องมี Node.js **24.x รุ่นเสถียรตั้งแต่ 24.11.0** ใช้ข้อมูลสมมติเท่านั้น:

~~~powershell
npm.cmd ci
npm.cmd test
npm.cmd run demo:seed
npm.cmd run demo:start
~~~

เปิด `http://127.0.0.1:4175` จากเครื่อง Host; Seed ข้อมูลเพียงหนึ่งครั้งต่อ `PDCA_DEMO_DIR` แล้วเรียก `demo:start` เพื่อเปิดชุดเดิม ถ้าเคย Seed แล้วอย่าทำซ้ำบนโฟลเดอร์เดิม

**Factory Server ใช้ Verified Prebuilt ZIP และ Node.js 24.x ตั้งแต่ 24.11.0 ที่ IT อนุมัติเท่านั้น — ไม่ต้องทำ `npm ci` บน Server** ดูวิธีรับและตรวจ Package ใน [README4IT.html](README4IT.html)

## หลักการควบคุมความเปลี่ยนแปลง

- สถานะ Source/PR/Artifact/Factory Test ต้องแยกจากกัน; Draft PR ไม่ใช่ Release
- Runtime Database, Audit, Backup, Pointer, Environment Keys และ Log ต้องอยู่ภายนอก Source และ ZIP ภายใต้สิทธิ์ IT
- Active DB Pointer ใช้เลือก **Workspace + Audit** คู่ที่ถูกต้อง; Witness ข้ามฐานตรวจป้องกันเปิด Workspace เก่าหลังมีการบันทึกที่ไม่ใช่ Deletion Event; ห้ามย้อนใช้ Source รุ่นก่อน Pointer โดยไม่ทำแผน Downgrade ตาม IT Runbook
- ก่อน Official Pilot ต้องผ่าน Factory LAN V-01 ถึง V-08 และ IT Security/Recovery Acceptance

_โครงการเริ่มจาก Project Starter Development Kit v0.3 และปรับกฎการพัฒนาเฉพาะโครงการตาม [v0.5](https://github.com/FillGH/project-starter-development-kit/releases/tag/v0.5) ใน WP-M01 เลขรุ่นนี้ใช้กับ Starter Kit เท่านั้น_
