import { categoryNames, statuses } from './model.js';

const bangkok = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function bangkokDate(time = Date.now()) {
  const parts = Object.fromEntries(bangkok.formatToParts(time).map(part => [part.type, part.value]));
  return parts.year + '-' + parts.month + '-' + parts.day;
}

const nodeIdPattern = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateWorkspace(workspace) {
  if (!workspace || !Array.isArray(workspace.nodes)) throw new Error('Invalid workspace nodes');
  const ids = new Set();
  for (const node of workspace.nodes) {
    if (!node || typeof node.id !== 'string' || !nodeIdPattern.test(node.id)) throw new Error('Invalid node id');
    if (ids.has(node.id)) throw new Error('Duplicate node id');
    ids.add(node.id);
    if (!Number.isInteger(node.cat) || !categoryNames[node.cat]) throw new Error('Invalid node category: ' + node.id);
    if (node.cat === 3 && typeof node.title !== 'string') throw new Error('Invalid action title: ' + node.id);
    if (node.cat === 3 && typeof node.sideNote !== 'string') throw new Error('Invalid action content: ' + node.id);
    if (node.cat === 3 && typeof node.pic !== 'string') throw new Error('Invalid action pic: ' + node.id);
    if (node.cat === 3 && !statuses.includes(node.status)) throw new Error('Invalid action status: ' + node.id);
    if (node.cat === 3 && node.due !== '' && !validDate(node.due)) throw new Error('Invalid action due: ' + node.id);
  }
}

export function actionRows(workspace, today = bangkokDate()) {
  if (!validDate(today)) throw new Error('Invalid Bangkok date: ' + today);
  validateWorkspace(workspace);
  return workspace.nodes.filter(node => node.cat === 3).map(node => ({
    ...node,
    overdue: !!node.due && node.due < today && node.status !== 'Completed' && node.status !== 'Canceled',
  }));
}

export function actionSummary(workspace, today = bangkokDate()) {
  return summarizeRows(actionRows(workspace, today));
}

// Calculate over all validated matches, before paging or display-only filtering.
export function summarizeRows(rows) {
  const byStatus = Object.fromEntries(statuses.map(status => [status, 0]));
  let overdue = 0;
  for (const row of rows) {
    byStatus[row.status]++;
    if (row.overdue) overdue++;
  }
  const total = rows.length;
  const completed = byStatus.Completed;
  const canceled = byStatus.Canceled;
  const eligible = total - canceled;
  return {
    total, open: eligible - completed, completed, canceled, overdue,
    completion: eligible ? Math.round(completed * 1000 / eligible) / 10 : null,
    byStatus,
  };
}
