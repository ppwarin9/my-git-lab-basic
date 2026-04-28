# Git Cheat Sheet & Guide 🚀

โปรเจกต์นี้รวบรวมคำสั่งพื้นฐานและการใช้งาน Git สำหรับผู้เริ่มต้น เพื่อช่วยให้การทำ Version Control เป็นเรื่องง่าย

## 📌 สารบัญ

- [การตั้งค่าเริ่มต้น](#การตั้งค่าเริ่มต้น)
- [คำสั่งพื้นฐานที่ใช้บ่อย](#คำสั่งพื้นฐานที่ใช้บ่อย)
- [การจัดการ Branch](#การจัดการ-branch)
- [การทำงานกับ Remote Repository](#การทำงานกับ-remote-repository)

---

## 🛠 การตั้งค่าเริ่มต้น (Configuration)

ก่อนเริ่มใช้งานครั้งแรก ควรตั้งชื่อและอีเมลเพื่อระบุตัวตนในการ Commit:

```bash
# ตั้งชื่อผู้ใช้งาน
git config --global user.name "Your Name"

# ตั้งอีเมล
git config --global user.email "yourname@example.com"

# ตรวจสอบการตั้งค่า
git config --list
```

## 📝 คำสั่งพื้นฐานที่ใช้บ่อย (Basic Commands)

ขั้นตอนการบันทึกการเปลี่ยนแปลงของไฟล์:

1.  **Initialize:** สร้าง Git ในโฟลเดอร์ปัจจุบัน
    ```bash
    git init
    ```
2.  **Check Status:** ตรวจสอบสถานะของไฟล์
    ```bash
    git status
    ```
3.  **Add:** เพิ่มไฟล์ไปยัง Staging Area
    ```bash
    git add .          # เพิ่มไฟล์ทั้งหมด
    git add filename   # เพิ่มเฉพาะไฟล์ที่ระบุ
    ```
4.  **Commit:** บันทึกการเปลี่ยนแปลงลงในประวัติ
    ```bash
    git commit -m "ข้อความอธิบายสิ่งที่แก้ไข"
    ```

## 🌿 การจัดการ Branch

ใช้สำหรับแยกการทำงานออกเป็นส่วนๆ ไม่ให้ปนกับโค้ดหลัก

- **สร้าง Branch ใหม่:** `git branch <branch-name>`
- **สลับไป Branch อื่น:** `git checkout <branch-name>`
- **รวม Branch:** `git merge <branch-name>`

## ☁️ การทำงานกับ Remote (GitHub/GitLab)

เชื่อมต่อโปรเจกต์ในเครื่องขึ้นไปยัง Server:

```bash
# เพิ่ม URL ของ Remote
git remote add origin <url-repository>

# ส่งข้อมูลขึ้น Server
git push -u origin main

# ดึงข้อมูลล่าสุดลงมา
git pull origin main
```

---

💡 **Tip:** หากต้องการแก้ไขคำสั่งที่พิมพ์ผิดล่าสุด ให้ใช้ `git commit --amend`
