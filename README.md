# CodeLV8 Projects

เว็บรวมโปรเจกต์สาธารณะของ CodeLV8 (เดิมชื่อ Dekwatdesign) ใช้ HTML, CSS และ JavaScript โดยตรง

## เปิดดูบนเครื่อง

ดับเบิลคลิก `index.html` หรือเปิดผ่าน HTTP จากโฟลเดอร์โปรเจกต์

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

เปิด http://127.0.0.1:8080/

## GitHub Pages

เมื่อไฟล์อยู่บน branch ที่ได้รับอนุมัติให้เผยแพร่ ให้เลือก **Settings → Pages → Deploy from a branch → main → /(root)** สำหรับ repo นี้ ไม่ต้องสั่ง build เว็บไซต์ตามค่าเริ่มต้นจะอยู่ที่ https://codelv8-org.github.io/projects/

ไฟล์ CSS และ JavaScript ใช้ URL แบบ relative เพื่อให้เปิดได้ทั้งจาก root และใต้ path `/projects/`

## ปรับรายการโปรเจกต์

รายการใน `catalog.js` อ้างอิงรีโปสาธารณะจาก [CodeLV8](https://github.com/orgs/codelv8-org/repositories) และ [Dekwatdesign](https://github.com/dekwatdesign?tab=repositories) ณ วันที่ 18 ธันวาคม 2026 หน้าเว็บอ่านรายการจากไฟล์นี้ จึงเปิดดูได้โดยไม่ต้องเรียก GitHub API

เมื่อเพิ่มหรือย้ายรีโป ให้ปรับ `name`, `owner`, `category`, `description`, `language` และ `url` ตามข้อมูลที่อนุญาตให้เผยแพร่ ช่องคำอธิบายและภาษาว่างได้
