<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TOA Salesman & District Portal Dashboard (Excel Sync)</title>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            font-family: 'Prompt', sans-serif;
            background-color: #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
        @media print {
            .no-print { display: none !important; }
            body { background: white; color: black; }
            main { padding: 0 !important; }
        }
    </style>
</head>
<body class="flex min-h-screen text-slate-800">

    <aside class="w-72 bg-slate-900 text-slate-200 flex flex-col hidden lg:flex shrink-0 border-r border-slate-800 no-print">
        <div class="p-6 border-b border-slate-800 flex items-center gap-3">
            <div class="bg-blue-600 text-white p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
                <i class="fa-solid fa-file-excel text-xl"></i>
            </div>
            <div>
                <h1 class="font-bold text-white leading-tight">TOA Sales Portal</h1>
                <p class="text-xs text-slate-400">ระบบอัปเดตและวิเคราะห์เขตขาย</p>
            </div>
        </div>
        
        <nav class="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
            <a href="#" onclick="resetFilters()" class="flex items-center gap-3 px-4 py-3 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-xl font-medium transition-all">
                <i class="fa-solid fa-users-viewfinder text-lg"></i>
                <span>ดูข้อมูลรายเขตขายทั้งหมด</span>
            </a>
            
            <div class="pt-4 pb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                คัดกรองด่วนตามกลุ่มสำนักงาน (Office)
            </div>
            
            <a href="#" onclick="filterByOffice('METROPOLIS')" class="flex items-center justify-between px-4 py-2.5 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 rounded-xl transition-all text-sm group">
                <div class="flex items-center gap-2.5">
                    <i class="fa-solid fa-city text-xs text-slate-600 group-hover:text-blue-400"></i>
                    <span>METROPOLIS (MA1-MA5)</span>
                </div>
                <span class="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md office-badge" id="side-count-METROPOLIS">0</span>
            </a>
            
            <a href="#" onclick="filterByOffice('CENTRAL')" class="flex items-center justify-between px-4 py-2.5 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 rounded-xl transition-all text-sm group">
                <div class="flex items-center gap-2.5">
                    <i class="fa-solid fa-map text-xs text-slate-600 group-hover:text-blue-400"></i>
                    <span>CENTRAL (CA1-CA4)</span>
                </div>
                <span class="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md office-badge" id="side-count-CENTRAL">0</span>
            </a>
            
            <a href="#" onclick="filterByOffice('NORTH-EASTERN')" class="flex items-center justify-between px-4 py-2.5 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 rounded-xl transition-all text-sm group">
                <div class="flex items-center gap-2.5">
                    <i class="fa-solid fa-rice text-xs text-slate-600 group-hover:text-blue-400"></i>
                    <span>NORTH-EASTERN (อีสาน)</span>
                </div>
                <span class="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md office-badge" id="side-count-NORTH-EASTERN">0</span>
            </a>
            
            <a href="#" onclick="filterByOffice('NORTHERN')" class="flex items-center justify-between px-4 py-2.5 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 rounded-xl transition-all text-sm group">
                <div class="flex items-center gap-2.5">
                    <i class="fa-solid fa-mountain text-xs text-slate-600 group-hover:text-blue-400"></i>
                    <span>NORTHERN (เหนือ)</span>
                </div>
                <span class="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md" id="side-count-NORTHERN">0</span>
            </a>
            
            <a href="#" onclick="filterByOffice('SOUTHERN')" class="flex items-center justify-between px-4 py-2.5 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 rounded-xl transition-all text-sm group">
                <div class="flex items-center gap-2.5">
                    <i class="fa-solid fa-umbrella-beach text-xs text-slate-600 group-hover:text-blue-400"></i>
                    <span>SOUTHERN (ใต้)</span>
                </div>
                <span class="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-md border-slate-700" id="side-count-SOUTHERN">0</span>
            </a>
        </nav>

        <div class="p-4 border-t border-slate-800 bg-slate-950/40 text-xs text-slate-500 text-center">
            ระบบความปลอดภัย Client-Side 100% ข้อมูลไม่รั่วไหลออกภายนอก
        </div>
    </aside>

    <main class="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        
        <header class="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
            <div>
                <h2 class="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <i class="fa-solid fa-layer-group text-blue-600"></i>
                    <span>ระบบดูข้อมูลและประมวลผลผู้แทนขายอัตโนมัติ (Dynamic SM Portal)</span>
                </h2>
                <p class="text-sm text-slate-500 mt-0.5">รองรับการอัปโหลดไฟล์จาก Excel โดยตรง พร้อมระบบแยกเขต Metropolis (MA1-MA5) และ Central อัตโนมัติ</p>
            </div>
            <div class="flex gap-2 w-full sm:w-auto no-print">
                <button onclick="window.print()" class="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-medium text-sm transition-all shadow-sm cursor-pointer w-full sm:w-auto">
                    <i class="fa-solid fa-print"></i>
                    <span>พิมพ์รายงาน / เซฟ PDF</span>
                </button>
            </div>
        </header>

        <div class="p-6 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
            
            <div id="upload-box" class="bg-white p-6 rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-500 bg-blue-50/20 transition-all text-center space-y-3 cursor-pointer no-print">
                <input type="file" id="excelFile" accept=".xlsx, .xls, .csv" class="hidden" onchange="processExcel(this)">
                <div onclick="document.getElementById('excelFile').click()" class="space-y-2">
                    <i class="fa-solid fa-cloud-arrow-up text-4xl text-slate-400 animate-bounce"></i>
                    <p class="text-base font-semibold text-slate-700">คลิกที่นี่ หรือ ลากไฟล์ Excel รายชื่อเซลล์ (.xlsx / .csv) มาวางเพื่ออัปเดตข้อมูล</p>
                    <p class="text-xs text-slate-400">ระบบจะทำการกวาดหาหัวตารางและเชื่อมข้อมูลคู่รหัสสายงานให้อัตโนมัติทันที</p>
                </div>
                <div id="file-info" class="hidden text-sm text-emerald-600 font-medium bg-emerald-50 inline-block px-4 py-1.5 rounded-full border border-emerald-100"></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-slate-500">จำนวนเขตการขายทั้งหมด</p>
                        <h3 class="text-3xl font-bold text-slate-900 mt-1" id="stat-districts">0 <span class="text-sm font-normal text-slate-400">เขต</span></h3>
                    </div>
                    <div class="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <i class="fa-solid fa-map-location text-xl"></i>
                    </div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-slate-500">ผู้แทนขายปฏิบัติการอยู่</p>
                        <h3 class="text-3xl font-bold text-emerald-600 mt-1" id="stat-active">0 <span class="text-sm font-normal text-slate-400">คน</span></h3>
                    </div>
                    <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <i class="fa-solid fa-user-check text-xl"></i>
                    </div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-slate-500">เขตว่าง (พนักงานลาออก)</p>
                        <h3 class="text-3xl font-bold text-rose-600 mt-1" id="stat-vacancies">0 <span class="text-sm font-normal text-rose-400">พื้นที่</span></h3>
                    </div>
                    <div class="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
                        <i class="fa-solid fa-circle-exclamation text-xl"></i>
                    </div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-slate-500">ทีมขายพิเศษ (Engineer/Spec)</p>
                        <h3 class="text-3xl font-bold text-amber-600 mt-1" id="stat-special">0 <span class="text-sm font-normal text-amber-400">ทีม</span></h3>
                    </div>
                    <div class="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                        <i class="fa-solid fa-helmet-safety text-xl"></i>
                    </div>
                </div>
            </div>

            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 no-print">
                <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-sliders text-blue-600"></i>
                        <h4 class="font-semibold text-slate-900">แผงสืบค้นและคัดกรองอัจฉริยะ (อ้างอิงโครงสร้างจริง)</h4>
                    </div>
                    <button onclick="resetFilters()" class="text-xs text-blue-600 hover:text-blue-800 font-medium cursor-pointer">ล้างตัวกรองทั้งหมด</button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label class="block text-xs font-medium text-slate-500 mb-1.5">1. กลุ่มสำนักงานขายหลัก (SALE OFFICE NAME)</label>
                        <select id="officeSelect" onchange="onOfficeChange()" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all cursor-pointer">
                            <option value="">-- แสดงทั้งหมดทุกสำนักงาน --</option>
                            <option value="METROPOLIS">METROPOLIS (กรุงเทพฯและปริมณฑล)</option>
                            <option value="CENTRAL">CENTRAL (ภาคกลาง)</option>
                            <option value="NORTH-EASTERN">NORTH-EASTERN (ภาคอีสาน)</option>
                            <option value="NORTHERN">NORTHERN (ภาคเหนือ)</option>
                            <option value="SOUTHERN">SOUTHERN (ภาคใต้)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-500 mb-1.5">2. กลุ่มทีมขายย่อย (SALE GROUP NAME)</label>
                        <select id="groupSelect" onchange="filterRecords()" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all cursor-pointer">
                            <option value="">-- เลือกกลุ่มทีมขายย่อย --</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-slate-500 mb-1.5">3. ค้นหาด่วนแบบอิสระ (Smart Search)</label>
                        <div class="relative">
                            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                            <input id="textSearch" onkeyup="filterRecords()" type="text" placeholder="พิมพ์ชื่อเซลล์, ชื่อเล่น, รหัสเขตพื้นที่, หรือผู้บริหาร..." class="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all">
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col">
                <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-slate-50/50">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-rectangle-list text-slate-500"></i>
                        <span class="font-semibold text-slate-900">ตารางแสดงรายชื่อสายผู้แทนขายและเขตที่รับผิดชอบ</span>
                    </div>
                    <span id="matchCounter" class="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium border border-blue-100">โปรดอัปโหลดไฟล์เพื่อเริ่มทำงาน</span>
                </div>
                
                <div class="overflow-x-auto custom-scrollbar">
                    <table class="w-full text-left border-collapse min-w-[1100px]">
                        <thead>
                            <tr class="bg-slate-100/70 text-slate-600 uppercase text-xs font-semibold tracking-wider border-b border-slate-200">
                                <th class="py-3.5 px-5 w-28">รหัสเขตขาย</th>
                                <th class="py-3.5 px-5">ชื่อเขตพื้นที่ / สำนักงานที่สังกัด</th>
                                <th class="py-3.5 px-5">ผู้แทนฝ่ายขาย (SM)</th>
                                <th class="py-3.5 px-5">ข้อมูลการติดต่อ</th>
                                <th class="py-3.5 px-5">สายผู้บังคับบัญชาตรง (Sup / MGR)</th>
                                <th class="py-3.5 px-5">AR Officer (เครดิตบัญชี)</th>
                            </tr>
                        </thead>
                        <tbody id="dataTableBody" class="divide-y divide-slate-150 text-sm text-slate-700">
                            <tr>
                                <td colspan="6" class="py-16 text-center text-slate-400 font-medium bg-slate-50/50">
                                    <i class="fa-solid fa-folder-open text-4xl block mb-3 text-slate-300"></i>
                                    ยังไม่มีข้อมูลในระบบในขณะนี้ กรุณาลากไฟล์ Excel มาวางในกล่องด้านบนเพื่อโหลดข้อมูลจริง
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            
        </div>
    </main>

    <script>
        // โครงสร้างหลักในการล็อคกลุ่มเขตตามคำติชม ป้องกันการปนกันของข้อมูล
        const officeGroupMap = {
            "METROPOLIS": ["MA1 BKK West", "MA2 BKK Center", "MA3 BKK East", "MA4 BKK North", "MA5 Bkk North East", "SALE ENGINEER"],
            "CENTRAL": ["CA1 Chonburi-Rayong", "CA2 Ayutthaya", "CA3 Nakhonpathom", "CA4 ChonChachoengsao", "Spec ภาค"],
            "NORTH-EASTERN": ["EA1 Khon Kaen", "EA2 NakhonRatchasima", "EA3 Ubon Ratchathani", "SALE ENGINEER", "Spec ภาค"],
            "NORTHERN": ["NA1 Chiang Mai", "NA2 Phitsanulok", "NA3 Chiang Rai", "SALE ENGINEER", "Spec ภาค"],
            "SOUTHERN": ["SA1 Surat Thani", "SA2 Phuket", "SA3 Songkhla", "SALE ENGINEER", "Spec ภาค"]
        };

        let processedDataset = [];

        // ตัวดักจับการลากและวางไฟล์ (Drag and Drop)
        const dropzone = document.getElementById('upload-box');
        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('border-blue-500', 'bg-blue-50/50'); });
        dropzone.addEventListener('dragleave', () => { dropzone.classList.remove('border-blue-500', 'bg-blue-50/50'); });
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('border-blue-500', 'bg-blue-50/50');
            if (e.dataTransfer.files.length > 0) {
                document.getElementById('excelFile').files = e.dataTransfer.files;
                processExcel(document.getElementById('excelFile'));
            }
        });

        // ฟังก์ชันหลักในการอ่านและจัดระเบียบไฟล์ Excel
        function processExcel(input) {
            const file = input.files[0];
            if (!file) return;

            // แสดงชื่อไฟล์ที่อัปโหลดสำเร็จ
            const fileInfo = document.getElementById('file-info');
            fileInfo.innerHTML = `<i class="fa-solid fa-file-circle-checkmr-1.5"></i> โหลดสำเร็จ: ${file.name}`;
            fileInfo.classList.remove('hidden');

            const reader = new FileReader();
            reader.onload = function(e) {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                
                // อ่านข้อมูลจาก Sheet แรก
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                
                // แปลงเป็น Array แถวดิบ
                const rawRows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                parseCleanDataset(rawRows);
            };
            reader.readAsArrayBuffer(file);
        }

        // ฟังก์ชันกวาดหาหัวข้อคอลัมน์จริง (กรณีหัวตารางไม่ได้อยู่บรรทัดแรกสุด)
        function parseCleanDataset(rows) {
            let headerIdx = -1;
            let keys = [];

            // ค้นหาแถวที่มีคอลัมน์ชื่อหลักเพื่อตั้งเป็น Header หลัก
            for (let i = 0; i < rows.length; i++) {
                const rowStr = rows[i].map(c => String(c).replace(/\s+/g, ' ').trim());
                if (rowStr.includes('SALE OFFICE NAME') || rowStr.some(text => text.includes('OFFICE NAME'))) {
                    headerIdx = i;
                    keys = rowStr;
                    break;
                }
            }

            // ถ้าระบบหาหัวตารางไม่เจอแบบคำตรงเป๊ะ ให้เดาแถวที่ 3 (Index 2) ตามโครงสร้างมาตรฐาน TOA
            if (headerIdx === -1) {
                headerIdx = 2;
                keys = rows[2] ? rows[2].map(c => String(c).replace(/\s+/g, ' ').trim()) : [];
            }

            processedDataset = [];

            // ทำความสะอาดคีย์เพื่อดึงค่าได้ถูกต้อง
            const cleanKeys = keys.map(k => k.replace(/\n/g, ' ').trim());

            // ลูปดึงข้อมูลตั้งแต่แถวหลังหัวตารางลงไป
            for (let i = headerIdx + 1; i < rows.length; i++) {
                const row = rows[i];
                if (!row || row.length === 0) continue;

                // สร้าง Object จับคู่ Key-Value ให้แถวนั้นๆ
                let item = {};
                cleanKeys.forEach((key, colIdx) => {
                    item[key] = row[colIdx] !== undefined ? String(row[colIdx]).trim() : '';
                });

                // ตรวจหาคอลัมน์รหัสเขตขาย หากไม่มีถือว่าเป็นแถวว่างหรือแถวสรุปขยะ
                const districtId = item['Sale District'] || item['SaleDistrict'] || row[6]; 
                if (!districtId || districtId === 'undefined' || districtId === '') continue;

                // แมปค่าเข้าสู่โครงสร้างกลางเพื่อความเสถียร
                const officeName = (item['SALE OFFICE NAME'] || item['SALE OFFICE'] || '').toUpperCase();
                const groupName = item['SALE GROUP NAME'] || item['SALE GROUP'] || '';
                const smName = item['SM Name'] || item['SM'] || '[เขตพื้นที่ว่าง]';
                const remark = item['Remark'] || '';

                const isVacancy = smName.includes('ว่าง') || remark.includes('ว่าง') || smName === '[เขตพื้นที่ว่าง]';
                const isNew = remark.includes('ใหม่') || remark.includes('สีน้ำเงิน');
                const isChange = remark.includes('เปลี่ยน') || remark.includes('โอน');

                processedDataset.push({
                    office: officeName,
                    group: groupName,
                    districtId: districtId,
                    districtName: item['Sale District Name'] || item['Sale DistrictName'] || '-',
                    smName: smName,
                    nickname: item['ชื่อเล่น'] || '-',
                    phone: item['เบอร์โทร'] || '-',
                    email: item['อีเมล'] || '-',
                    supName: item['Supervisor Name'] || item['Supervisor'] || '-',
                    mgrName: item['MGR NAME'] || item['MGR'] || '-',
                    regMgr: item['Region MGR NAME'] || item['Region MGR'] || '-',
                    ar: item['AR Officer Memo'] || item['AR'] || '-',
                    isVacancy: isVacancy,
                    isNew: isNew,
                    isChange: isChange
                });
            }

            // แสดงผลข้อมูลทันทีหลังอัปโหลด
            updateSidebarCounts();
            filterRecords();
        }

        // อัปเดตตัวเลขจำนวนแถวในแถบเมนูด้านซ้ายย่อยอัตโนมัติ
        function updateSidebarCounts() {
            Object.keys(officeGroupMap).forEach(off => {
                const count = processedDataset.filter(r => r.office === off).length;
                const badge = document.getElementById(`side-count-${off}`);
                if (badge) badge.innerText = count;
            });
        }

        // ปรับตัวเลือกทีมขายย่อยด้านขวา เมื่อเลือกสำนักงานหลักให้สัมพันธ์กัน
        function onOfficeChange() {
            const officeSelect = document.getElementById('officeSelect');
            const groupSelect = document.getElementById('groupSelect');
            const selectedOffice = officeSelect.value;
            
            groupSelect.innerHTML = '<option value="">-- แสดงทั้งหมดทุกกลุ่มทีมย่อย --</option>';
            
            if (selectedOffice && officeGroupMap[selectedOffice]) {
                officeGroupMap[selectedOffice].forEach(group => {
                    const opt = document.createElement('option');
                    opt.value = group;
                    opt.innerText = group;
                    groupSelect.appendChild(opt);
                });
            }
            
            filterRecords();
        }

        function filterByOffice(officeName) {
            document.getElementById('officeSelect').value = officeName;
            onOfficeChange();
        }

        function resetFilters() {
            document.getElementById('officeSelect').value = '';
            document.getElementById('textSearch').value = '';
            onOfficeChange();
        }

        // ระบบคัดกรองตารางแบบ Multi-Criteria
        function filterRecords() {
            const officeVal = document.getElementById('officeSelect').value;
            const groupVal = document.getElementById('groupSelect').value;
            const searchVal = document.getElementById('textSearch').value.toLowerCase().trim();

            const filtered = processedDataset.filter(item => {
                const matchOffice = !officeVal || item.office === officeVal;
                const matchGroup = !groupVal || item.group === groupVal;
                const matchSearch = !searchVal || 
                                    item.smName.toLowerCase().includes(searchVal) || 
                                    item.districtName.toLowerCase().includes(searchVal) || 
                                    item.districtId.toLowerCase().includes(searchVal) ||
                                    item.phone.includes(searchVal) ||
                                    item.supName.toLowerCase().includes(searchVal) ||
                                    item.group.toLowerCase().includes(searchVal);
                return matchOffice && matchGroup && matchSearch;
            });

            renderTable(filtered);
            updateDashboardWidgets(filtered);
        }

        // อัปเดตกล่องแผงตัวเลขสถิติด้านบนแบบ Dynamic
        function updateDashboardWidgets(data) {
            document.getElementById('stat-districts').innerHTML = `${data.length} <span class="text-sm font-normal text-slate-400">เขต</span>`;
            
            const activeCount = data.filter(r => !r.isVacancy).length;
            document.getElementById('stat-active').innerHTML = `${activeCount} <span class="text-sm font-normal text-slate-400">คน</span>`;
            
            const vacancyCount = data.filter(r => r.isVacancy).length;
            document.getElementById('stat-vacancies').innerHTML = `${vacancyCount} <span class="text-sm font-normal text-rose-400">พื้นที่</span>`;
            
            const specialCount = data.filter(r => r.group.includes('SALE ENGINEER') || r.group.includes('Spec')).length;
            document.getElementById('stat-special').innerHTML = `${specialCount} <span class="text-sm font-normal text-amber-400">ทีม</span>`;
            
            document.getElementById('matchCounter').innerText = `พบข้อมูลที่ตรงกันทั้งหมด ${data.length} รายการ`;
        }

        // แสดงผลและวาดตารางข้อมูลพนักงานขาย
        function renderTable(data) {
            const tbody = document.getElementById('dataTableBody');
            tbody.innerHTML = '';

            if (data.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="py-12 text-center text-slate-400 font-medium">
                            <i class="fa-solid fa-circle-info text-2xl block mb-2 text-slate-300"></i>
                            ไม่พบข้อมูลใดๆ ที่ตรงตามเงื่อนไขการค้นหาปัจจุบัน
                        </td>
                    </tr>
                `;
                return;
            }

            data.forEach(item => {
                let trClass = "hover:bg-slate-50/70 transition-colors";
                let smBadge = "";

                // ตรวจสอบและให้ความสำคัญกับสีสถานะเขตว่าง/พนักงานเข้าใหม่
                if (item.isVacancy) {
                    trClass = "bg-rose-50/40 hover:bg-rose-50/70 text-rose-950 transition-colors";
                    smBadge = `<span class="ml-2 inline-flex items-center gap-1 bg-rose-100 text-rose-700 text-xs px-2 py-0.5 rounded-md font-medium"><i class="fa-solid fa-triangle-exclamation text-[10px]"></i>เขตพื้นที่ว่าง</span>`;
                } else if (item.isNew) {
                    trClass = "bg-blue-50/30 hover:bg-blue-50/60 transition-colors";
                    smBadge = `<span class="ml-2 inline-flex items-center bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-md font-medium">SM บรรจุใหม่</span>`;
                } else if (item.isChange) {
                    trClass = "bg-purple-50/20 hover:bg-purple-50/40 transition-colors";
                    smBadge = `<span class="ml-2 inline-flex items-center bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-md font-medium">ปรับโอนย้าย</span>`;
                }

                const row = `
                    <tr class="${trClass}">
                        <td class="py-3.5 px-5 font-bold text-slate-700">${item.districtId}</td>
                        <td class="py-3.5 px-5">
                            <div class="font-semibold text-slate-900">${item.districtName}</div>
                            <div class="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                                <span class="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-600 font-medium">${item.office}</span>
                                <span class="text-slate-300">/</span>
                                <span class="text-blue-600 font-medium">${item.group}</span>
                            </div>
                        </td>
                        <td class="py-3.5 px-5">
                            <div class="flex items-center">
                                <span class="font-semibold ${item.isVacancy ? 'text-rose-600 font-bold' : 'text-slate-900'}">${item.smName}</span>
                                ${smBadge}
                            </div>
                            ${item.nickname !== '-' ? `<span class="text-xs text-slate-400 mt-0.5 block">ชื่อเล่น: <strong class="text-slate-600 font-medium">${item.nickname}</strong></span>` : ''}
                        </td>
                        <td class="py-3.5 px-5 space-y-0.5">
                            ${item.phone !== '-' ? `<div class="text-xs text-slate-700 flex items-center gap-1"><i class="fa-solid fa-phone text-slate-400 w-3.5"></i>${item.phone}</div>` : ''}
                            ${item.email !== '-' ? `<div class="text-xs text-slate-500 flex items-center gap-1"><i class="fa-solid fa-envelope text-slate-400 w-3.5"></i><span class="truncate max-w-[200px]">${item.email}</span></div>` : ''}
                            ${item.phone === '-' && item.email === '-' ? '<span class="text-slate-300">-</span>' : ''}
                        </td>
                        <td class="py-3.5 px-5">
                            <div class="text-xs text-slate-700"><span class="text-slate-400 font-medium">Sup:</span> <strong class="font-medium text-slate-800">${item.supName}</strong></div>
                            <div class="text-xs text-slate-500 mt-0.5"><span class="text-slate-400 font-medium">MGR:</span> ${item.mgrName}</div>
                            <div class="text-[11px] text-slate-400 mt-0.5"><span class="text-slate-400">ผู้อำนวยการ:</span> ${item.regMgr}</div>
                        </td>
                        <td class="py-3.5 px-5">
                            <div class="text-xs font-medium text-slate-800 flex items-start gap-1">
                                <i class="fa-solid fa-file-shield text-slate-400 mt-0.5"></i>
                                <span>${item.ar}</span>
                            </div>
                        </td>
                    </tr>
                `;
                tbody.insertAdjacentHTML('beforeend', row);
            });
        }
    </script>
</body>
</html>
