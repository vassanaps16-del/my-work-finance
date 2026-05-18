const surveys = window.surveys || [];

if (!surveys.length) {
  throw new Error('ไม่พบข้อมูลสำรวจ: โปรดใส่ข้อมูลในไฟล์ data.js');
}

const isGood = (item) => item.condition.includes('Good Condition');
const formatPercent = (value) => `${value.toFixed(value % 1 === 0 ? 0 : 1)}%`;
const parseThaiDate = (value) => {
  const [datePart, timePart] = value.split(', ');
  const [day, month, year] = datePart.split('/').map(Number);
  const [hour, minute, second] = timePart.split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute, second);
};

const groupBy = (items, keySelector) => items.reduce((acc, item) => {
  const key = keySelector(item);
  acc[key] = acc[key] || [];
  acc[key].push(item);
  return acc;
}, {});

const total = surveys.length;
const good = surveys.filter(isGood).length;
const actions = surveys.filter((item) => !isGood(item));
const actionRate = (actions.length / total) * 100;
const latest = surveys.map((item) => parseThaiDate(item.timestamp)).sort((a, b) => b - a)[0];

const setText = (id, value) => { document.getElementById(id).textContent = value; };

setText('totalSurveys', total.toLocaleString('th-TH'));
setText('goodSurveys', good.toLocaleString('th-TH'));
setText('improveSurveys', actions.length.toLocaleString('th-TH'));
setText('latestDate', latest.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }));
setText('improveRate', `${formatPercent(actionRate)} ต้องปรับปรุง`);
setText('actionCount', `${actions.length} รายการ`);

document.querySelector('.progress-ring').style.setProperty('--percent', (good / total) * 100);
document.querySelector('.progress-ring span').textContent = formatPercent((good / total) * 100);

const statusOrder = [
  'สภาพใช้งานได้ปกติ (Good Condition)',
  'ชำรุดควรรื้อถอน (Missing/Removed)',
  'ชำรุด/ต้องซ่อมแซม (Maintenance Required)',
  'อยู่ระหว่างการขอดำเนินการติดตั้งใหม่/ ขอ Renovate',
  'ไม่มีป้าย',
];

const statusBars = document.getElementById('statusBars');
const statusGroups = groupBy(surveys, (item) => item.condition);
statusOrder.forEach((status) => {
  const count = statusGroups[status]?.length || 0;
  if (!count) return;
  const percent = (count / total) * 100;
  const row = document.createElement('div');
  const tone = status.includes('Good') ? 'good' : status.includes('รื้อถอน') ? 'danger' : 'warn';
  row.className = 'status-row';
  row.innerHTML = `
    <div><span class="status-label">${status}</span><span class="status-meta">${formatPercent(percent)} ของทั้งหมด</span></div>
    <div class="track"><div class="fill ${tone}" style="width:${percent}%"></div></div>
    <div class="count">${count}</div>
  `;
  statusBars.appendChild(row);
});

const areaList = document.getElementById('areaList');
Object.entries(groupBy(surveys, (item) => item.area.split(' ')[0]))
  .map(([area, items]) => ({ area, total: items.length, actions: items.filter((item) => !isGood(item)).length }))
  .sort((a, b) => b.actions - a.actions || b.total - a.total)
  .forEach(({ area, total: areaTotal, actions: areaActions }) => {
    const percent = areaTotal ? (areaActions / areaTotal) * 100 : 0;
    const row = document.createElement('div');
    row.className = 'area-row';
    row.innerHTML = `
      <div><span class="area-title">${area}</span><span class="area-meta">สำรวจ ${areaTotal} รายการ</span></div>
      <div class="track"><div class="fill ${areaActions ? 'warn' : 'good'}" style="width:${Math.max(percent, areaActions ? 8 : 3)}%"></div></div>
      <div class="count">${areaActions} ต้องปรับปรุง</div>
    `;
    areaList.appendChild(row);
  });

const typeList = document.getElementById('typeList');
Object.entries(groupBy(surveys, (item) => item.signType.replace('ป้ายTower', 'Tower')))
  .map(([type, items]) => ({ type, total: items.length, good: items.filter(isGood).length }))
  .sort((a, b) => b.total - a.total)
  .forEach(({ type, total: typeTotal, good: typeGood }) => {
    const percent = (typeGood / typeTotal) * 100;
    const row = document.createElement('div');
    row.className = 'type-row';
    row.innerHTML = `
      <div><span class="type-title">${type}</span><span class="type-meta">สภาพดี ${typeGood}/${typeTotal}</span></div>
      <div class="track"><div class="fill ${percent === 100 ? 'good' : 'warn'}" style="width:${percent}%"></div></div>
      <div class="count">${formatPercent(percent)}</div>
    `;
    typeList.appendChild(row);
  });

const priorityArea = Object.entries(groupBy(actions, (item) => item.area.split(' ')[0]))
  .map(([area, items]) => ({ area, count: items.length }))
  .sort((a, b) => b.count - a.count)[0];

const insights = [
  `<strong>${good} จาก ${total} รายการ</strong> หรือ ${formatPercent((good / total) * 100)} อยู่ในสภาพใช้งานได้ปกติ`,
  `<strong>${actions.length} รายการ</strong> ต้องติดตามปรับปรุง โดยแบ่งเป็นรื้อถอน ${actions.filter((item) => item.condition.includes('รื้อถอน')).length} รายการ, ซ่อมแซม 1 รายการ, ติดตั้งใหม่/Renovate 1 รายการ และไม่มีป้าย 1 รายการ`,
  `<strong>เขต ${priorityArea.area}</strong> มีรายการต้องปรับปรุงมากที่สุด ${priorityArea.count} รายการ ควรจัดลำดับเป็นพื้นที่เร่งด่วน`,
  `<strong>ป้ายหน้าร้านค้า</strong> มีผลสำรวจดีที่สุด สภาพดีครบ 7 จาก 7 รายการ`,
];

document.getElementById('insightList').innerHTML = insights.map((item) => `<li>${item}</li>`).join('');

const pillClass = (condition) => {
  if (condition.includes('รื้อถอน')) return 'danger';
  if (condition.includes('Renovate') || condition.includes('ไม่มีป้าย')) return 'neutral';
  return '';
};

document.getElementById('actionTable').innerHTML = actions.map((item) => `
  <tr>
    <td>${item.code}</td>
    <td>${item.store}</td>
    <td>${item.signType}</td>
    <td><span class="status-pill ${pillClass(item.condition)}">${item.condition}</span></td>
    <td>${item.area}</td>
    <td>${item.suggestion || '-'}</td>
  </tr>
`).join('');
