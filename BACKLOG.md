# THE NODE OF PDCA — Master Backlog V0.3

> Status: OPEN — Operate & Learn / feedback intake
> Initialized: 2026-12-16
> Backlog source of truth: `BACKLOG.md` on `backlog/next-version`.
> Approved product requirements and engineering decisions remain governed by `PROJECT.md`.

## Baseline and boundaries

- Frozen accepted engineering source: `57c54860958b41479b4886883af3713370cfd909`.
- Backlog branch starting point: `c4bafbca8aa7616e75b282f2de04b3dff20d44dd` from `codex/direct-private-ip-implementation` (documentation changes after the frozen source).
- Development closure: 2026-12-07. Installation/basic operation are owner-reported; formal acceptance and outstanding operational/IT gates remain as recorded in `PROJECT.md`.
- This register does not authorize implementation, merge, package rebuild, deployment, real-data expansion, or formal release. Preserve the existing application, authoritative data and accepted engineering baseline.
- Public repository: record only sanitized product feedback. Do not include confidential factory information, real PDCA records, internal network details, credentials, or identifying evidence.

## Working method

1. Capture feedback from the designated backlog chat; consolidate duplicates and clarify the observed problem.
2. Record proposed improvements with stable IDs (BL-001 onward); add priority, impact and acceptance criteria proportionate to risk.
3. Owner approves implementation scope separately. Before implementation, reconcile approved changes with the current implementation branch and update affected requirements in PROJECT.md as appropriate.
4. Implement and verify only approved scope in a separately authorized development branch, preserving existing data and behavior. Record actual verification evidence before closing items.
5. Update this register after each accepted intake or status change. Check current file revision before writing; do not overwrite concurrent changes. Do not modify runtime or workflow files from backlog intake.

Priority: P1 = high impact/important defect; P2 = useful improvement; P3 = lower-priority enhancement. Priorities are proposed until confirmed.
Status: PROPOSED / APPROVED / IMPLEMENTED / VERIFIED / CLOSED / DEFERRED / REJECTED. Approval is not verification; retain failed or untested checks until supported by new evidence.

## Master register

| ID | Title | Category | Priority | Status |
|---|---|---|---|---|
| BL-001 | Global Action Center | Feature | P1 (proposed) | PROPOSED |
| BL-002 | Workspace Management Dashboard | UX / Feature | P1 (proposed) | PROPOSED |
| BL-003 | Yokoten Library | Feature | P2 (proposed) | PROPOSED |
| BL-004 | Logical Thinking Canvas & Shared Node Pool | Feature / Analysis module | P1 (proposed) | PROPOSED |
| BL-005 | Independent Why-Why Analysis (WWA) Module | Feature / Optional analysis module | P2 (proposed) | PROPOSED |
| BL-006 | AI-Ready Analysis Export | Feature / Export & workflow | P1 (proposed) | PROPOSED |

Total registered: 6.

## Item details

### BL-001 — Global Action Center

- Category: Feature | Proposed priority: P1 | Status: PROPOSED | Intake: 2026-12-16
- Problem: Existing Action Overview is limited to one PDCA; cross-workspace follow-up requires opening each workspace individually.
- Proposal: Read-oriented global Action Center with counts, filters, due-date sorting and navigation to the original Action Node. Reuse existing persisted Action data, session/access controls and Node Inspector for editing.
- Impact: frontend/navigation and server read aggregation; shared metric logic with BL-002. Initial effort/risk: medium (static estimate). D-092 excludes cross-PDCA overview in the original approved scope; revise requirements only after implementation scope approval.
- Out of initial scope: inline edits, notifications, email reminders, new task engine, authenticated PIC identity or new role model.

Acceptance criteria (proposed for implementation verification):
- AC01-01: List actions across accessible active PDCAs only; exclude trashed nodes and workspaces.
- AC01-02: Total, Open, Completed, Canceled and Overdue reconcile to persisted records and existing per-PDCA Action Overview under equivalent filters, time and snapshot.
- AC01-03: Filter by workspace, workspace category, PIC (including unassigned), status and overdue.
- AC01-04: Sort by due date; distinguish undated actions.
- AC01-05: Open the correct source PDCA and Action Node using stable IDs, not names.
- AC01-06: Refresh reflects saved status changes, category reclassification, Trash and Restore. Refresh on entry, explicit request and return from editing is the proposed initial behavior.
- AC01-07: Never include unsaved drafts as committed results.
- AC01-08: Do not broaden access or bypass existing collaboration/edit controls.

### BL-002 — Workspace Management Dashboard

- Category: UX / Feature | Proposed priority: P1 | Status: PROPOSED | Intake: 2026-12-16
- Problem: Existing workspace cards show node/edge counts and category, but do not show action follow-up metrics for prioritizing review.
- Proposal: Enhance existing cards with action summary, Action Completion and sorting. Preserve existing search, category and navigation behavior. Reuse BL-001 metric definitions and read logic.
- Owner decision (2026-12-16): Action Completion = Completed / (Total - Canceled) × 100; exclude Canceled from the denominator, display canceled count separately, and use N/A when denominator is zero. This is a new action-work metric, not a measure of problem-resolution success and not a change to existing Action Overview status-distribution percentages.
- Owner decision (2026-12-16): Last Updated is deferred from initial scope. Do not substitute a partial history timestamp or add timestamp migration as part of this item.
- Impact: existing workspace UI and server read aggregation. Initial effort/risk: low–medium (static estimate).

Acceptance criteria (proposed for implementation verification):
- AC05-01: Each workspace card shows correct Total, Open, Completed, Canceled and Overdue counts.
- AC05-02: Use the same action counting rules as BL-001.
- AC05-03: Compute Action Completion using the owner-selected formula; display N/A for zero denominator.
- AC05-04: Sort by overdue count, open count and workspace name.
- AC05-05: Preserve existing search, workspace category management/filtering, create PDCA and open Canvas behavior.
- AC05-06: Do not duplicate workspace summary cards or counts when several nodes match a search; preserve distinct existing node search hits and navigation.
- AC05-07: Load failure must not appear as zero counts or a healthy state.
- AC05-08: Label the metric as Action Completion, not PDCA/problem-resolution completion.

### BL-003 — Yokoten Library

- Category: Feature | Proposed priority: P2 | Status: PROPOSED | Intake: 2026-12-16
- Problem: Existing keyword search can locate node content but lacks a focused cross-PDCA knowledge-discovery view with node-type browsing.
- Proposal: Specialized search view over existing committed nodes; prioritize Measures to be implemented and Status & Result, allow other categories, show excerpts and original PDCA, and open the source for evidence/context review. Extend current search to allow category browsing without keywords.
- Impact: search query and frontend presentation. Initial effort: low–medium; technical risk: low (static estimate, shared read-load risk remains).
- Out of initial scope: independent knowledge database, AI/embedding search, new tagging/approval metadata, automatic copying, cross-PDCA relationships or automatic endorsement of measures. Review applicability before reuse.

Acceptance criteria (proposed for implementation verification):
- AC07-01: Search node title and content across accessible PDCAs.
- AC07-02: Filter by node type; prioritize Measures and Status & Result while allowing other categories.
- AC07-03: Browse by node type with an empty keyword query.
- AC07-04: Show node title, category, content excerpt and source PDCA title.
- AC07-05: Open the correct source node and graph for evidence review.
- AC07-06: Exclude trashed workspaces/nodes and unsaved drafts.
- AC07-07: Support Thai and English without regressing existing search.
- AC07-08: Do not automatically present results as approved standards or verified knowledge.
- AC07-09: Do not automatically create/copy nodes, image evidence or cross-PDCA relationships.

## Shared scope and acceptance — BL-001 / BL-002 / BL-003

Owner approved backlog intake only on 2026-12-16. All three items remain PROPOSED; implementation, requirement changes, merge, release and deployment are not authorized. Priorities and technical approach remain proposed. Source review reference: `c4bafbca8aa7616e75b282f2de04b3dff20d44dd` (static review of PROJECT.md, src/store.js, src/server.js, web/workspaces.js, web/build3.js, web/model.js, test/build3.test.js); no implementation or target performance verification performed.

Shared action definitions:
- Grain: one current active Action Node per stable PDCA ID + Node ID; count persisted visible records only, not drafts or former Actions reclassified to another category.
- Total = Open + Completed + Canceled. Open = Not Started + In Progress + Blocked.
- Overdue is a subset of Open with a nonblank due date earlier than the current Asia/Bangkok calendar date. Due today is not overdue. Completed and Canceled are not overdue.
- PIC is self-entered text, not authenticated identity. Unassigned and no due date remain valid.
- Action Completion denominator excludes Canceled (BL-002); existing status-distribution percentages remain unchanged.

Proposed engineering direction:
- Start with shared read/visibility and metric functions inside the existing application, not new infrastructure. Server-side aggregation with minimal payload; avoid loading all workspace detail endpoints individually from the browser. Use bounded results/pagination if needed for actual volume. Start with on-demand refresh, not continuous global polling; show load time and refresh errors.
- Existing SQLite workspace graph JSON and search logic are the starting point. No schema migration is expected for this scope, but verify feasibility before implementation; no new persistent metadata or Last Updated in initial scope.
- Preserve existing session/access and Trash lifecycle controls; read-oriented UI does not imply every existing GET handler is mutation-free (existing purge behavior).
- Suggested sequence: shared metrics + BL-002, then BL-001, then BL-003 (independent of action metrics), followed by integrated verification. Sequence is proposed, not implementation authorization.
- Measure actual dataset volume and performance baseline before defining numerical response-time targets; test shared read load during concurrent saves. Avoid speculative caching/indexing or extra dependencies without evidence.

Shared acceptance criteria (proposed):
- AC-S01: Existing database opens without loss of data.
- AC-S02: Action counts reconcile across views with equivalent filter, date/time and persisted snapshot.
- AC-S03: Existing graph, history, image evidence, autosave and collaboration still function correctly.
- AC-S04: Concurrent dashboard reads and PDCA edits do not lose or misattribute saved data.
- AC-S05: Test representative dataset volume, including the existing approximately 200-node/10-concurrent-editor workload; assess aggregate read-load impact against a measured baseline.
- AC-S06: No new access path outside existing authorized access boundary.
- AC-S07: Read failure is explicit, never presented as no data.
- AC-S08: Avoid new dependencies or schema migration where existing mechanisms suffice; surface any material deviation for review before implementation.

### BL-004 — Logical Thinking Canvas & Shared Node Pool

- Category: Feature / Analysis module | Proposed priority: P1 | Status: PROPOSED | Intake: 2026-12-19 | Refinement: Pending
- Need: Analyze one PDCA from multiple perspectives without duplicating its facts or disturbing the original graph.
- Owner concept: PDCA is the main record; its eligible nodes are available in the Node Pool of every Logical Canvas for that PDCA. Users selectively place cards into independent, saved logical trees/canvases. A logical-only node is not shown in PDCA unless the user explicitly selects it for publication. Users may mark or strike through content locally as part of analysis.
- Proposed design: Reference shared nodes by stable identity instead of copying their content. Keep layout, edges and analysis-specific annotations local to each canvas. Support local node creation, multiple named canvases, reopen/review, and deliberate Add to PDCA with preview and category mapping. A published node should become available in the PDCA pool without creating duplicate action counts. Do not automatically publish logical edges or all local nodes.
- Candidate thinking vocabulary for refinement: Problem, Fact/Correction, Hypothesis, Evidence, Possible/Confirmed Cause and Preventive/Corrective Action. Evaluate reusing existing types, Action purpose, hypothesis assessment and optional evidence-relationship labels rather than introducing redundant categories or mandatory workflows. A completed action, confirmed cause and verified effectiveness are distinct.
- Impact/risk: Potentially high; shared-node ownership, graph persistence, concurrency, category change, history, Trash/Restore, export, action metrics, compatibility and backup/recovery. Reuse the existing Canvas Engine where feasible; no architectural choice or migration is authorized.
- Refinement questions: exact shared edit vs local annotation behavior; live source changes vs historical review/snapshot needs; local strike-through meaning and granularity (proposed Used vs Excluded, without mutating source content); supported node/edge types; publish mapping, duplication, deletion/restore and access behavior; whether local Action nodes participate in metrics and at what point.

Provisional acceptance seeds (not scope freeze):
- AC-BL004-01: One PDCA supports multiple independently saved and reopenable Logical Canvases; each can access that PDCA's eligible Node Pool and select only the cards needed.
- AC-BL004-02: A shared Fact references the same underlying identity/content across canvases; per-canvas layout, relationships and markings do not alter other canvases or PDCA. Source changes are traceable and do not silently overwrite local analysis.
- AC-BL004-03: Logical-only nodes remain absent from PDCA until deliberate publication; preview and explicit selection prevent unintended changes, duplicate nodes/action metrics and automatic edge propagation.
- AC-BL004-04: Preserve existing PDCA behavior, identities, source evidence, access/session controls, history, concurrency and recovery, including defined handling of missing/trashed/restored sources.
- AC-BL004-05: Do not automatically designate an unverified hypothesis as a confirmed cause or an action's completion as evidence of effectiveness.

### BL-005 — Independent Why-Why Analysis (WWA) Module

- Category: Feature / Optional analysis module | Proposed priority: P2 | Status: PROPOSED | Intake: 2026-12-19 | Refinement: Pending
- Owner concept: Offer Why-Why Analysis as a separate, voluntary node-based module for users who prefer it. WWA records are independent; do not source, synchronize or automatically exchange their analysis data with PDCA or Logical Thinking. Do not promote WWA as the mandatory/default problem-solving method.
- Proposed design: Problem and branching Why nodes, evidence/notes, possible causes and measures; users may choose depth without a forced five-level sequence, save/reopen and export their own analysis. Existing canvas/persistence/history mechanisms are candidates for reuse without sharing analysis records.
- Impact/risk: New module navigation and record type; persistence, evidence attachments, graph rules, history, export and recovery compatibility require review.
- Refinement questions: minimum node types, allowed branching/relationships, evidence and cause assessment, lifecycle, navigation and export scope; determine which generic engine capabilities can be reused without integrating WWA data.

Provisional acceptance seeds (not scope freeze):
- AC-BL005-01: Users can voluntarily create a WWA record from scratch, branch Why paths and save/reopen it without forced five-level depth.
- AC-BL005-02: WWA does not import, synchronize or automatically publish nodes from/to PDCA or Logical Thinking; WWA analyses remain independent.
- AC-BL005-03: Users can record evidence and possible causes/measures; the final Why is not automatically designated a verified root cause.
- AC-BL005-04: Preserve existing PDCA functionality and applicable access, persistence, history and recovery controls; WWA is not a required step for users of the other modules.

### BL-006 — AI-Ready Analysis Export

- Category: Feature / Export & workflow | Proposed priority: P1 | Status: PROPOSED | Intake: 2026-12-19 | Refinement: Pending
- Need: Let users carry saved problem-solving context into an AI tool of their choice for additional reasoning without requiring a built-in AI service.
- Owner concept: Copy Mermaid to the clipboard as a text-only representation of the graph; images cannot be included in this text export.
- Proposed initial candidates: Copy Mermaid and Copy AI Context (human-readable structured text/Markdown). Include selected saved node content, stable references, graph relationships, relevant recorded statuses, analysis scope and evidence limitations. Optional prompt presets (critical thinking, root-cause challenge, evidence gap, countermeasure review, summary, Yokoten review) and Mermaid appendix. Consider a downloadable Markdown file and reuse of the existing JSON export later; explicitly selected evidence/image package is a future candidate, not initial scope.
- Privacy/authority boundary: User-controlled preview and selection before clipboard/file export; clearly state that text-only export omits images and does not verify linked documents. No automatic upload, AI API integration, provider selection, API key or new AI service. Exclude confidential/identifying fields where appropriate and remind users to use only authorized external tools/data under applicable factory policy; never treat an export as permission to disclose data.
- Impact/risk: Mainly export serialization, UI and data selection; preserve existing PDF/Excel/JSON behavior, access and record boundaries. Mermaid escaping, graph completeness, Thai/English Unicode, and correct handling of unverified/omitted evidence require testing. Applicability to Logical Thinking and WWA depends on their separate approved scope; PDCA export need not wait for either module.
- Refinement questions: minimum fields and export format, selection/sanitization defaults, handling of local marks and unplaced cards, clipboard size and unsupported content, preset wording, optional image metadata, existing JSON reuse.

Provisional acceptance seeds (not scope freeze):
- AC-BL006-01: Copy Mermaid produces readable, syntactically valid text for the selected saved graph, preserving meaningful node identities and connections without including binary images.
- AC-BL006-02: Copy AI Context contains the selected saved facts, hypotheses, relationships, actions, statuses and source limitations in a readable structured form, without inventing evidence or misrepresenting hypotheses as facts.
- AC-BL006-03: Preview and selection make the exported scope and omissions visible; exclude unauthorized records, trashed data and unsaved drafts by default, with no silent cross-module data inclusion.
- AC-BL006-04: Clipboard/file output is user-initiated only; do not upload to any external AI, embed credentials, or add a new service dependency. Clearly disclose omitted image evidence.
- AC-BL006-05: Existing exports and PDCA data remain intact; verify Thai/English text, special characters and relationship fidelity for approved scope.

## Shared scope — BL-004 / BL-005 / BL-006

Owner approved backlog intake on 2026-12-19 for future refinement only. All three items remain PROPOSED. Proposed priorities, acceptance seeds, technical approaches, sequencing and any optional enhancements require concept refinement and separate implementation approval. Do not add them to the currently authorized development scope or infer a release target. The suggested module architecture and shared identity model have not been verified in code or runtime. No source code, approved requirements, package or deployment changes are authorized by this intake.

## Revision history

| Version | Date | Change |
|---|---|---|
| V0.1 | 2026-12-16 | Initialize standalone backlog register; owner selected separate backlog branch. No implementation authorized. |
| V0.2 | 2026-12-16 | Owner-approved intake BL-001–003 as PROPOSED; exclude Canceled from Action Completion denominator and defer Last Updated. Record 25 item-specific and 8 shared proposed acceptance criteria. No implementation authorized. |
| V0.3 | 2026-12-19 | Owner-approved intake BL-004–006 as PROPOSED for future refinement (Logical Thinking Canvas & Shared Node Pool, independent WWA, AI-ready export). Preserve prior entries and decisions. No implementation authorized. |
