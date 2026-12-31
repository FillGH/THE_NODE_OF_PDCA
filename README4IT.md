# THE NODE OF PDCA — IT Quick Start

**NV-EC01-RC3** รวมการแก้ไข FIX-01 ตรวจ Source และ SHA-256 ทั้งสองชั้นกับบันทึกแยกที่ IT เชื่อถือก่อนใช้ [คู่มือ IT](docs/it/index.html) สำหรับ RC2 เดิม (`8d0b4ba`) ให้อ่าน [ข้อแก้ไข RC2](docs/it/RC2-erratum.html) แยกต่างหาก ห้ามใช้ค่า Hash ของรุ่นนั้นตรวจ RC3

- **ติดตั้งใหม่**: ดู [README4IT.html](README4IT.html) ใช้ Extract All นอก Temp และเปิด `SETUP.cmd` ในชุดส่งมอบ ตรวจ ACL, IP และ Port แล้วเลือก `GO` เพื่อสร้างข้อมูลตัวอย่าง หรือ `EMPTY` เพื่อเริ่มฐานว่าง เก็บชุดส่งมอบเดิมใน Software Archive
- **เปิดใช้งาน**: ใช้ `START.cmd` ใน Folder ติดตั้ง หรือขั้นตอนเปิดอัตโนมัติใน A2 หลัง IT อนุมัติและทดสอบแล้ว
- **กู้ข้อมูล**: ใช้ `Maintenance\RECOVERY.cmd` ดู A3–A5 ต้องมี Audit คู่ที่ถูกต้อง งานทั่วไปหลัง Snapshot จะไม่ถูกเติมจาก Audit
- **อัปเดตหรือถอยรุ่นแอป**: ดู [PREBUILT_WINDOWS.md §6](deployment/PREBUILT_WINDOWS.md) สลับ `Application` คู่กับ `Maintenance\launcher.mjs` รักษาข้อมูลที่บันทึกเพิ่ม ห้าม Setup ทับหรือย้ายระบบเอง
- **ตรวจรับ**: ใช้ข้อมูลสมมติจนผ่าน STOP/GO 1 และได้รับอนุมัติจาก IT และ Owner ตรวจ [แผน Pilot](design/PILOT_VERIFY.md) ก่อนใช้ข้อมูลจริง ผ่าน STOP/GO 2 และรับอนุมัติ Release และ Deployment ก่อนเปิด Production ใช้ชุดเดิมทั้งชุดเมื่อข้อมูลรุ่นและเงื่อนไขตรงกัน
