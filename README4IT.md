# THE NODE OF PDCA — IT Quick Start

**NV-EC01-RC2** (`8d0b4ba`) เป็น Candidate ที่รับรองด้านวิศวกรรมเพื่อให้ IT ตรวจต่อ โปรดใช้ [เอกสารแก้ไข RC2](docs/it/RC2-erratum.html) พร้อม [คู่มือ IT ฉบับแก้ไข](docs/it/index.html) จาก Engineering สำเนาใน ZIP เดิมยังระบุ RC1 และมีคำแนะนำซ้อมกู้ที่ผิด ชุดทดสอบ FIX-01 แยกจาก RC2 การใช้ข้อมูลจริง Production และ Official Pilot ยังไม่ได้รับอนุมัติ

- **ติดตั้งใหม่**: ดู [README4IT.html](README4IT.html) ตรวจแหล่งที่มาและ SHA-256 ทั้งสองชั้นตาม A1 ใช้ Extract All นอก Temp และเปิด `SETUP.cmd` เฉพาะการติดตั้งใหม่ด้วยข้อมูลสมมติ ตรวจ ACL, IP และ Port ก่อนยืนยัน GO เก็บชุดส่งมอบเดิมใน Software Archive
- **เปิดใช้งาน**: ใช้ `START.cmd` ใน Folder ติดตั้ง หรือขั้นตอนเปิดอัตโนมัติใน A2 หลัง IT อนุมัติและทดสอบแล้ว
- **กู้ข้อมูล**: ใช้ `Maintenance\RECOVERY.cmd` ดู A3–A5 ต้องมี Audit คู่ที่ถูกต้อง งานทั่วไปหลัง Snapshot จะไม่ถูกเติมจาก Audit
- **อัปเดตหรือถอยรุ่นแอป**: ดู [PREBUILT_WINDOWS.md §6](deployment/PREBUILT_WINDOWS.md) สลับ `Application` คู่กับ `Maintenance\launcher.mjs` รักษาข้อมูลที่บันทึกเพิ่ม ห้าม Setup ทับหรือย้ายระบบเอง
