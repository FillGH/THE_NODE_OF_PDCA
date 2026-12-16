# THE NODE OF PDCA — Master Backlog V0.2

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

Total registered: 3.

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

## Revision history

| Version | Date | Change |
|---|---|---|
| V0.1 | 2026-12-16 | Initialize standalone backlog register; owner selected separate backlog branch. No implementation authorized. |
| V0.2 | 2026-12-16 | Owner-approved intake BL-001–003 as PROPOSED; exclude Canceled from Action Completion denominator and defer Last Updated. Record 25 item-specific and 8 shared proposed acceptance criteria. No implementation authorized. |
