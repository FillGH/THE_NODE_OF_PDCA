import { categoryNames } from './model.js';

const $ = id => document.getElementById(id);
const pageSize = 50;
// Measures first and Status & Result prominent; every category stays available.
const order = [5, 4, 0, 1, 2, 3, 6];

export function installYokoten(request, openSource) {
  const query = $('yokotenQuery'), message = $('yokotenMessage');
  const rows = $('yokotenRows'), results = $('yokotenResults');
  let generation = 0, offset = 0, timer;
  const choices = [...order.map(cat => [String(cat), categoryNames[cat]]), ['all', 'ทุกประเภท']].map(([value, text]) => {
    const label = document.createElement('label');
    label.className = 'status-choice';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'yokotenCat';
    radio.value = value;
    label.append(radio, text);
    $('yokotenCats').append(label);
    return radio;
  });
  const selected = () => choices.find(radio => radio.checked).value;

  function clearResults() {
    rows.replaceChildren();
    results.hidden = true;
    $('yokotenRange').textContent = $('yokotenTime').textContent = message.textContent = '';
  }

  function reset() {
    query.value = '';
    choices[0].checked = true;
    offset = 0;
  }
  reset();

  function leave(endSession = false) {
    generation++;
    clearTimeout(timer);
    clearResults();
    if (endSession) reset();
  }

  function renderRow(row, seq) {
    const tr = document.createElement('tr');
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = row.title || 'Node ไม่มีชื่อ';
    button.dataset.yokotenNode = row.nodeId;
    button.dataset.workspaceId = row.pdcaId;
    button.addEventListener('click', () => {
      if (seq === generation) openSource(row, () => seq === generation);
    });
    const node = tr.insertCell();
    node.append(button);
    tr.insertCell().textContent = categoryNames[row.cat];
    const source = tr.insertCell();
    source.textContent = row.pdcaTitle;
    for (const [cell, id] of [[node, row.nodeId], [source, row.pdcaId]]) {
      const hint = document.createElement('small');
      hint.textContent = id.slice(0, 8);
      hint.title = id;
      cell.append(hint);
    }
    tr.insertCell().textContent = row.excerpt || '—';
    return tr;
  }

  async function refresh() {
    if (!$('yokoten').classList.contains('open')) return;
    clearTimeout(timer);
    const seq = ++generation;
    clearResults();
    const keyword = query.value.trim();
    const params = new URLSearchParams({ cat: selected(), limit: pageSize, offset });
    if (keyword) params.set('q', keyword);
    message.textContent = 'กำลังค้นหา…';
    try {
      const data = await request('/api/yokoten?' + params);
      if (seq !== generation) return;
      const { page } = data;
      if (offset && offset >= page.totalMatches) {
        offset = 0;
        message.textContent = 'หน้าที่เลือกไม่มีแล้ว · กรุณารีเฟรช';
        return;
      }
      if (page.offset !== offset || data.rows.length !== Math.min(pageSize, page.totalMatches - offset)) {
        throw new Error('ข้อมูลผลลัพธ์ไม่ครบ');
      }
      rows.replaceChildren(...data.rows.map(row => renderRow(row, seq)));
      const stamp = new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok', dateStyle: 'medium', timeStyle: 'medium',
      }).format(new Date(data.asOf));
      $('yokotenTime').textContent = 'ข้อมูล ณ ' + stamp + ' · กรุงเทพฯ';
      message.textContent = data.rows.length ? '' : 'ไม่พบ Node ที่ตรงกับเงื่อนไข';
      results.hidden = !data.rows.length;
      $('yokotenRange').textContent = `${offset + 1}–${offset + data.rows.length} จาก ${page.totalMatches} · อ่านข้อมูลใหม่ทุกหน้า`;
      $('yokotenPrev').disabled = !offset;
      $('yokotenNext').disabled = offset + pageSize >= page.totalMatches;
    } catch (error) {
      if (seq !== generation) return;
      clearResults();
      message.textContent = 'ค้นหาไม่สำเร็จ · ' + error.message + ' · กรุณารีเฟรช';
    }
  }

  $('yokotenForm').addEventListener('submit', event => { event.preventDefault(); offset = 0; refresh(); });
  query.addEventListener('input', () => {
    clearTimeout(timer);
    ++generation;
    timer = setTimeout(() => { offset = 0; refresh(); }, 250);
  });
  $('yokotenCats').addEventListener('change', () => { offset = 0; refresh(); });
  $('refreshYokoten').addEventListener('click', () => { offset = 0; refresh(); });
  $('yokotenPrev').addEventListener('click', () => { offset = Math.max(0, offset - pageSize); refresh(); });
  $('yokotenNext').addEventListener('click', () => { offset += pageSize; refresh(); });
  return { refresh, leave };
}
