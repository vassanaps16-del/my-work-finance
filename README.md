# Dashboard สรุปผลสำรวจป้ายร้านค้า

โปรเจกต์นี้มี 2 วิธีใช้งาน:

## วิธีที่ 1: เปิดเป็นเว็บไฟล์ธรรมดา

ใช้ไฟล์ชุดนี้ใน root ของโปรเจกต์:

- `index.html` = หน้า dashboard
- `styles.css` = หน้าตา สี และ layout
- `data.js` = ข้อมูลสำรวจที่ต้องแก้
- `script.js` = logic คำนวณตัวเลข กราฟ และตาราง

ถ้าจะเพิ่มข้อมูล ให้แก้ที่ `data.js` ตรง `window.surveys = [ ... ];`

## วิธีที่ 2: สร้างเป็น Google Apps Script Web App

ใช้ไฟล์ในโฟลเดอร์ `apps-script/` แล้วนำไปวางใน Apps Script ดังนี้:

| ไฟล์ใน repo | สร้างใน Apps Script เป็น | ใช้ทำอะไร |
| --- | --- | --- |
| `apps-script/Code.gs` | Script file: `Code.gs` | เปิดหน้าเว็บด้วย `doGet()` |
| `apps-script/Index.html` | HTML file: `Index` | โครงหน้า dashboard |
| `apps-script/Styles.html` | HTML file: `Styles` | CSS/หน้าตา dashboard |
| `apps-script/Data.html` | HTML file: `Data` | ข้อมูลสำรวจที่ต้องแก้ |
| `apps-script/Script.html` | HTML file: `Script` | JavaScript สำหรับคำนวณ/แสดงผล |

> สำคัญ: ใน Apps Script ให้แก้ข้อมูลที่ไฟล์ `Data` เท่านั้น โดยเพิ่ม object ใน `window.surveys = [ ... ];`

ตัวอย่างข้อมูล 1 ร้านค้า:

```js
{ timestamp: '10/5/2026, 11:50:31', code: '11017252', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'ชื่อร้านค้า', area: 'EA2 NakhonRatchasima' }
```

หลังวางไฟล์ครบแล้ว ให้กด **Deploy > New deployment > Web app** เพื่อเผยแพร่เป็นลิงก์เว็บ
