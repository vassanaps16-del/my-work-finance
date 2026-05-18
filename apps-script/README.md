# วิธีวางไฟล์ใน Google Apps Script

ถ้าต้องการทำเป็น Web App ด้วย Google Apps Script ให้สร้าง Project ใหม่ใน Apps Script แล้วสร้างไฟล์ตามนี้:

1. สร้างไฟล์ Script ชื่อ `Code.gs` แล้วคัดลอกเนื้อหาจาก `apps-script/Code.gs`
2. สร้างไฟล์ HTML ชื่อ `Index` แล้วคัดลอกเนื้อหาจาก `apps-script/Index.html`
3. สร้างไฟล์ HTML ชื่อ `Styles` แล้วคัดลอกเนื้อหาจาก `apps-script/Styles.html`
4. สร้างไฟล์ HTML ชื่อ `Data` แล้วคัดลอกเนื้อหาจาก `apps-script/Data.html`
5. สร้างไฟล์ HTML ชื่อ `Script` แล้วคัดลอกเนื้อหาจาก `apps-script/Script.html`

เวลาจะเพิ่ม/แก้ข้อมูลสำรวจ ให้แก้ที่ไฟล์ `Data` ใน Apps Script ตรง `window.surveys = [...]` เท่านั้น

จากนั้นกด **Deploy > New deployment > Web app** แล้วเลือก **Execute as: Me** และ **Who has access: Anyone with the link** หรือเฉพาะภายในองค์กรตามที่ต้องการ
