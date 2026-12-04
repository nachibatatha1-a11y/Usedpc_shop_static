# Used PC Store — เวอร์ชัน Static (ไม่ใช้ PHP)
HTML + JavaScript ล้วน คุยกับ Supabase โดยตรง โฮสต์บน GitHub Pages ได้

## 1) ตั้งค่า Supabase (ทำครั้งเดียว)
1. SQL Editor → วาง `database/setup.sql` → Run
2. Authentication → **Sign In / Providers** → ปิด "Allow new users to sign up"
3. Authentication → Users → **Add user** (อีเมล + รหัสผ่านของแอดมิน)
4. SQL Editor รันคำสั่งนี้ (เปลี่ยนอีเมล) เพื่อให้บัญชีนั้นเป็นแอดมิน
       insert into admin_users select id from auth.users where email = 'admin@example.com';
5. แก้ `config.js` ถ้า URL / publishable key ไม่ตรง (ห้ามใส่ secret key)

## 2) ขึ้น GitHub Pages
1. สร้าง repo ใหม่ แล้ว push ไฟล์ทั้งหมดขึ้น branch `main`
2. Settings → Pages → Source: **Deploy from a branch** → `main` / `/ (root)`
3. รอสักครู่ จะได้ลิงก์ `https://<user>.github.io/<repo>/`
4. หลังบ้าน: `<ลิงก์>/admin.html`

> GitHub Pages ของบัญชีฟรีต้องใช้ repo แบบ **Public** — ปลอดภัยได้เพราะโค้ดมีเฉพาะ publishable key
> ส่วนข้อมูลถูกคุมด้วย RLS ในฐานข้อมูล

## ความปลอดภัย (สรุป)
- คนทั่วไปอ่านได้เฉพาะรายการเครื่องที่ยังไม่ขาย ข้อมูลผู้จองอ่านไม่ได้
- จองได้ผ่านฟังก์ชัน `create_reservation` เท่านั้น (ตรวจข้อมูล + กันจองซ้ำ + จำกัด 5 เครื่อง/ใบ)
- ดูใบจองได้เมื่อรู้รหัสใบจองเท่านั้น (สุ่ม 8 หลัก)
- แก้ไข/ลบเครื่อง อัปโหลดรูป ปิดใบจอง ทำได้เฉพาะบัญชีที่อยู่ในตาราง `admin_users`
