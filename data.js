// ใส่หรือแก้ไขข้อมูลสำรวจในไฟล์นี้เท่านั้น
// วิธีเพิ่มข้อมูล: คัดลอก object 1 ชุด แล้วแก้ค่า timestamp, code, signType, condition, suggestion, store และ area
// สถานะที่ระบบนับเป็นสภาพดี ต้องมีคำว่า "Good Condition" อยู่ใน condition
window.surveys = [
  { timestamp: '28/4/2026, 14:25:43', code: '11000220', signType: 'ป้ายล้อลาก/ป้ายกล่องไฟ', condition: 'ไม่มีป้าย', suggestion: '', store: 'ห้างหุ้นส่วนจำกัด โง้วเฮงฮวดวัสดุ', area: 'CA3 Nakhonpathom' },
  { timestamp: '29/4/2026, 13:40:24', code: '11001072', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'พรชัยวัสดุภัณฑ์', area: 'CA2 Ayutthaya' },
  { timestamp: '28/4/2026, 13:55:37', code: '11000001', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'บริษัท เจริญสิทธิภัณฑ์ฮาร์ดแวร์', area: 'MA2 BKK Center' },
  { timestamp: '28/4/2026, 13:56:22', code: '11001539', signType: 'ป้ายแขวน', condition: 'ชำรุด/ต้องซ่อมแซม (Maintenance Required)', suggestion: '', store: 'บริษัท สมาร์ทเพ้นท์ จำกัด', area: 'MA1 BKK West' },
  { timestamp: '3/5/2026, 6:30:07', code: '11013399', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'บริษัท โฮมเพ้นท์ จำกัด สาขา เทพา', area: 'MA3 BKK East' },
  { timestamp: '3/5/2026, 6:30:56', code: '11000874', signType: 'ป้ายแขวน', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'ร้าน ธนะวัฒน์', area: 'EA1 Khon Kaen' },
  { timestamp: '3/5/2026, 6:31:39', code: '11000559', signType: 'ป้ายล้อลาก/ป้ายกล่องไฟ', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'บริษัท เจริญธุรกิจ(1990) จำกัด', area: 'SA1 Surat Thani' },
  { timestamp: '3/5/2026, 6:32:30', code: '11000688', signType: 'Tower', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'อนันต์สุขสมค้าวัสดุภัณฑ์', area: 'SA2 Phuket' },
  { timestamp: '4/5/2026, 18:30:24', code: '11000431', signType: 'ป้ายTower', condition: 'ชำรุดควรรื้อถอน (Missing/Removed)', suggestion: '', store: 'ห้างหุ้นส่วนจำกัด ปรีดาสุทธิ์การ', area: 'SA1 Surat Thani' },
  { timestamp: '4/5/2026, 18:31:30', code: '11005296', signType: 'ป้ายล้อลาก/ป้ายกล่องไฟ', condition: 'อยู่ระหว่างการขอดำเนินการติดตั้งใหม่/ ขอ Renovate', suggestion: '', store: 'บริษัท โปรเกรส ฮาร์ดแวร์ จำกัด', area: 'SA3 Songkhla' },
  { timestamp: '10/5/2026, 11:06:46', code: '11000045', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: 'ดูดีมาก', store: 'ชัยยงค์เคหะภัณฑ์', area: 'MA1 BKK West' },
  { timestamp: '10/5/2026, 11:21:44', code: '11000723', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: 'งานดีมาก', store: 'ห้างหุ้นส่วนจำกัด นางรองทวีรัตน์', area: 'EA2 NakhonRatchasima' },
  { timestamp: '10/5/2026, 11:24:40', code: '11006701', signType: 'ป้ายล้อลาก/ป้ายกล่องไฟ', condition: 'ชำรุดควรรื้อถอน (Missing/Removed)', suggestion: 'ใครจะกล้ารื้อคะ', store: 'ห้างหุ้นส่วนจำกัด วี.อาร์.ที.เทรด', area: 'SA1 Surat Thani' },
  { timestamp: '10/5/2026, 11:47:34', code: '11003221', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'บริษัท เวก้า เพ้นท์ แอนด์ คอนแมท', area: 'MA2 BKK Center' },
  { timestamp: '10/5/2026, 11:50:31', code: '11017252', signType: 'ป้ายหน้าร้านค้า', condition: 'สภาพใช้งานได้ปกติ (Good Condition)', suggestion: '', store: 'บริษัท วิษณุภัณฑ์ สาขาเขาใหญ่', area: 'EA2 NakhonRatchasima' },
];

