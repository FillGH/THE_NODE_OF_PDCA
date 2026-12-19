import { statuses } from './model.js';

const $ = id => document.getElementById(id);
const labels = ['Total', 'Open', 'Completed', 'Canceled', 'Overdue'];
const pageSize = 50;

export function metricMarkup(summary, card = false) {
  const counts = labels.map(label => summary?.[label.toLowerCase()]);
  const [total, open, done, canceled, late] = counts;
  if (counts.some(n => !Number.isSafeInteger(n) || n < 0) ||
      total !== open + done + canceled || late > open) throw new Error('ข้อมูลยอด Action ไม่ครบ');
  const tiles = counts.map((count, index) =>
    `<span><b>${count}</b>${labels[index]}</span>`).join('');
  let completion = '';
  if (card) {
    const value = summary.completion;
    if (total === canceled ? value !== null : !Number.isFinite(value) || value < 0 || value > 100) {
      throw new Error('ข้อมูล Action Completion ไม่ถูกต้อง');
    }
    completion = `<span class="completion">Action Completion <b>${value === null ? 'N/A' : value.toFixed(1) + '%'}</b></span>`;
  }
  return `<span class="metric-strip">${tiles}</span>` + completion;
}

export function sortCards(records, sort) {
  if (!sort) return records;
  const cards = records.filter(record => !record.nodeId);
  cards.sort((a, b) => {
    const order = sort === 'name' ? a.title.localeCompare(b.title, 'th') :
      b.actionSummary[sort] - a.actionSummary[sort];
    return order || a.id.localeCompare(b.id);
  });
  // Keep the positions and relative order of the distinct node search hits.
  let index = 0;
  return records.map(record => record.nodeId ? record : cards[index++]);
}

export function installActionCenter(request, openSource) {
  const workspace = $('centerWorkspace'), category = $('centerCategory'), pic = $('centerPic');
  const late = $('centerLate'), sort = $('centerSort'), message = $('centerMessage');
  const rows = $('centerRows'), metrics = $('centerMetrics'), results = $('centerResults');
  let generation = 0, offset = 0;
  const checks = statuses.map(status => {
    const label = document.createElement('label');
    label.className = 'status-choice';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = status;
    label.append(box, status);
    $('centerStatuses').append(label);
    return box;
  });

  function clearResults() {
    rows.replaceChildren();
    metrics.replaceChildren();
    results.hidden = true;
    $('centerRange').textContent = $('centerTime').textContent = message.textContent = '';
  }

  function reset() {
    for (const select of [workspace, category, pic]) select.value = '';
    late.checked = false;
    for (const box of checks) box.checked = false;
    sort.value = 'asc';
    offset = 0;
  }

  function leave(endSession = false) {
    generation++;
    clearResults();
    if (endSession) {
      reset();
      for (const select of [workspace, category, pic]) select.options.length = 1;
    }
  }

  function options(select, choices) {
    const previous = select.value;
    const fragment = document.createDocumentFragment();
    for (const choice of choices) fragment.append(choice);
    select.replaceChildren(select.options[0], fragment);
    select.value = choices.some(option => option.value === previous) ? previous : '';
    return previous !== select.value;
  }

  function renderRow(row, seq) {
    const tr = document.createElement('tr');
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = row.title || 'Node ไม่มีชื่อ';
    button.dataset.actionId = row.nodeId;
    button.dataset.workspaceId = row.pdcaId;
    button.addEventListener('click', () => {
      if (seq === generation) openSource(row, () => seq === generation);
    });
    const action = tr.insertCell();
    action.append(button);
    const source = tr.insertCell();
    source.textContent = row.pdcaTitle;
    for (const [cell, id] of [[action, row.nodeId], [source, row.pdcaId]]) {
      const hint = document.createElement('small');
      hint.textContent = id.slice(0, 8);
      hint.title = id;
      cell.append(hint);
    }
    tr.insertCell().textContent = row.pic.trim() ? row.pic : 'ยังไม่ระบุ';
    const due = tr.insertCell();
    due.textContent = row.due || 'ไม่มีกำหนด';
    if (row.overdue) {
      due.className = 'late-date';
      due.append(' · Overdue');
    }
    const badge = document.createElement('span');
    badge.className = 'action-status-pill action-tone-' + statuses.indexOf(row.status);
    badge.textContent = row.status;
    tr.insertCell().append(badge);
    return tr;
  }

  async function refresh() {
    if (!$('actionCenter').classList.contains('open')) return;
    const seq = ++generation;
    clearResults();
    message.textContent = 'กำลังอ่าน Action…';
    const params = new URLSearchParams({ sort: sort.value, limit: pageSize, offset });
    if (workspace.value) params.set('workspaceId', workspace.value);
    if (category.value) params.set('categoryId', category.value);
    if (pic.value) params.set('pic', pic.value.slice(1));
    if (late.checked) params.set('overdue', '1');
    for (const box of checks) if (box.checked) params.append('status', box.value);
    try {
      const data = await request('/api/action-center?' + params);
      if (seq !== generation) return;
      const { page, options: choices, totals } = data;
      const changed = [
        options(workspace, choices.workspaces.map(w => new Option(w.title + ' · ' + w.id.slice(0, 8), w.id))),
        options(category, choices.categories.map(c => new Option(c.name, c.id))),
        // Prefix all PICs so the empty PIC remains distinct from "any".
        options(pic, choices.pics.map(name => new Option(name || 'ยังไม่ระบุ', ':' + name))),
      ];
      if (changed.includes(true) || (offset && offset >= page.totalMatches)) {
        offset = 0;
        message.textContent = 'ตัวกรองหรือหน้าที่เลือกไม่มีแล้ว · ปรับตัวเลือกแล้ว กรุณารีเฟรช';
        return;
      }
      if (page.totalMatches !== totals.total || page.offset !== offset ||
          data.rows.length !== Math.min(pageSize, page.totalMatches - offset)) {
        throw new Error('ข้อมูลผลลัพธ์ไม่ครบ');
      }
      const stamp = new Intl.DateTimeFormat('th-TH', {
        timeZone: 'Asia/Bangkok', dateStyle: 'medium', timeStyle: 'medium',
      }).format(new Date(data.asOf));
      rows.replaceChildren(...data.rows.map(row => renderRow(row, seq)));
      metrics.innerHTML = metricMarkup(totals);
      $('centerTime').textContent = 'ข้อมูล ณ ' + stamp + ' · กรุงเทพฯ';
      message.textContent = data.rows.length ? '' : 'ไม่พบ Action ตามตัวกรอง';
      results.hidden = !data.rows.length;
      $('centerRange').textContent = `${offset + 1}–${offset + data.rows.length} จาก ${page.totalMatches} · อ่านข้อมูลใหม่ทุกหน้า`;
      $('centerPrev').disabled = !offset;
      $('centerNext').disabled = offset + pageSize >= page.totalMatches;
    } catch (error) {
      if (seq !== generation) return;
      clearResults();
      message.textContent = 'อ่าน Action ไม่สำเร็จ · ' + error.message + ' · กรุณารีเฟรช';
    }
  }

  $('centerFilters').addEventListener('change', () => { offset = 0; refresh(); });
  $('resetCenter').addEventListener('click', () => { reset(); refresh(); });
  $('refreshCenter').addEventListener('click', () => { offset = 0; refresh(); });
  $('centerPrev').addEventListener('click', () => { offset = Math.max(0, offset - pageSize); refresh(); });
  $('centerNext').addEventListener('click', () => { offset += pageSize; refresh(); });
  return { refresh, leave };
}
