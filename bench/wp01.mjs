#!/usr/bin/env node
// Manual B2 preparation for WP-01. This file is intentionally outside auto tests.
// Run the SAME file from each checkout so it imports that checkout's src/store.js:
//   node bench/wp01.mjs --label=baseline --rounds=10
//   node bench/wp01.mjs --label=candidate --rounds=10
//
// Synthetic in-memory openStore only. No network, child processes, temp files or real data.
// JS store methods are synchronous: mixed mode interleaves editor saves and reads, not true
// concurrency. Genuine concurrent HTTP/editor load remains a B2 plan item.

import { randomUUID } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { openStore } from '../src/store.js';

const WORKSPACE_TIERS = [1, 10, 50];
const NODES_PER_WORKSPACE = 200;
const EDITORS = 10;
const IDLE_WARMUP = 2;
const MIXED_WARMUP = 1;
const STATUSES = ['Not Started', 'In Progress', 'Completed', 'Blocked', 'Canceled'];
const NON_ACTION_CATS = [0, 1, 2, 4, 5, 6];
const READ_CASES = [
  { name: 'search', run: store => store.search('') },
  { name: 'searchMetrics', metrics: true, run: store => store.search('', { metrics: true }) },
];

const option = (name, fallback) => {
  const prefix = '--' + name + '=';
  const found = process.argv.slice(2).find(arg => arg.startsWith(prefix));
  return found === undefined ? fallback : found.slice(prefix.length);
};
const label = option('label', 'unlabeled');
const requestedRounds = Number.parseInt(option('rounds', '10'), 10);
const ROUNDS = Number.isInteger(requestedRounds) && requestedRounds > 0 ? requestedRounds : 10;
const flags = [];
let metricsObservation = 'unobserved';

const round = (value, digits = 3) => Number.isFinite(value) ? Number(value.toFixed(digits)) : value;
const quantile = (sorted, q) => sorted[Math.max(0, Math.ceil(q * sorted.length) - 1)];

function latencyStats(values) {
  if (!values.length) return { samples: 0, minMs: null, medianMs: null, p95Ms: null, maxMs: null };
  const sorted = [...values].sort((a, b) => a - b);
  return {
    samples: sorted.length,
    minMs: round(sorted[0]),
    medianMs: round(quantile(sorted, 0.5)),
    p95Ms: round(quantile(sorted, 0.95)),
    maxMs: round(sorted[sorted.length - 1]),
  };
}

function payloadStats(values) {
  if (!values.length) return { samples: 0, minBytes: null, medianBytes: null, p95Bytes: null, maxBytes: null };
  const sorted = [...values].sort((a, b) => a - b);
  return {
    samples: sorted.length,
    minBytes: sorted[0],
    medianBytes: quantile(sorted, 0.5),
    p95Bytes: quantile(sorted, 0.95),
    maxBytes: sorted[sorted.length - 1],
  };
}

function createErrorLog(limit = 5) {
  return {
    count: 0,
    samples: [],
    add(error) {
      this.count++;
      if (this.samples.length < limit) this.samples.push(error instanceof Error ? error.message : String(error));
    },
  };
}

function observeMetricsResult(result) {
  const hits = Array.isArray(result) ? result : [];
  const summaryHits = hits.filter(hit => hit && typeof hit === 'object' && Object.hasOwn(hit, 'actionSummary')).length;
  if (hits.length > 0 && summaryHits === hits.length) {
    if (metricsObservation === 'unobserved') metricsObservation = 'actionSummary';
    return;
  }
  if (label === 'candidate') {
    throw new Error('searchMetrics result lacks actionSummary for --label=candidate; rejecting missing summaries');
  }
  metricsObservation = 'plain-fallback';
  if (!flags.some(flag => flag.code === 'searchMetrics_plain_fallback')) {
    flags.push({
      code: 'searchMetrics_plain_fallback',
      message: 'searchMetrics returned hits without actionSummary; flagged as the baseline plain-search fallback.',
    });
  }
}

function memorySnapshot() {
  const usage = process.memoryUsage();
  return { rss: usage.rss, heapUsed: usage.heapUsed, external: usage.external };
}

function createMemoryTracker() {
  const before = memorySnapshot();
  const peak = { ...before };
  const sample = () => {
    const current = memorySnapshot();
    for (const key of ['rss', 'heapUsed', 'external']) if (current[key] > peak[key]) peak[key] = current[key];
    return current;
  };
  return {
    sample,
    finish() {
      const after = memorySnapshot();
      for (const key of ['rss', 'heapUsed', 'external']) if (after[key] > peak[key]) peak[key] = after[key];
      return {
        rssBeforeMiB: round(before.rss / 1048576, 1),
        rssAfterMiB: round(after.rss / 1048576, 1),
        rssPeakMiB: round(peak.rss / 1048576, 1),
        heapUsedBeforeMiB: round(before.heapUsed / 1048576, 1),
        heapUsedAfterMiB: round(after.heapUsed / 1048576, 1),
        heapUsedPeakMiB: round(peak.heapUsed / 1048576, 1),
        externalPeakMiB: round(peak.external / 1048576, 1),
      };
    },
  };
}

function cpuPhase(run) {
  const cpuStart = process.cpuUsage();
  const wallStart = performance.now();
  const value = run();
  const elapsedMs = performance.now() - wallStart;
  const cpu = process.cpuUsage(cpuStart);
  const totalMs = (cpu.user + cpu.system) / 1000;
  return {
    value,
    cpu: {
      elapsedMs: round(elapsedMs),
      userMs: round(cpu.user / 1000),
      systemMs: round(cpu.system / 1000),
      totalMs: round(totalMs),
      percentOfWall: elapsedMs > 0 ? round(totalMs / elapsedMs * 100, 1) : null,
    },
  };
}

function makeBenchNode(workspaceIndex, nodeIndex) {
  const nonAction = nodeIndex % 10 === 9;
  const cat = nonAction ? NON_ACTION_CATS[Math.floor(nodeIndex / 10) % NON_ACTION_CATS.length] : 3;
  const due = nodeIndex % 4 === 0 ? '' : nodeIndex % 5 === 0 ? '2026-12-18' : '2026-12-31';
  return {
    id: randomUUID(),
    cat,
    title: `Synthetic ${nonAction ? 'Node' : 'Action'} ${workspaceIndex + 1}-${nodeIndex + 1}`,
    sideNote: `Synthetic note ${workspaceIndex + 1}-${nodeIndex + 1}`,
    pic: nodeIndex % 7 === 0 ? '' : `PIC-${nodeIndex % 11}`,
    due,
    status: STATUSES[nodeIndex % STATUSES.length],
    snapY: 100 + (nodeIndex % 20) * 110,
    freeX: null,
    freeY: null,
    freeW: 200,
    freeH: 100,
    images: [],
    documents: [],
  };
}

function buildStore(workspaceCount) {
  const started = performance.now();
  const store = openStore(':memory:');
  const workspaceIds = [];
  let actionNodes = 0;
  for (let workspaceIndex = 0; workspaceIndex < workspaceCount; workspaceIndex++) {
    const ws = store.create(`Synthetic WP01 workspace ${workspaceIndex + 1}`);
    const nodes = Array.from({ length: NODES_PER_WORKSPACE }, (_, nodeIndex) => makeBenchNode(workspaceIndex, nodeIndex));
    for (const node of nodes) if (node.cat === 3) actionNodes++;
    store.save(ws.id, {
      graph: { ...ws, nodes, edges: [] }, revision: 0, saveId: randomUUID(), uploads: [], displayName: 'Synthetic benchmark',
    });
    workspaceIds.push(ws.id);
  }
  return {
    store,
    workspaceIds,
    actionNodes,
    totalNodes: workspaceCount * NODES_PER_WORKSPACE,
    seedMs: round(performance.now() - started),
  };
}

function runIdle(store) {
  const memory = createMemoryTracker();
  const phase = cpuPhase(() => {
    const reads = {};
    for (const readCase of READ_CASES) {
      const errors = createErrorLog();
      const latencies = [];
      const payloads = [];
      for (let i = 0; i < IDLE_WARMUP; i++) {
        let result;
        try { result = readCase.run(store); }
        catch (error) { errors.add(error); continue; }
        if (readCase.metrics) observeMetricsResult(result);
      }
      for (let i = 0; i < ROUNDS; i++) {
        const started = performance.now();
        let result;
        let failure = null;
        try { result = readCase.run(store); }
        catch (error) { failure = error; }
        const readMs = performance.now() - started;
        if (failure) { errors.add(failure); memory.sample(); continue; }
        if (readCase.metrics) observeMetricsResult(result);
        let payloadBytes = null;
        try { payloadBytes = Buffer.byteLength(JSON.stringify(result)); }
        catch (error) { errors.add(error); }
        latencies.push(readMs);
        if (payloadBytes !== null) payloads.push(payloadBytes);
        memory.sample();
      }
      reads[readCase.name] = { latency: latencyStats(latencies), payload: payloadStats(payloads), errors };
    }
    return reads;
  });
  return { read: phase.value, cpu: phase.cpu, memoryMiB: memory.finish() };
}

function runMixed(store, targetId) {
  const memory = createMemoryTracker();
  const editors = Array.from({ length: EDITORS }, (_, index) => ({
    id: randomUUID(), displayName: `Synthetic Editor ${index + 1}`,
  }));
  const initial = store.load(targetId);
  const targetIds = initial.nodes.filter(node => node.cat === 3).slice(0, EDITORS).map(node => node.id);
  if (targetIds.length < EDITORS) throw new Error('Target workspace requires at least ' + EDITORS + ' Action nodes');

  const reads = Object.fromEntries(READ_CASES.map(readCase => [
    readCase.name, { latencies: [], payloads: [], errors: createErrorLog() },
  ]));
  const save = { latencies: [], errors: createErrorLog(), receiptsVerified: 0, markersVerified: 0 };

  const phase = cpuPhase(() => {
    for (let pass = 0; pass < MIXED_WARMUP + ROUNDS; pass++) {
      const measured = pass >= MIXED_WARMUP;
      const snapshot = store.load(targetId);
      const nodesById = new Map(snapshot.nodes.map(node => [node.id, node]));
      const base = snapshot.revision;
      const markers = [];
      const passSaveLatencies = new Array(EDITORS).fill(null);

      for (let editorIndex = 0; editorIndex < EDITORS; editorIndex++) {
        const editor = editors[editorIndex];
        const node = nodesById.get(targetIds[editorIndex]);
        const marker = `bench-editor-${editorIndex + 1}-pass-${pass + 1}`;
        markers.push(marker);
        const saveId = randomUUID();
        const input = {
          saveId,
          uploads: [],
          ops: [{ kind: 'content', id: node.id, base, value: { ...node, sideNote: marker } }],
        };
        const saveStart = performance.now();
        let saved;
        let failure = null;
        try { saved = store.apply(targetId, input, editor, () => {}); }
        catch (error) { failure = error; }
        const saveMs = performance.now() - saveStart;
        if (failure) save.errors.add(failure);
        else {
          const receipt = store.receipt(targetId, editor, saveId);
          if (!receipt || receipt.revision !== saved.revision) {
            save.errors.add(new Error(`Receipt mismatch for editor ${editorIndex + 1}, pass ${pass + 1}`));
          } else if (measured) {
            save.receiptsVerified++;
            passSaveLatencies[editorIndex] = saveMs;
          }
        }

        // Synchronous interleaving: reads run after each distinct editor's save call returns.
        for (const readCase of READ_CASES) {
          const bucket = reads[readCase.name];
          const readStart = performance.now();
          let result;
          let readFailure = null;
          try { result = readCase.run(store); }
          catch (error) { readFailure = error; }
          const readMs = performance.now() - readStart;
          if (readFailure) { bucket.errors.add(readFailure); continue; }
          if (readCase.metrics) observeMetricsResult(result);
          if (measured) {
            bucket.latencies.push(readMs);
            try { bucket.payloads.push(Buffer.byteLength(JSON.stringify(result))); }
            catch (error) { bucket.errors.add(error); }
          }
        }
      }

      const after = new Map(store.load(targetId).nodes.map(node => [node.id, node]));
      for (let editorIndex = 0; editorIndex < EDITORS; editorIndex++) {
        const markerOk = after.get(targetIds[editorIndex])?.sideNote === markers[editorIndex];
        if (!markerOk) {
          save.errors.add(new Error(`Saved marker mismatch for editor ${editorIndex + 1}, pass ${pass + 1}`));
        } else if (measured) {
          save.markersVerified++;
          if (passSaveLatencies[editorIndex] !== null) save.latencies.push(passSaveLatencies[editorIndex]);
        }
      }
      memory.sample();
    }
  });

  return {
    editors: EDITORS,
    measuredPasses: ROUNDS,
    warmupPasses: MIXED_WARMUP,
    loadModel: 'synchronous_interleaving: 10 distinct editor apply() saves per pass, with reads after each save; not simultaneous concurrency',
    save: {
      samples: save.latencies.length,
      latency: latencyStats(save.latencies),
      errors: save.errors,
      receiptsVerified: save.receiptsVerified,
      markersVerified: save.markersVerified,
    },
    read: Object.fromEntries(READ_CASES.map(readCase => {
      const bucket = reads[readCase.name];
      return [readCase.name, {
        latency: latencyStats(bucket.latencies),
        payload: payloadStats(bucket.payloads),
        errors: bucket.errors,
      }];
    })),
    cpu: phase.cpu,
    memoryMiB: memory.finish(),
  };
}

const report = {
  script: 'bench/wp01.mjs',
  label,
  generatedAt: new Date().toISOString(),
  runtime: { node: process.version, platform: process.platform, arch: process.arch },
  config: {
    workspaceTiers: WORKSPACE_TIERS,
    nodesPerWorkspace: NODES_PER_WORKSPACE,
    rounds: ROUNDS,
    idleWarmupReadsPerCase: IDLE_WARMUP,
    mixedWarmupPasses: MIXED_WARMUP,
    editorsPerPass: EDITORS,
    readCases: READ_CASES.map(readCase => readCase.name),
    readQuery: '',
    store: 'openStore(:memory:)',
  },
  searchMetricsMode: metricsObservation,
  flags,
  notes: [
    'Synthetic in-memory openStore only; no real data, network, child processes or temp files.',
    'All store methods are synchronous. mixed mode interleaves reads after each of 10 distinct editor apply() saves per pass; it is not simultaneous concurrency.',
    'Genuine concurrent HTTP editors/readers remain a B2 plan item.',
    'Latency and payload samples include only successful measured calls; saves also require a verified receipt and saved marker. Error counts include warmup and measured attempts.',
    'Latency is per-call wall time. JSON payload sizing and memory sampling happen after timed read/save calls; phase CPU includes harness work such as snapshots, marker verification and sizing.',
    'searchMetrics hits lacking actionSummary are flagged as a baseline plain-search fallback; --label=candidate rejects them.',
  ],
  tiers: [],
};

for (const workspaceCount of WORKSPACE_TIERS) {
  const dataset = buildStore(workspaceCount);
  try {
    const idle = runIdle(dataset.store);
    const mixed = runMixed(dataset.store, dataset.workspaceIds[0]);
    report.tiers.push({
      workspaces: workspaceCount,
      totalNodes: dataset.totalNodes,
      actionNodes: dataset.actionNodes,
      seedMs: dataset.seedMs,
      idle,
      mixed,
    });
  } finally {
    dataset.store.close();
  }
}

report.searchMetricsMode = metricsObservation;
console.log(JSON.stringify(report, null, 2));
