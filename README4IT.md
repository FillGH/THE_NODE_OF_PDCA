# THE NODE OF PDCA — IT Quick Start

แตกชุดส่งมอบใน Folder แยก แล้วเปิด **SETUP.cmd** เลือก Folder ติดตั้งใหม่, IP/Port ที่ IT อนุมัติ และยืนยัน GO หลังตรวจ ACL. ข้อมูลสมมติเท่านั้น. Installed root มี START.cmd, Application, Configuration, Data, Maintenance. เปิด **START.cmd** ใน Folder ติดตั้งครั้งต่อไป; ไม่ต้องใช้ชุดส่งมอบอีก. เก็บชุดส่งมอบใน Software Archive. ไม่ต้อง npm หรือกรอก SHA.

[README4IT.html](README4IT.html) เป็นคู่มือหลัก (สำเนาใน Maintenance). ห้าม Setup ทับข้อมูลเดิมหรือย้าย Installed System เอง. Recovery: Maintenance/RECOVERY.cmd. อัปเดตเฉพาะ Application จากรุ่นที่ติดตั้งอยู่ (NV-EC01-RC1, Candidate ยังไม่ใช่คำสั่งอนุมัติ): deployment/PREBUILT_WINDOWS.md หัวข้อ 6 ซึ่งต้องสลับ Maintenance\launcher.mjs คู่กับ Application. คู่มือ IT ฉบับเต็ม (HTML): docs/it/index.html ซึ่งอยู่ใน Package ที่ Application\docs\it\index.html ตั้งแต่รุ่นถัดจาก RC1 Production/Real Data/Official Pilot ยังไม่อนุมัติ.
