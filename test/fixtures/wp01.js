// Independent synthetic oracle for WP-01.
// Only Node's UUID helper is imported; no implementation module is imported here.
// Every expected count, percentage and N/A below is a literal, not derived from the nodes.
import { randomUUID } from 'node:crypto';

/** UTC instants around the start of 2026-12-18 in Asia/Bangkok (UTC+07:00). */
export const BANGKOK_BOUNDARIES = Object.freeze({
  beforeMidnight: Object.freeze({ asOf: '2026-12-17T16:59:59.999Z', today: '2026-12-17' }),
  midnight: Object.freeze({ asOf: '2026-12-17T17:00:00.000Z', today: '2026-12-18' }),
  endOfDay: Object.freeze({ asOf: '2026-12-18T16:59:59.999Z', today: '2026-12-18' }),
  nextMidnight: Object.freeze({ asOf: '2026-12-18T17:00:00.000Z', today: '2026-12-19' }),
});

// Thai canonical-order example: ผู้ดูแล.
// U+0E39 (SARA UU, ccc 103) must precede U+0E49 (MAI THO, ccc 107) in NFC.
const THAI_NFC = '\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25';

// Canonically equivalent but unnormalized: MAI THO is stored before SARA UU.
// NFC/NFD reorders the two marks and yields THAI_NFC.
const THAI_REORDERED = '\u0E1C\u0E49\u0E39\u0E14\u0E39\u0E41\u0E25';

/**
 * Reusable synthetic graph node. Defaults describe a blank Action (cat=3).
 * Pass overrides for category, status, dates, text and so on; every call gets
 * fresh arrays and a fresh UUID unless `id` is explicitly overridden.
 */
export function makeNode(overrides = {}) {
  return {
    id: randomUUID(),
    cat: 3,
    title: 'งานสังเคราะห์',
    sideNote: '',
    pic: '',
    due: '',
    status: 'Not Started',
    snapY: 100,
    freeX: null,
    freeY: null,
    freeW: 200,
    freeH: 100,
    images: [],
    documents: [],
    ...overrides,
  };
}

function makeWorkspace(title, nodes) {
  return { id: randomUUID(), title, nodes };
}

export function createWp01Fixture() {
  // 1) Main cross-check fixture: 12 total / 5 open / 6 completed / 1 canceled / 2 overdue.
  const summaryNodes = [
    makeNode({ title: 'งานวันนี้', status: 'Not Started', due: '2026-12-18' }),
    makeNode({ title: 'งานค้างก่อนกำหนด', status: 'In Progress', due: '2026-12-17', pic: 'ปิยะ' }),
    makeNode({ title: 'งานกำลังทำ', status: 'In Progress', due: '2026-12-20', pic: 'Nok' }),
    makeNode({ title: 'งานติดบล็อก', status: 'Blocked', due: '2026-12-16' }),
    makeNode({ title: 'งานไม่มีกำหนด', status: 'Blocked', due: '', pic: 'PIC-05' }),
    makeNode({ title: 'งานเสร็จ 1', status: 'Completed', due: '2026-12-01' }),
    makeNode({ title: 'งานเสร็จ 2', status: 'Completed', due: '2026-12-17' }),
    makeNode({ title: 'งานเสร็จ 3', status: 'Completed', due: '2026-12-18' }),
    makeNode({ title: 'งานเสร็จ 4', status: 'Completed', due: '2026-12-25' }),
    makeNode({ title: 'งานเสร็จ 5', status: 'Completed', due: '' }),
    makeNode({ title: 'งานเสร็จ 6', status: 'Completed', due: '2026-12-31' }),
    makeNode({ title: 'งานยกเลิก', status: 'Canceled', due: '2026-12-10' }),
  ];
  // Reclassified node: same action-ish fields, but cat=1 must never enter Action totals.
  const formerAction = makeNode({
    cat: 1,
    title: 'Former Action',
    status: 'Completed',
    due: '2026-12-01',
    pic: 'PIC',
  });

  const summary = {
    asOf: '2026-12-17T17:00:00.000Z',
    today: '2026-12-18',
    workspace: makeWorkspace('สรุปสถานะหลัก', summaryNodes),
    nodes: summaryNodes,
    excluded: [formerAction],
    expected: {
      total: 12,
      open: 5,
      completed: 6,
      canceled: 1,
      overdue: 2,
      completion: 54.5,
      byStatus: {
        'Not Started': 1,
        'In Progress': 2,
        Blocked: 2,
        Completed: 6,
        Canceled: 1,
      },
    },
    // Only overdue varies at these instants; the other expected counts stay as above.
    boundaries: [
      { asOf: '2026-12-17T16:59:59.999Z', today: '2026-12-17', overdue: 1 },
      { asOf: '2026-12-17T17:00:00.000Z', today: '2026-12-18', overdue: 2 },
      { asOf: '2026-12-18T16:59:59.999Z', today: '2026-12-18', overdue: 2 },
      { asOf: '2026-12-18T17:00:00.000Z', today: '2026-12-19', overdue: 3 },
    ],
  };

  // 2) Empty workspace: zero counts, completion is N/A (null), not 0.
  const empty = {
    asOf: '2026-12-17T17:00:00.000Z',
    today: '2026-12-18',
    workspace: makeWorkspace('ผังว่าง', []),
    expected: {
      total: 0,
      open: 0,
      completed: 0,
      canceled: 0,
      overdue: 0,
      completion: null,
      byStatus: {
        'Not Started': 0,
        'In Progress': 0,
        Blocked: 0,
        Completed: 0,
        Canceled: 0,
      },
    },
  };

  // 3) All canceled: nonzero total, zero completion denominator, N/A completion.
  const allCanceled = {
    asOf: '2026-12-17T17:00:00.000Z',
    today: '2026-12-18',
    workspace: makeWorkspace('ยกเลิกทั้งหมด', [
      makeNode({ title: 'ยกเลิกก่อนกำหนด', status: 'Canceled', due: '2026-12-01' }),
      makeNode({ title: 'ยกเลิกวันนี้', status: 'Canceled', due: '2026-12-18' }),
      makeNode({ title: 'ยกเลิกไม่มีกำหนด', status: 'Canceled', due: '' }),
    ]),
    expected: {
      total: 3,
      open: 0,
      completed: 0,
      canceled: 3,
      overdue: 0,
      completion: null,
      byStatus: {
        'Not Started': 0,
        'In Progress': 0,
        Blocked: 0,
        Completed: 0,
        Canceled: 3,
      },
    },
  };

  // 4) Duplicate workspace titles and duplicate action titles; identities are IDs.
  const duplicateWorkspaceA = makeWorkspace('แผนงานซ้ำ', [
    makeNode({ title: 'ติดตามผลซ้ำ', status: 'Completed', due: '2026-12-17' }),
    makeNode({ title: 'ติดตามผลซ้ำ', status: 'Completed', due: '' }),
    makeNode({ title: 'ติดตามผลซ้ำ', status: 'Not Started', due: '2026-12-18' }),
    makeNode({ title: 'ติดตามผลซ้ำ', status: 'In Progress', due: '2026-12-20' }),
  ]);
  const duplicateWorkspaceB = makeWorkspace('แผนงานซ้ำ', [
    makeNode({ title: 'ติดตามผลซ้ำ', status: 'Completed', due: '2026-12-17' }),
    makeNode({ title: 'ติดตามผลซ้ำ', status: 'Canceled', due: '2026-12-15' }),
  ]);

  const duplicateTitles = {
    asOf: '2026-12-17T17:00:00.000Z',
    today: '2026-12-18',
    workspaceA: duplicateWorkspaceA,
    workspaceB: duplicateWorkspaceB,
    expected: {
      workspaceA: {
        total: 4,
        open: 2,
        completed: 2,
        canceled: 0,
        overdue: 0,
        completion: 50.0,
        byStatus: {
          'Not Started': 1,
          'In Progress': 1,
          Blocked: 0,
          Completed: 2,
          Canceled: 0,
        },
      },
      workspaceB: {
        total: 2,
        open: 0,
        completed: 1,
        canceled: 1,
        overdue: 0,
        completion: 100.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 0,
          Blocked: 0,
          Completed: 1,
          Canceled: 1,
        },
      },
      combined: {
        total: 6,
        open: 2,
        completed: 3,
        canceled: 1,
        overdue: 0,
        completion: 60.0,
        byStatus: {
          'Not Started': 1,
          'In Progress': 1,
          Blocked: 0,
          Completed: 3,
          Canceled: 1,
        },
      },
    },
  };

  // 5) Thai NFC and case-insensitive Latin search oracle.
  const thaiNfcNode = makeNode({ title: THAI_NFC, sideNote: 'งานประจำวัน' });
  const thaiReorderedNode = makeNode({ title: THAI_REORDERED, sideNote: 'งานตามแผน' });
  const thaiOtherNode = makeNode({ title: 'ผู้จัดการ' });
  const latinNode = makeNode({ title: 'Follow-up Visit', sideNote: 'English note' });

  const thaiNfc = {
    asOf: '2026-12-17T17:00:00.000Z',
    today: '2026-12-18',
    workspace: makeWorkspace('ตรวจสอบภาษาไทย', [
      thaiNfcNode,
      thaiReorderedNode,
      thaiOtherNode,
      latinNode,
    ]),
    expected: {
      nfcQuery: THAI_NFC,
      // Normalizing the reordered title must produce this literal NFC value.
      nfcNormalizedTitle: THAI_NFC,
      nfcMatchCount: 2,
      // Order-agnostic membership: both the NFC title and the reordered title match.
      nfcMatchIds: [thaiNfcNode.id, thaiReorderedNode.id],
      latinQuery: 'visit',
      latinMatchCount: 1,
      latinMatchIds: [latinNode.id],
    },
  };

  // 6) Draft vs committed snapshot, plus child/parent Trash, restore and purge.
  const draftDone = makeNode({ title: 'งานที่บันทึกเสร็จ', status: 'Completed', due: '2026-12-17' });
  const draftActive = makeNode({ title: 'งานที่กำลังทำ', status: 'In Progress', due: '2026-12-20' });
  const draftEdited = { ...draftActive, status: 'Canceled' };
  const draftNew = makeNode({ title: 'งานใหม่ในร่าง', status: 'Completed' });

  const draftTrash = {
    asOf: '2026-12-17T17:00:00.000Z',
    today: '2026-12-18',
    workspace: makeWorkspace('ร่างและถังขยะ', [draftDone, draftActive]),
    baselineNodes: [draftDone, draftActive],
    // Local-only view: draftActive remains In Progress in the committed graph.
    draftNodes: [draftDone, draftEdited, draftNew],
    draftNewId: draftNew.id,
    expected: {
      committed: {
        total: 2,
        open: 1,
        completed: 1,
        canceled: 0,
        overdue: 0,
        completion: 50.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 1,
          Blocked: 0,
          Completed: 1,
          Canceled: 0,
        },
      },
      draftUnsaved: {
        total: 2,
        open: 1,
        completed: 1,
        canceled: 0,
        overdue: 0,
        completion: 50.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 1,
          Blocked: 0,
          Completed: 1,
          Canceled: 0,
        },
      },
      draftSaved: {
        total: 3,
        open: 0,
        completed: 2,
        canceled: 1,
        overdue: 0,
        completion: 100.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 0,
          Blocked: 0,
          Completed: 2,
          Canceled: 1,
        },
      },
      childTrashed: {
        total: 1,
        open: 0,
        completed: 1,
        canceled: 0,
        overdue: 0,
        completion: 100.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 0,
          Blocked: 0,
          Completed: 1,
          Canceled: 0,
        },
      },
      parentTrashed: {
        total: 0,
        open: 0,
        completed: 0,
        canceled: 0,
        overdue: 0,
        completion: null,
        byStatus: {
          'Not Started': 0,
          'In Progress': 0,
          Blocked: 0,
          Completed: 0,
          Canceled: 0,
        },
      },
      parentRestoredChildStillTrashed: {
        total: 1,
        open: 0,
        completed: 1,
        canceled: 0,
        overdue: 0,
        completion: 100.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 0,
          Blocked: 0,
          Completed: 1,
          Canceled: 0,
        },
      },
      childRestored: {
        total: 2,
        open: 1,
        completed: 1,
        canceled: 0,
        overdue: 0,
        completion: 50.0,
        byStatus: {
          'Not Started': 0,
          'In Progress': 1,
          Blocked: 0,
          Completed: 1,
          Canceled: 0,
        },
      },
      purged: {
        total: 0,
        open: 0,
        completed: 0,
        canceled: 0,
        overdue: 0,
        completion: null,
        byStatus: {
          'Not Started': 0,
          'In Progress': 0,
          Blocked: 0,
          Completed: 0,
          Canceled: 0,
        },
      },
    },
    plan: [
      {
        step: 'commit baseline',
        action: 'Persist baselineNodes as the committed workspace graph.',
        expectedKey: 'committed',
      },
      {
        step: 'unsaved draft',
        action: 'In local state only, change the second action to Canceled and add a new Completed action; do not save.',
        expectedKey: 'draftUnsaved',
        detail: 'Queries/summaries use committed state only and must never fall back to this draft graph.',
      },
      {
        step: 'save draft',
        action: 'Save draftNodes through the normal save path; the added action becomes committed.',
        expectedKey: 'draftSaved',
      },
      {
        step: 'child Trash',
        action: 'On a fresh copy of baselineNodes, trash the In Progress child node only.',
        expectedKey: 'childTrashed',
        detail: 'Raw graph JSON may still contain the node; shared visibility must exclude it from counts.',
      },
      {
        step: 'parent Trash',
        action: 'With that child still trashed, trash the parent workspace.',
        expectedKey: 'parentTrashed',
        detail: 'The workspace is excluded before processing its raw graph: no card/rows and no double counting.',
      },
      {
        step: 'restore parent only',
        action: 'Restore the parent workspace while the child Trash entry remains.',
        expectedKey: 'parentRestoredChildStillTrashed',
        detail: 'The parent is active again, but the child stays hidden.',
      },
      {
        step: 'restore child',
        action: 'Restore the child node.',
        expectedKey: 'childRestored',
        detail: 'The same child ID returns and counts return to the committed baseline.',
      },
      {
        step: 'purge',
        action: 'Trash a node/workspace, advance past retention, purge, then purge again.',
        expectedKey: 'purged',
        detail: 'Purged records stay absent; repeated purge is idempotent and never adds counts.',
      },
    ],
  };

  return {
    clock: BANGKOK_BOUNDARIES,
    summary,
    empty,
    allCanceled,
    duplicateTitles,
    thaiNfc,
    draftTrash,
  };
}

// Singleton keeps UUIDs stable for tests that import the fixture once;
// createWp01Fixture() provides independent copies with fresh UUIDs.
export const wp01 = createWp01Fixture();
export default wp01;
