import { createHash, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import {
  categoryNames, documentLink, edgeColors, statuses, widthsDefault,
} from '../web/model.js';
import { applyGraphOps, graphSnapshot, guardedRevision, scope } from '../web/changes.js';
import { actionRows, actionSummary as summarizeActions, bangkokDate, summarizeRows } from '../web/action-metrics.js';
import { advanceWorkspaceWitness, attachAudit, auditPath, stagedApplicationId, transaction as sqliteTransaction } from './audit.js';

export class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function requireValue(condition, message) {
  if (!condition) throw new RequestError(400, message);
}

const isId = value => typeof value === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value);
const isText = value => typeof value === 'string';
const inRange = (value, min, max) => Number.isFinite(value) && value >= min && value <= max;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const trashLifetime = 7 * 86_400_000;

function centerFilters(params) {
  const invalid = 'ตัวกรอง Action Center ไม่ถูกต้อง';
  const single = new Set(['workspaceId', 'categoryId', 'pic', 'sort', 'limit', 'offset', 'overdue']);
  for (const key of params.keys()) {
    requireValue(key === 'status' || single.delete(key), invalid);
  }
  const workspaceId = params.get('workspaceId'), categoryId = params.get('categoryId');
  const selected = params.getAll('status');
  const sort = params.get('sort') ?? 'asc';
  const overdue = params.get('overdue') ?? '0';
  requireValue(workspaceId === null || isId(workspaceId), invalid);
  requireValue(categoryId === null || categoryId === 'none' || isId(categoryId), invalid);
  requireValue(selected.every(value => statuses.includes(value)), invalid);
  requireValue(['asc', 'desc'].includes(sort) && ['0', '1'].includes(overdue), invalid);
  function integer(key, fallback, min, max) {
    const value = params.get(key);
    if (value === null) return fallback;
    requireValue(/^\d+$/.test(value) && inRange(Number(value), min, max), invalid);
    return Number(value);
  }
  return {
    workspaceId, categoryId, selected, sort, overdue: overdue === '1',
    // Absence means any PIC; an explicit empty value selects unassigned rows.
    pic: params.get('pic')?.trim(),
    limit: integer('limit', 50, 1, 200), offset: integer('offset', 0, 0, Number.MAX_SAFE_INTEGER),
  };
}

function yokotenFilters(params) {
  const invalid = 'ตัวกรอง Yokoten ไม่ถูกต้อง';
  const allowed = new Set(['q', 'cat', 'limit', 'offset']);
  for (const key of params.keys()) requireValue(allowed.delete(key), invalid);
  const raw = params.get('q') ?? '';
  requireValue(raw.length <= 200, invalid);
  const query = raw.trim().normalize('NFC').toLowerCase();
  const cat = params.get('cat');
  requireValue(cat === null || cat === 'all' || (/^\d$/.test(cat) && Number(cat) < categoryNames.length), invalid);
  // A category (or an explicit "all") bounds an empty keyword to a paged browse.
  requireValue(query || cat !== null, 'กรุณาพิมพ์คำค้นหรือเลือกประเภท Node');
  function integer(key, fallback, min, max) {
    const value = params.get(key);
    if (value === null) return fallback;
    requireValue(/^\d+$/.test(value) && inRange(Number(value), min, max), invalid);
    return Number(value);
  }
  return {
    query, cat: cat === null || cat === 'all' ? null : Number(cat),
    limit: integer('limit', 50, 1, 200), offset: integer('offset', 0, 0, Number.MAX_SAFE_INTEGER),
  };
}

// Plain-text window of at most 160 code points, centred on the first content match.
function excerpt(content, query) {
  const text = content.normalize('NFC').replace(/\s+/g, ' ').trim();
  const points = Array.from(text);
  if (points.length <= 160) return text;
  let start = 0;
  const lower = text.toLowerCase();
  // Only map the match position when lowercasing preserved the length.
  if (query && lower.length === text.length) {
    const at = lower.indexOf(query);
    if (at >= 0) {
      const matchStart = Array.from(text.slice(0, at)).length;
      const matchLength = Array.from(query).length;
      start = Math.max(0, Math.min(points.length - 160, matchStart - Math.floor((160 - matchLength) / 2)));
    }
  }
  const end = start + 160;
  return (start ? '…' : '') + points.slice(start, end).join('') + (end < points.length ? '…' : '');
}

const yokotenRank = cat => cat === 5 ? 0 : cat === 4 ? 1 : 2;

function requiredText(value, label) {
  requireValue(isText(value) && value.trim(), label);
  return value.trim();
}

function isDate(value) {
  if (value === '') return true;
  if (!isText(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function normalizeNode(node) {
  requireValue(node && isId(node.id), 'รหัส Node ไม่ถูกต้อง');
  const { id, cat, title, sideNote, pic, due, status, snapY, freeX, freeY, freeW, freeH, images, documents, sizeLocked } = node;
  requireValue(Number.isInteger(cat) && categoryNames[cat], 'ประเภท Node ไม่ถูกต้อง');
  requireValue([title, sideNote, pic].every(isText) && isDate(due) && statuses.includes(status), 'ข้อมูล Node ไม่ถูกต้อง');
  requireValue([freeX, freeY].every(value => value === null || inRange(value, 0, Number.MAX_SAFE_INTEGER)) &&
    inRange(snapY, 0, Number.MAX_SAFE_INTEGER) && inRange(freeW, 1, Number.MAX_SAFE_INTEGER) &&
    inRange(freeH, 1, Number.MAX_SAFE_INTEGER), 'ตำแหน่ง Node ไม่ถูกต้อง');
  requireValue(Array.isArray(images) && images.every(isId) && new Set(images).size === images.length,
    'รายการรูปไม่ถูกต้อง');
  requireValue(Array.isArray(documents) && documents.every(value => isText(value) && documentLink(value)),
    'ลิงก์เอกสารไม่ถูกต้อง');
  requireValue(sizeLocked === undefined || typeof sizeLocked === 'boolean', 'สถานะล็อกขนาดไม่ถูกต้อง');
  return { id, cat, title, sideNote, pic, due, status, snapY, freeX, freeY, freeW, freeH,
    ...(sizeLocked && { sizeLocked }), images, documents };
}

export function normalizeWorkspace(input) {
  requireValue(input && Array.isArray(input.nodes) && Array.isArray(input.edges), 'ผังไม่ถูกต้อง');
  const title = requiredText(input.title, 'กรุณากรอกชื่อ PDCA');
  const nodes = input.nodes.map(normalizeNode);
  const nodeIds = new Set(nodes.map(node => node.id));
  requireValue(nodeIds.size === nodes.length, 'รหัส Node ซ้ำ');
  const edgeIds = new Set();
  const pairs = new Set();
  const edges = input.edges.map(edge => {
    requireValue(edge && isId(edge.id) && !edgeIds.has(edge.id), 'รหัสเส้นไม่ถูกต้องหรือซ้ำ');
    const { id, from, to, label, color } = edge;
    requireValue(nodeIds.has(from) && nodeIds.has(to), 'ปลายทั้งสองต้องอยู่ใน PDCA เดียวกัน');
    requireValue(from !== to, 'เชื่อม Node เข้าหาตัวเองไม่ได้');
    const pair = from + '/' + to;
    requireValue(!pairs.has(pair), 'มีเส้นทิศทางนี้แล้ว');
    requireValue(isText(label) && label.length <= 48 && edgeColors.some(([name]) => name === color), 'ข้อมูลเส้นไม่ถูกต้อง');
    edgeIds.add(id);
    pairs.add(pair);
    return { id, from, to, label, color };
  });
  const { mode, widths, collapsed } = input;
  requireValue(['snap', 'free'].includes(mode) && Array.isArray(widths) && widths.length === categoryNames.length &&
    widths.every(width => inRange(width, 119, 10000)) &&
    Array.isArray(collapsed) && collapsed.length === categoryNames.length &&
    collapsed.every(value => typeof value === 'boolean'), 'ข้อมูล Layout ไม่ถูกต้อง');
  return { title, nodes, edges, mode, widths, collapsed };
}

function assignActionNumbers(graph, previous) {
  const numbers = new Map(previous.nodes.map(node => [node.id, node.actionNumber]));
  graph.lastActionNumber = previous.lastActionNumber ?? 0;
  for (const node of graph.nodes) {
    const number = numbers.get(node.id);
    if (number !== undefined) node.actionNumber = number;
    else if (node.cat === 3) node.actionNumber = ++graph.lastActionNumber;
  }
}

function readGraph(json) {
  const graph = JSON.parse(json);
  // Legacy Workspaces have insertion order but no saved Action references yet.
  if (graph.lastActionNumber === undefined) assignActionNumbers(graph, graph);
  return graph;
}

function graphChanges(previous, next, record) {
  const beforeNodes = new Map(previous.nodes.map(node => [node.id, node]));
  for (const node of next.nodes) {
    const before = beforeNodes.get(node.id);
    const currentText = { title: node.title, content: node.sideNote };
    const previousText = before ? { title: before.title, content: before.sideNote } : null;
    if (!same(previousText, currentText)) record('node-text', node.id, previousText, currentText);
    if (before && before.cat !== node.cat) {
      record('node-category', node.id, categoryNames[before.cat], categoryNames[node.cat]);
    }
    // A draft can change an Action field and then reclassify before the batch saves.
    if (node.cat !== 3 && before?.cat !== 3) continue;
    for (const [field, kind, defaultValue] of [
      ['status', 'action-status', 'Not Started'], ['due', 'action-due-date', ''],
    ]) {
      const oldValue = before?.[field] ?? defaultValue;
      if (oldValue !== node[field]) record(kind, node.id, oldValue, node[field]);
    }
  }
  const edgeShape = ({ from, to }) => ({ from, to });
  const beforeEdges = new Map(previous.edges.map(edge => [edge.id, edge]));
  const afterIds = new Set(next.edges.map(edge => edge.id));
  for (const edge of next.edges) {
    const before = beforeEdges.get(edge.id);
    if (before) requireValue(same(edgeShape(before), edgeShape(edge)), 'แก้ปลายเส้นเดิมไม่ได้');
    else record('edge-created', edge.id, null, { ...edgeShape(edge), label: edge.label, color: edge.color });
  }
  for (const edge of previous.edges) {
    if (!afterIds.has(edge.id)) record('edge-deleted', edge.id, { ...edgeShape(edge), label: edge.label, color: edge.color }, null);
  }
}

export function imageType(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'image/png';
  if (bytes.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'))) return 'image/jpeg';
  if (['GIF87a', 'GIF89a'].includes(bytes.toString('ascii', 0, 6))) return 'image/gif';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

function removePurged(db, id, subject, saved, graph) {
  const removeNode = nodeId => {
    db.prepare('DELETE FROM images WHERE node_id = ?').run(nodeId);
    db.prepare('DELETE FROM node_ids WHERE id = ?').run(nodeId);
    db.prepare('DELETE FROM trash WHERE pdca_id = ? AND subject_id = ?').run(id, nodeId);
  };
  if (subject === id) {
    for (const node of graph.nodes) removeNode(node.id);
    for (const table of ['history', 'scope_versions', 'save_receipts', 'trash']) {
      db.prepare('DELETE FROM ' + table + ' WHERE pdca_id = ?').run(id);
    }
    db.prepare('DELETE FROM workspaces WHERE id = ?').run(id);
    return;
  }
  removeNode(subject);
  const edgeIds = new Set(graph.edges.filter(edge => edge.from === subject || edge.to === subject).map(edge => edge.id));
  for (const entry of db.prepare('SELECT * FROM history WHERE pdca_id = ?').all(id)) {
    const edge = entry.kind.startsWith('edge-') && (JSON.parse(entry.after_json) || JSON.parse(entry.before_json));
    if (entry.subject_id === subject || edge.from === subject || edge.to === subject) {
      if (edge) edgeIds.add(entry.subject_id);
      db.prepare('DELETE FROM history WHERE seq = ?').run(entry.seq);
    }
  }
  const deleteScope = db.prepare('DELETE FROM scope_versions WHERE pdca_id = ? AND scope = ?');
  for (const prefix of ['content:', 'position:']) deleteScope.run(id, prefix + subject);
  for (const edgeId of edgeIds) deleteScope.run(id, 'edge:' + edgeId);
  graph.nodes = graph.nodes.filter(node => node.id !== subject);
  graph.edges = graph.edges.filter(edge => !edgeIds.has(edge.id));
  db.prepare('UPDATE workspaces SET graph = ?, revision = ?, last_save_id = NULL WHERE id = ?')
    .run(JSON.stringify(graph), saved.revision + 1, id);
}

const versionWriter = db => db.prepare(`INSERT INTO scope_versions VALUES (?, ?, ?)
  ON CONFLICT(pdca_id, scope) DO UPDATE SET revision = excluded.revision`);

function fenceVisibility(setVersion, graph, id, subject, revision) {
  if (subject === id) {
    setVersion.run(id, 'lifecycle', revision);
    return;
  }
  for (const prefix of ['content:', 'position:']) setVersion.run(id, prefix + subject, revision);
  for (const edge of graph.edges) {
    if (edge.from === subject || edge.to === subject) setVersion.run(id, 'edge:' + edge.id, revision);
  }
}

export function reconcileWorkspace(db, { events, tip }) {
  const workspace = db.prepare('SELECT graph, revision FROM workspaces WHERE id = ?');
  const trash = db.prepare('SELECT deleted, expires FROM trash WHERE pdca_id = ? AND subject_id = ?');
  const setVersion = versionWriter(db);
  const counts = { delete: 0, restore: 0, purge: 0, absent: 0 };
  return sqliteTransaction(db, () => {
    for (const { pdca_id: id, subject_id: subject, event, at, expires, kind } of events) {
      if (kind !== (subject === id ? 'PDCA' : 'Node') || !['delete', 'restore', 'purge'].includes(event)) {
        throw new Error('Invalid Audit event');
      }
      const saved = workspace.get(id);
      const graph = saved && readGraph(saved.graph);
      if (!graph || (id !== subject && !graph.nodes.some(node => node.id === subject))) {
        counts.absent++;
        continue;
      }
      const item = trash.get(id, subject);
      if (event === 'purge') {
        if (!item || item.expires !== expires || expires > at) throw new Error('Purge does not match Trash');
        removePurged(db, id, subject, saved, graph);
      } else {
        if (event === 'delete') {
          if (item || expires !== at + trashLifetime) throw new Error('Delete does not match Trash');
          db.prepare('INSERT INTO trash VALUES (?, ?, ?, ?)').run(id, subject, at, expires);
        } else {
          if (!item || item.expires !== expires || expires <= at) throw new Error('Restore does not match Trash');
          db.prepare('DELETE FROM trash WHERE pdca_id = ? AND subject_id = ?').run(id, subject);
        }
        db.prepare('UPDATE workspaces SET revision = revision + 1, last_save_id = NULL WHERE id = ?').run(id);
        fenceVisibility(setVersion, graph, id, subject, saved.revision + 1);
      }
      counts[event]++;
    }
    db.prepare('UPDATE recovery_cut SET seq = ?, head = ? WHERE singleton = 1').run(tip.seq, tip.head);
    return counts;
  });
}

export function openStore(file, { now = Date.now, auditFile = auditPath(file) } = {}) {
  const db = new DatabaseSync(file);
  if (db.prepare('PRAGMA application_id').get().application_id === stagedApplicationId) {
    db.close();
    throw new Error('An isolated snapshot or restore cannot be started as a live Workspace');
  }
  db.exec(`
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS workspaces (
      id TEXT PRIMARY KEY, graph TEXT NOT NULL, revision INTEGER NOT NULL, last_save_id TEXT
    ) STRICT;
    CREATE TABLE IF NOT EXISTS workspace_categories (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, name_key TEXT NOT NULL UNIQUE
    ) STRICT;
    CREATE TABLE IF NOT EXISTS workspace_category_assignments (
      pdca_id TEXT PRIMARY KEY REFERENCES workspaces(id) ON DELETE CASCADE,
      category_id TEXT NOT NULL REFERENCES workspace_categories(id) ON DELETE CASCADE
    ) STRICT;
    CREATE TABLE IF NOT EXISTS node_ids (
      id TEXT PRIMARY KEY, pdca_id TEXT NOT NULL REFERENCES workspaces(id)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS images (
      id TEXT PRIMARY KEY, node_id TEXT NOT NULL REFERENCES node_ids(id), name TEXT NOT NULL,
      mime TEXT NOT NULL, bytes BLOB NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS scope_versions (
      pdca_id TEXT NOT NULL REFERENCES workspaces(id), scope TEXT NOT NULL,
      revision INTEGER NOT NULL, PRIMARY KEY (pdca_id, scope)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS save_receipts (
      pdca_id TEXT NOT NULL REFERENCES workspaces(id), session_id TEXT NOT NULL, save_id TEXT NOT NULL,
      digest TEXT NOT NULL, revision INTEGER NOT NULL, PRIMARY KEY (pdca_id, session_id, save_id)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS history (
      seq INTEGER PRIMARY KEY, pdca_id TEXT NOT NULL REFERENCES workspaces(id), revision INTEGER NOT NULL,
      kind TEXT NOT NULL, subject_id TEXT NOT NULL, before_json TEXT NOT NULL, after_json TEXT NOT NULL,
      display_name TEXT NOT NULL, saved_at TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS trash (
      pdca_id TEXT NOT NULL, subject_id TEXT NOT NULL, deleted INTEGER NOT NULL,
      expires INTEGER NOT NULL, PRIMARY KEY (pdca_id, subject_id)
    ) STRICT;
  `);
  let addAudit;
  try {
    addAudit = attachAudit(db, auditFile);
  } catch (error) {
    db.close();
    throw error;
  }
  const workspaceById = db.prepare('SELECT graph, revision, last_save_id FROM workspaces WHERE id = ?');
  const addWorkspace = db.prepare('INSERT INTO workspaces VALUES (?, ?, 0, NULL)');
  const putWorkspace = db.prepare('UPDATE workspaces SET graph = ?, revision = ?, last_save_id = ? WHERE id = ?');
  const addNodeId = db.prepare('INSERT OR IGNORE INTO node_ids VALUES (?, ?)');
  const imageMeta = db.prepare('SELECT node_id, name, mime FROM images WHERE id = ?');
  const addImage = db.prepare('INSERT INTO images VALUES (?, ?, ?, ?, ?)');
  const removeImage = db.prepare('DELETE FROM images WHERE id = ?');
  const readImage = db.prepare('SELECT node_id, mime, bytes FROM images WHERE id = ?');
  const addHistory = db.prepare(`INSERT INTO history
    (pdca_id, revision, kind, subject_id, before_json, after_json, display_name, saved_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);

  const getVersion = db.prepare('SELECT revision FROM scope_versions WHERE pdca_id = ? AND scope = ?');
  const setVersion = versionWriter(db);
  const getReceipt = db.prepare('SELECT digest, revision FROM save_receipts WHERE pdca_id = ? AND session_id = ? AND save_id = ?');
  const addReceipt = db.prepare('INSERT INTO save_receipts VALUES (?, ?, ?, ?, ?)');

  const transaction = write => sqliteTransaction(db, () => {
    const result = write();
    advanceWorkspaceWitness(db);
    return result;
  });

  const listActiveWorkspaces = db.prepare(
    'SELECT w.id, w.graph, a.category_id AS categoryId FROM workspaces w ' +
    'LEFT JOIN workspace_category_assignments a ON a.pdca_id = w.id ORDER BY w.rowid DESC'
  );
  const trashFor = db.prepare('SELECT subject_id, deleted, expires FROM trash WHERE pdca_id = ?');
  const getTrash = db.prepare('SELECT expires FROM trash WHERE pdca_id = ? AND subject_id = ?');
  const listHistory = db.prepare('SELECT * FROM history WHERE pdca_id = ? ORDER BY seq DESC');
  const setTrash = db.prepare('INSERT INTO trash VALUES (?, ?, ?, ?)');
  const removeTrash = db.prepare('DELETE FROM trash WHERE pdca_id = ? AND subject_id = ?');
  const missing = message => Object.assign(new RequestError(409, message), { code: 'TRASHED' });

  function audit(operation, id, subject, event, time, expires, actor, retainUntil = null) {
    addAudit(operation, id, subject, id === subject ? 'PDCA' : 'Node', event, time, expires,
      actor?.displayName ?? 'System Operation', actor?.id ?? null, retainUntil);
  }

  function row(id, includeTrash = false) {
    const found = workspaceById.get(id);
    if (!found) throw new RequestError(404, 'ไม่พบ PDCA');
    if (!includeTrash && getTrash.get(id, id)) throw missing('PDCA นี้อยู่ใน Trash');
    return found;
  }

  function visibleGraph(id, graph) {
    const hidden = new Set(trashFor.all(id).map(item => item.subject_id));
    return { ...graph, nodes: graph.nodes.filter(node => !hidden.has(node.id)),
      edges: graph.edges.filter(edge => !hidden.has(edge.from) && !hidden.has(edge.to)) };
  }

  function* activeWorkspaces() {
    for (const { id, graph, categoryId } of listActiveWorkspaces.all()) {
      if (getTrash.get(id, id)) continue;
      yield { ...visibleGraph(id, readGraph(graph)), id, categoryId };
    }
  }

  function load(id) {
    const saved = row(id);
    const graph = visibleGraph(id, readGraph(saved.graph));
    for (const node of graph.nodes) {
      node.images = node.images.map(id => ({ id, name: imageMeta.get(id).name }));
    }
    return { id, revision: saved.revision, ...graph };
  }

  function decodeHistory(entry) {
    const {seq, revision, kind, subject_id: subject, before_json, after_json,
      display_name: displayName, saved_at: at} = entry;
    return { seq, revision, kind, subject, before: JSON.parse(before_json), after: JSON.parse(after_json), displayName, at };
  }

  function history(id) {
    const graph = load(id);
    const visible = new Set(graph.nodes.map(node => node.id));
    return listHistory.all(id).map(decodeHistory).filter(entry => {
      const edge = entry.kind.startsWith('edge-') && (entry.after || entry.before);
      return edge ? visible.has(edge.from) && visible.has(edge.to) : visible.has(entry.subject);
    });
  }

  // Count only retained links. A link remains hidden until both Nodes are active.
  function restoreEdges(id, subject, graph) {
    if (id === subject) return undefined;
    const hidden = new Set(trashFor.all(id).map(item => item.subject_id));
    let total = 0, available = 0;
    for (const edge of graph.edges) {
      if (edge.from !== subject && edge.to !== subject) continue;
      total++;
      if (!hidden.has(edge.from === subject ? edge.to : edge.from)) available++;
    }
    return { total, available };
  }

  function setVisibility(id, subject, expected, restore, actor) {
    return transaction(() => {
      const saved = row(id, true);
      const graph = JSON.parse(saved.graph);
      if (subject !== id && (getTrash.get(id, id) || !graph.nodes.some(node => node.id === subject))) {
        throw new RequestError(404, 'ไม่พบ Node ใน PDCA ที่เปิดใช้งาน');
      }
      const item = getTrash.get(id, subject);
      const time = now();
      if (restore && item?.expires <= time) throw missing('รายการนี้หมดเวลากู้แล้ว');
      if (!!item === !restore) return { revision: saved.revision, changed: false };
      if (expected !== saved.revision) throw new RequestError(409, 'ผังเปลี่ยนแล้ว กรุณาตรวจรายการอีกครั้ง');
      const revision = saved.revision + 1;
      if (restore) removeTrash.run(id, subject);
      else setTrash.run(id, subject, time, time + trashLifetime);
      audit(randomUUID(), id, subject, restore ? 'restore' : 'delete', time, item?.expires ?? time + trashLifetime, actor);
      putWorkspace.run(saved.graph, revision, null, id);
      fenceVisibility(setVersion, graph, id, subject, revision);
      return { revision, changed: true, ...(restore && subject !== id && { edges: restoreEdges(id, subject, graph) }) };
    });
  }

  function trash() {
    return db.prepare('SELECT * FROM trash ORDER BY expires').all().flatMap(item => {
      const {pdca_id: id, subject_id: subject, deleted, expires} = item;
      if (subject !== id && getTrash.get(id, id)) return [];
      const saved = row(id, true), graph = JSON.parse(saved.graph);
      const title = subject === id ? graph.title : graph.nodes.find(node => node.id === subject)?.title;
      return [{ id, subject, title, pdcaTitle: graph.title, deleted, expires, revision: saved.revision,
        ...(subject !== id && { edges: restoreEdges(id, subject, graph) }) }];
    });
  }

  function purge() {
    const time = now();
    const findDue = db.prepare('SELECT * FROM trash WHERE expires <= ? ORDER BY pdca_id != subject_id');
    if (!findDue.get(time) && !db.prepare('SELECT 1 FROM audit.events WHERE retain_until <= ? LIMIT 1').get(time)) return;
    transaction(() => {
      db.prepare('DELETE FROM audit.events WHERE retain_until <= ?').run(time);
      for (const {pdca_id: id, subject_id: subject, expires} of findDue.all(time)) {
        if (!getTrash.get(id, subject)) continue;
        const saved = row(id, true), graph = readGraph(saved.graph);
        const operation = randomUUID();
        const day = new Date(time + 7 * 3_600_000).toISOString().slice(0, 10);
        const [year, month, date] = day.split('-').map(Number);
        const nextYear = year + 1;
        const lastDay = new Date(Date.UTC(nextYear, month, 0)).getUTCDate();
        const retainUntil = Date.UTC(nextYear, month - 1, Math.min(date, lastDay)) - 7 * 3_600_000;
        function recordPurge(target, deadline) {
          db.prepare('UPDATE audit.events SET retain_until = ? WHERE pdca_id = ? AND subject_id = ?')
            .run(retainUntil, id, target);
          audit(operation, id, target, 'purge', time, deadline, null, retainUntil);
        }
        recordPurge(subject, expires);
        if (subject === id) {
          for (const node of graph.nodes) recordPurge(node.id, getTrash.get(id, node.id)?.expires ?? expires);
        }
        removePurged(db, id, subject, saved, graph);
      }
    });
  }

  function restoreOperation(id, seq, revision) {
    const graph = load(id);
    if (graph.revision !== revision) throw new RequestError(409, 'ผังเปลี่ยนแล้ว กรุณาเปิดประวัติใหม่');
    const entry = history(id).find(item => item.seq === seq);
    if (!entry) throw new RequestError(404, 'ไม่พบรายการประวัติ');
    const { kind, subject, before, after } = entry;
    const node = graphSnapshot(graph).nodes.find(node => node.id === subject);
    if (kind === 'node-text') return { kind: 'content', id: subject, base: revision,
      value: { ...node, title: after.title, sideNote: after.content } };
    if (kind === 'node-category') return { kind: 'content', id: subject, base: revision,
      value: { ...node, cat: categoryNames.indexOf(before) } };
    if (kind === 'edge-deleted') return { kind: 'edge-add', id: subject, base: revision,
      value: { id: subject, label: '', color: 'slate', ...before } };
    throw new RequestError(400, 'รายการประวัตินี้กู้ไม่ได้');
  }

  function persist(id, saved, previous, graph, files, displayName, saveId, restoredEdge) {
    requireValue(Array.isArray(files) && files.every(item => item && isId(item.id)), 'รายการอัปโหลดไม่ถูกต้อง');
    const uploads = new Map(files.map(item => [item.id, item]));
    const previousIds = new Set(previous.nodes.map(node => node.id));
    const nextIds = new Set(graph.nodes.map(node => node.id));
    requireValue([...previousIds].every(id => nextIds.has(id)), 'การลบ Node อยู่ในช่วงถัดไป');
    const retainedImages = new Set();
    for (const node of graph.nodes) {
      if (!previousIds.has(node.id)) {
        requireValue(!db.prepare("SELECT 1 FROM audit.events WHERE subject_id = ? AND event = 'purge' LIMIT 1").get(node.id),
          'รหัส Node นี้เคยถูกลบถาวร');
        requireValue(addNodeId.run(node.id, id).changes === 1, 'Node นี้อยู่ใน PDCA อื่น');
      }
      for (const imageId of node.images) {
        const existing = imageMeta.get(imageId);
        if (existing) {
          requireValue(existing.node_id === node.id, 'รูปนี้อยู่ใน Node อื่น');
        } else {
          const upload = uploads.get(imageId);
          requireValue(upload && isText(upload.name) && isText(upload.data), 'ไม่พบข้อมูลรูป');
          const bytes = Buffer.from(upload.data, 'base64');
          const mime = imageType(bytes);
          requireValue(mime && bytes.length <= 16 * 1024 * 1024, 'รองรับ PNG, JPEG, GIF และ WebP ขนาดไม่เกิน 16 MiB ต่อรูป');
          addImage.run(imageId, node.id, upload.name, mime, bytes);
        }
        retainedImages.add(imageId);
      }
    }
    for (const node of previous.nodes) {
      for (const imageId of node.images) {
        if (!retainedImages.has(imageId)) removeImage.run(imageId);
      }
    }
    assignActionNumbers(graph, previous);
    const revision = saved.revision + Number(!same(previous, graph));
    const savedAt = new Date(now()).toISOString();
    graphChanges(previous, graph, (kind, subject, before, after) => {
      const event = kind === 'edge-created' && subject === restoredEdge ? 'edge-restored' : kind;
      addHistory.run(id, revision, event, subject, JSON.stringify(before), JSON.stringify(after), displayName, savedAt);
    });
    putWorkspace.run(JSON.stringify(graph), revision, saveId, id);
    return revision;
  }

  // Used for constructing development fixtures. HTTP writes use scoped changes.
  function save(id, input) {
    requireValue(input && isId(input.saveId) && Number.isInteger(input.revision), 'ข้อมูลการบันทึกไม่ถูกต้อง');
    const displayName = requiredText(input.displayName, 'กรุณากรอก Display Name');
    const graph = normalizeWorkspace(input.graph);
    return transaction(() => {
      const saved = row(id);
      if (saved.last_save_id === input.saveId) return { revision: saved.revision };
      if (saved.revision !== input.revision) {
        throw new RequestError(409, 'ผังนี้มีฉบับบันทึกใหม่ กรุณาเปิดผังใหม่');
      }
      return { revision: persist(id, saved, readGraph(saved.graph), graph, input.uploads, displayName, input.saveId) };
    });
  }

  function apply(id, input, actor, authorize, restoredEdge) {
    requireValue(input && isId(input.saveId) && Array.isArray(input.ops), 'ข้อมูลการบันทึกไม่ถูกต้อง');
    const digest = createHash('sha256').update(JSON.stringify(input)).digest('hex');
    return transaction(() => {
      const saved = row(id);
      const receipt = getReceipt.get(id, actor.id, input.saveId);
      if (receipt) {
        requireValue(receipt.digest === digest, 'รหัสคำขอนี้ใช้กับข้อมูลชุดอื่นแล้ว');
        return { revision: receipt.revision };
      }
      const previous = readGraph(saved.graph);
      const visible = visibleGraph(id, previous);
      const activeNodes = new Set(visible.nodes.map(node => node.id));
      for (const op of input.ops) if (op?.kind === 'node-add') activeNodes.add(op.id);
      const seen = new Set();
      for (const op of input.ops) {
        requireValue(op && ['rename', 'layout', 'node-add', 'content', 'position', 'edge-add', 'edge', 'edge-remove'].includes(op.kind)
          && (['rename', 'layout'].includes(op.kind) ? op.id === null : isId(op.id))
          && Number.isInteger(op.base) && op.base >= 0 && op.base <= saved.revision
          && (op.kind === 'edge-remove' || op.value && typeof op.value === 'object'), 'รายการแก้ไขไม่ถูกต้อง');
        const rawEdge = op.kind.startsWith('edge') && previous.edges.find(edge => edge.id === op.id);
        if ((getVersion.get(id, 'lifecycle')?.revision ?? 0) > op.base ||
            (['content', 'position'].includes(op.kind) && getTrash.get(id, op.id)) ||
            (rawEdge && !visible.edges.some(edge => edge.id === op.id)) ||
            (op.kind === 'edge-add' && (!activeNodes.has(op.value.from) || !activeNodes.has(op.value.to)))) {
          throw missing('รายการแก้ไขเกี่ยวข้องกับข้อมูลที่อยู่ใน Trash หรือถูกย้ายแล้ว');
        }
        const key = scope(op);
        requireValue(!seen.has(key), 'รายการแก้ไขซ้ำในคำขอเดียวกัน');
        seen.add(key);
        if ((getVersion.get(id, key)?.revision ?? 0) > op.base) {
          throw new RequestError(409, 'รายการนี้มีการเปลี่ยนแปลงหลังฉบับที่คุณเปิด');
        }
      }
      authorize(input, saved.revision);
      if (guardedRevision(input.ops, saved.revision) !== null) {
        requireValue(Number.isInteger(input.guard), 'ต้องระบุฉบับผังก่อนจัดผัง');
      }
      if (input.guard != null && input.guard !== saved.revision) {
        throw new RequestError(409, 'ผังมีฉบับใหม่ กรุณาตรวจการแก้ไขอีกครั้ง');
      }
      let merged;
      try {
        merged = applyGraphOps(previous, input.ops);
      } catch (error) {
        throw new RequestError(409, error.message);
      }
      const graph = normalizeWorkspace(merged);
      const revision = persist(id, saved, previous, graph, input.uploads, actor.displayName, input.saveId, restoredEdge);
      if (revision !== saved.revision) {
        for (const op of input.ops) {
          setVersion.run(id, scope(op), revision);
          if (op.kind === 'node-add') {
            setVersion.run(id, 'content:' + op.id, revision);
            setVersion.run(id, 'position:' + op.id, revision);
          }
        }
      }
      addReceipt.run(id, actor.id, input.saveId, digest, revision);
      return { revision };
    });
  }

  function search(term, options = {}) {
    const query = term.trim().normalize('NFC').toLowerCase();
    const matches = value => value.normalize('NFC').toLowerCase().includes(query);
    const metrics = options?.metrics === true;
    const time = metrics ? now() : null;
    const today = metrics ? bangkokDate(time) : null;
    const asOf = metrics ? new Date(time).toISOString() : null;
    const results = [];
    for (const { id, title, nodes, edges, categoryId } of activeWorkspaces()) {
      const pdca = { id, title, nodeCount: nodes.length, edgeCount: edges.length, categoryId };
      if (!query || matches(title)) {
        if (!metrics) results.push(pdca);
        else {
          let actionSummary;
          try { actionSummary = summarizeActions({ nodes }, today); }
          catch { throw new RequestError(500, 'ข้อมูล Action ที่บันทึกไว้ไม่ถูกต้อง'); }
          results.push({ ...pdca, actionSummary, asOf });
        }
      }
      if (query) {
        for (const node of nodes) {
          if (matches(node.title) || matches(node.sideNote)) {
            results.push({ ...pdca, nodeId: node.id, nodeTitle: node.title, cat: node.cat });
          }
        }
      }
    }
    return results;
  }

  function actionCenter(params = new URLSearchParams()) {
    const filter = centerFilters(params);
    const time = now(), today = bangkokDate(time);
    const rows = [], workspaces = [], pics = new Set(), categoryIds = new Set();
    for (const { id, title, nodes, categoryId } of activeWorkspaces()) {
      let actions;
      try { actions = actionRows({ nodes }, today); }
      catch { throw new RequestError(500, 'ข้อมูล Action ที่บันทึกไว้ไม่ถูกต้อง'); }
      if (!actions.length) continue;
      workspaces.push({ id, title });
      categoryIds.add(categoryId);
      for (const action of actions) {
        const pic = action.pic.trim();
        pics.add(pic);
        if (filter.workspaceId && filter.workspaceId !== id) continue;
        if (filter.categoryId && filter.categoryId !== (categoryId ?? 'none')) continue;
        if (filter.pic !== undefined && filter.pic !== pic) continue;
        if (filter.selected.length && !filter.selected.includes(action.status)) continue;
        if (filter.overdue && !action.overdue) continue;
        rows.push({
          pdcaId: id, pdcaTitle: title, workspaceCategoryId: categoryId, nodeId: action.id, title: action.title,
          pic: action.pic, status: action.status, due: action.due, overdue: action.overdue,
        });
      }
    }
    const direction = filter.sort === 'desc' ? -1 : 1;
    rows.sort((a, b) => {
      if (Boolean(a.due) !== Boolean(b.due)) return a.due ? -1 : 1;
      if (a.due !== b.due) return (a.due < b.due ? -1 : 1) * direction;
      return a.pdcaId.localeCompare(b.pdcaId) || a.nodeId.localeCompare(b.nodeId);
    });
    const { limit, offset } = filter;
    const categories = listCategories().filter(group => categoryIds.has(group.id));
    if (categoryIds.has(null)) categories.unshift({ id: 'none', name: 'ไม่มีหมวด' });
    return {
      asOf: new Date(time).toISOString(), today, totals: summarizeRows(rows),
      rows: rows.slice(offset, offset + limit), page: { limit, offset, totalMatches: rows.length },
      options: { workspaces, categories, pics: [...pics].sort((a, b) => a.localeCompare(b, 'th')) },
    };
  }

  function yokoten(params = new URLSearchParams()) {
    const { query, cat, limit, offset } = yokotenFilters(params);
    const time = now();
    const rows = [];
    for (const { id, title, nodes } of activeWorkspaces()) {
      for (const node of nodes) {
        if (typeof node.title !== 'string' || typeof node.sideNote !== 'string' ||
            !Number.isInteger(node.cat) || !categoryNames[node.cat]) {
          throw new RequestError(500, 'ข้อมูล Node ที่บันทึกไว้ไม่ถูกต้อง');
        }
        if (cat !== null && node.cat !== cat) continue;
        const content = node.sideNote.normalize('NFC').toLowerCase();
        if (query && !node.title.normalize('NFC').toLowerCase().includes(query) && !content.includes(query)) continue;
        rows.push({ pdcaId: id, pdcaTitle: title, nodeId: node.id, title: node.title, cat: node.cat,
          excerpt: excerpt(node.sideNote, content.includes(query) ? query : '') });
      }
    }
    rows.sort((a, b) => yokotenRank(a.cat) - yokotenRank(b.cat) ||
      a.pdcaTitle.localeCompare(b.pdcaTitle, 'th') || a.title.localeCompare(b.title, 'th') ||
      (a.pdcaId < b.pdcaId ? -1 : a.pdcaId > b.pdcaId ? 1 : 0) || (a.nodeId < b.nodeId ? -1 : a.nodeId > b.nodeId ? 1 : 0));
    return {
      asOf: new Date(time).toISOString(),
      rows: rows.slice(offset, offset + limit), page: { limit, offset, totalMatches: rows.length },
    };
  }

  function listCategories() {
    return db.prepare('SELECT id, name FROM workspace_categories ORDER BY name_key').all();
  }

  function changeCategory(id, value, expectedName) {
    const name = requiredText(value, 'กรุณากรอกชื่อหมวด').normalize('NFC');
    const key = name.toLowerCase();
    requireValue(name.length <= 50 && !['ทุกหมวด', 'ไม่มีหมวด'].includes(name), 'ชื่อหมวดต้องมี 1–50 ตัวอักษรและไม่ใช้ชื่อสงวน');
    return transaction(() => {
      const existing = db.prepare('SELECT id FROM workspace_categories WHERE name_key = ?').get(key);
      if (existing && existing.id !== id) {
        throw new RequestError(409, 'มีชื่อหมวดนี้แล้ว');
      }
      if (id) {
        const result = db.prepare('UPDATE workspace_categories SET name = ?, name_key = ? WHERE id = ? AND name = ?')
          .run(name, key, id, expectedName);
        if (!result.changes) throw new RequestError(409, 'หมวดเปลี่ยนแล้ว กรุณาเปิดรายการใหม่');
      } else {
        id = randomUUID();
        db.prepare('INSERT INTO workspace_categories VALUES (?, ?, ?)').run(id, name, key);
      }
      return { id, name };
    });
  }

  return {
    create(title) {
      const id = randomUUID();
      const graph = {
        title: requiredText(title, 'กรุณากรอกชื่อ PDCA'), nodes: [], edges: [],
        mode: 'snap', widths: [...widthsDefault], collapsed: categoryNames.map(() => false), lastActionNumber: 0,
      };
      return transaction(() => {
        addWorkspace.run(id, JSON.stringify(graph));
        return { id, revision: 0, ...graph };
      });
    },
    load, save, apply, search, history, restoreOperation, trash, setVisibility, purge,
    actionCenter, yokoten, listCategories,
    changeCategory,
    removeCategory(id, expectedName) {
      return transaction(() => {
        const result = db.prepare('DELETE FROM workspace_categories WHERE id = ? AND name = ?').run(id, expectedName);
        if (!result.changes) throw new RequestError(409, 'หมวดเปลี่ยนแล้ว กรุณาเปิดรายการใหม่');
      });
    },
    assignCategory(id, categoryId, expectedCategoryId) {
      requireValue(categoryId === null || isId(categoryId), 'หมวด Workspace ไม่ถูกต้อง');
      return transaction(() => {
        row(id);
        const before = db.prepare('SELECT category_id FROM workspace_category_assignments WHERE pdca_id = ?').get(id)?.category_id ?? null;
        if (before !== expectedCategoryId) throw new RequestError(409, 'หมวดของผังเปลี่ยนแล้ว กรุณาเลือกใหม่');
        if (categoryId === null) db.prepare('DELETE FROM workspace_category_assignments WHERE pdca_id = ?').run(id);
        else {
          if (!db.prepare('SELECT 1 FROM workspace_categories WHERE id = ?').get(categoryId)) {
            throw new RequestError(409, 'หมวดเปลี่ยนแล้ว กรุณาเลือกใหม่');
          }
          db.prepare('INSERT INTO workspace_category_assignments VALUES (?, ?) ON CONFLICT(pdca_id) DO UPDATE SET category_id = excluded.category_id')
            .run(id, categoryId);
        }
      });
    },
    auditLog: () => db.prepare('SELECT * FROM audit.events ORDER BY seq DESC').all(),
    imageMetadata: id => imageMeta.get(id),
    revision: id => row(id).revision,
    hasNode: (id, nodeId) => !getTrash.get(id, nodeId) && JSON.parse(row(id).graph).nodes.some(node => node.id === nodeId),
    receipt(id, actor, saveId) {
      const receipt = getReceipt.get(id, actor.id, saveId);
      return receipt ? { revision: receipt.revision } : null;
    },
    image(id) {
      const image = readImage.get(id);
      const owner = image && db.prepare('SELECT pdca_id FROM node_ids WHERE id = ?').get(image.node_id);
      if (!owner || getTrash.get(owner.pdca_id, owner.pdca_id) || getTrash.get(owner.pdca_id, image.node_id)) {
        throw new RequestError(404, 'ไม่พบรูป');
      }
      return image;
    },
    close: () => db.close(),
  };
}
