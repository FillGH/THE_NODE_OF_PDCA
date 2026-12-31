# THE NODE OF PDCA — Project Definition

> **Engineering Source of Truth** · Starter Kit v0.3 origin · v0.5 project-specific governance accepted
> **Lifecycle stage: NV-EC01-RC3 engineering checks PASS · RC2 frozen · Owner UAT and Factory VERIFY pending** · **Requirements baseline: DEFINE v0.38 (Closure Patch; D-001–D-107)**
> Last updated: 2026-12-31 · Pilot 002 engineering CLOSED · Integration on hold.
> **Status legend:** Confirmed = owner agreed; Proposed = pending owner confirmation; Unknown = needs resolution.  
> **Historical decision (2026-11-05): DESIGN exploration was authorized before BUILD. BUILD 4 was subsequently accepted on 2026-11-10 for fictional data; Factory LAN, real data and deployment remain subject to distinct IT/Project Owner approvals.** Requirements D-001–D-107 and Closure-01–05 remain the approved product baseline.

## Current engineering checkpoint — NV-EC01

Use this checkpoint for development status. Earlier dated decisions describe their own baselines. The frozen `57c5486` product and reported IT installation retain their separate operational gates. NV-EC01 is a development identifier.

| Record | Authority and scope |
|---|---|
| Product | This file governs requirements, approved changes and gates. [AGENTS.md](AGENTS.md) governs execution. The current Owner work contract defines authorized actions within applicable policy. |
| Master Backlog V0.2 | `BACKLOG.md` on `backlog/next-version`, pinned at `753fabf3dbe189232955f2107ea6da1ca970d6dd`. Use that Git object for BL-001–003 and original AC. Remote freshness and sync were not checked for WP-M01. |
| [WP-00 Revision 1.0](design/NEXT_VERSION_WP00.md) | Accepted at `f45969ab45d8df39fbb18d9ff429c098a1b92730`, including the interaction baseline and AC mapping. See the 17 December decision below for D-092 and implementation limits. All 33 AC remain mandatory; full acceptance pending. |
| [WP-01 acceptance](design/NEXUS_PILOT_002_ACCEPTANCE.md) | Tested product `15f7568fde221c38b2e1ed10df06791978a9e47c`; Owner UAT 7/7 PASS. Automated: 76 PASS / 0 FAIL / 3 BLOCKED (DIRECT-06/07/12). [Closeout](design/NEXUS_PILOT_002_CLOSEOUT.md) indexes the measured performance baseline and local evidence. Preserve historical results. |
| WP-M01 acceptance | Owner accepted `aa0e0f93bce8b9bca708fce9ecac5c270e9f153d` on `docs/nv-ec01-kit-v05` from `pilot/nv-ec01-wp01` at `f6a9c85f3c50fa4fe6098f240a65956cbd0b563f`. Static migration 12/12 PASS, core coverage 8/8, AC preserved 33/33. |
| WP-02A | `FillGH/THE_NODE_OF_PDCA` · local `dev/nv-ec01-wp02` from the accepted migration. Product `b7c508d5dbd31b598d0a7e6706d0a2004f1ed548`; tested `fc77c4286317b0a859c33f0289ed69affc88f75a` (test fix only). WP-02B engineering verification complete; Lead changed to Claude Opus by Owner approval. Owner UAT 16/16 PASS. **WP-02 ACCEPTED** (engineering scope) at HEAD `0b9e0f76017b1cc139c8d11f8f1d6c30e3db65f0`. |
| WP-03A | Local `dev/nv-ec01-wp03` from accepted WP-02 HEAD `0b9e0f7`. Candidate `310ed3b445d411d8ab736423e3258a19625632a7` plus PROJECT-only handover. Static checks only. Next decision: WP-03B runtime authority and Q01-A. |
| WP-03B | **WP-03 ACCEPTED by Owner (2026-12-19)** in engineering scope. Tested `0389e7a152da8345c24c59cca0972b8792b9e454` (product identical to `310ed3b`). Owner UAT 14/14 PASS. The intermittent WP-02 `extended` step was subsequently corrected in the WP-04 harness (G2 PASS); the navigation behavior remains DEFER. |
| WP-04 | **ACCEPTED by Owner (2026-12-19)** in engineering scope. Tested `97034fcc5d32b37b14fb34988d7a29579bb8d369` (product identical to `310ed3b`). G2: all expected results PASS. U2: 27/27 PASS after Owner-approved amendment of the U-2 and U-9 literals; the original FAILs are kept. Navigation click dropped during edit-tab release: DEFER. AC-S05 performance accepted as measured. Next: WP-05 needs separate approval. |
| WP-05 | **ACCEPTED by Owner (2026-12-19)** in engineering scope. **NV-EC01-RC1** = source `c3ff60ce041e17e67e2886bbb959905a5cc71c0b` (tag `nv-ec01-rc1`, object `277fa65`). CI runs `50499316576` and `50499316595` success. Official `PDCA.zip` sha256 `153426be8d236d45f59d903156f502a3ce0a813b0fe0a92079af559601907f58`; evidence `D:\Nexus-WP05\CI`. Next: IT handover per the WP-05 checklist. Release, merge, deployment and the formal version need separate Owner/IT decisions. |
| DOC-01 | Owner-approved (2026-12-20). Branch `dev/nv-ec01-doc01`. Tested `975339b` (Sandbox P3: 95 PASS, 3 skipped, 0 FAIL; D-12 PASS). Subagent review done in an isolated worktree: findings 1-3 and 5 FIX, 4 subsequently closed in RC2 CI. Cross-process part of 3 DEFER. RC2 followed under separate authority. |
| RC2 | **ACCEPTED by Owner (2026-12-20)** in engineering scope; **replaces RC1 for the IT handover**. NV-EC01-RC2 = tag `nv-ec01-rc2` (object `71c3086`) → `8d0b4ba`. CI regression `50575241824` and prebuilt `50575241844` (attempt 2) success. `PDCA.zip` `a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e`. Next: IT operational acceptance. No merge, release or deployment. |
| FIX-01 | Local `dev/nv-ec01-fix01` from `b80d870`. Tested `7db158c`: F1–F6 PASS in engineering scope, 133 PASS / 0 FAIL / 3 BLOCKED. [Review and evidence](design/qa/NV_EC01_FIX01.md). Owner acceptance pending. RC2 unchanged; use the separate [RC2 erratum](docs/it/RC2-erratum.html) with the corrected guides. |
| RC3 | **Ready for Owner UAT** · `dev/nv-ec01-rc3` from `e8fdf30`. Tag `nv-ec01-rc3` → `935946e`. Both Windows workflows passed on attempt 1. [Delivery identity and results](#rc3-verification) · Keep the original ZIP. Owner acceptance, both STOP/GO gates, release, deployment and merge remain pending. |

**Security and authority.** G-01 provider substitution FAIL / OPEN; G-02 provider authorization and G-03 worker technical enforcement both UNCONFIRMED / OPEN. The Free provider suspension remains in effect for all project information. Verify the exact approved provider, model, role, effective permissions, data and destination for each operation. Keep restricted evidence in approved local storage. Migration grants no additional processing or delegation authority.

**Runtime.** Stage A remains 19 PASS / 2 FAIL / 1 NOT TESTED. A02 PASS in Sandbox scope only; Q01-B PASS for tested clipboard cases only. Q01-A Protected Client FAIL. Risk decisions are per work package (see WP-01, WP-02B, WP-03B, WP-04, WP-05, DOC-01, FIX-01 and RC3 records); none transfers to new work. For reuse, check the pinned runner, dependencies, restrictions and evidence against the intended workload per AGENTS §3. Preserve synthetic-only inputs, read-only snapshots, loopback-only networking, disabled redirection, no repository mapping and an initially empty evidence-only output for that profile. Requalify affected controls or hold. Factory, real data and recovery gates remain separate.

## 1. Problem

**Confirmed — Operational problem statement**

Today, PDCA is primarily documented in Excel. One problem may contain many Facts, Assumptions/Hypotheses, Actions, Results, dates, and PICs, with numerous bullet points stored in single cells on the same row. For example, one problem can have 10 facts, 5 hypotheses, and 20 actions with different relationships. Excel's row/cell presentation makes the many-to-many reasoning and work relationships hard to see and maintain.

Consequences:
- Difficult to establish which fact supports which hypothesis, which action tests which hypothesis, and which result belongs to which action.
- Difficult to trace reasoning **backward** from a result to the action, hypothesis, facts, and original problem.
- Individual actions, PICs, dates, and outcomes are hard to follow when recorded inside long multi-item cells.
- As PDCA cases grow, reading, communicating, tracking, and carrying learning forward becomes difficult.

**Problem to solve:** Structure PDCA as individually traceable, freely linkable information rather than many unrelated bullet items inside a spreadsheet row.

## 2. Desired Outcome / Success Criteria

**Confirmed — Desired outcome**

A single, easy-to-use **factory-wide web-based PDCA platform** with one common method across departments. Users can connect Problem → Fact → Assumption/Hypothesis → Action → Status & Result → Measures to be implemented freely (many-to-many), including backward reasoning, images, document links, action follow-up, centralized persistent records, and simultaneous collaboration.

**Success criteria — mixed confirmation:** SC-04 numerical thresholds are **Confirmed** (D-010/D-012/D-054); SC-01–SC-03 and SC-05–SC-08 describe expected outcomes/evidence to validate during Pilot. No extra quantitative value/time-savings gates have been approved.

- **SC-01 — Traceability:** A user can follow a Result back through its related Action(s), Hypothesis/Hypotheses, Fact(s), and Problem where those links have been entered.
- **SC-02 — Item-level tracking:** Users can distinguish individual Actions and their PIC, dates, and status/result without reading an entire Excel-style cell.
- **SC-03 — Same standard:** Pilot users follow the same seven categories regardless of their department.
- **SC-04 — Ease of use (confirmed D-010, D-012):** At least **80% of first-time pilot users overall AND at least 80% in EACH participating department** complete agreed essential tasks **without assistance**, and the **overall average ease-of-use rating is at least 4/5**, using a standard web browser. Department-specific satisfaction thresholds have not been agreed.
- **SC-05 — Visual evidence:** Users can associate images and document references with the applicable PDCA content.
- **SC-06 — Central record:** Authorized factory personnel can retrieve the same saved PDCA from separate devices/sessions.
- **SC-07 — Collaboration:** Multiple authorized users can view and edit the same PDCA, without unreported loss of one another's changes.
- **SC-08 — Pilot-to-scale:** A pilot provides evidence of value and material issues before expansion to the wider factory.

**Confirmed — Pilot success policy: Functional Excellence + Practical Usability (Decision D-009).** Expansion requires every *agreed mandatory functional/data/safety gate* to PASS and the *agreed ease-of-use criteria* to be met. Minor non-blocking defects may be carried forward only when documented and explicitly accepted by the project owner; critical failures, silent loss of work, or unresolved issues that prevent core PDCA tasks cannot count as a PASS. A functional demo alone is insufficient.

**Confirmed — Usability thresholds and aggregation (D-010, D-011, D-012):** First-time users' independent essential-task completion must be **≥80% overall AND ≥80% within every participating department**. Mean ease-of-use rating must be **≥4/5 overall**; no separate department-level rating threshold has been approved. At least **5 first-time pilot testers per department** are required. The per-person success rule is now confirmed (D-054): **100% of designated critical tasks plus ≥80% of all standard tasks**, without assistance. Critical-task *types* are now confirmed (D-055): create/edit/link Node, successful Auto-save, and trace from Result back to Problem. Exact checklist, scripts, survey wording and complete Pilot protocol still require approval. Timing and efficiency improvements versus Excel are separate proposed measures; no time-savings target is approved.

**Unknown:** Exact standardized task checklist and scripts for the agreed critical activities (D-055), survey wording/scale, final participant count above the minimum, detailed Hard Gate evidence and remaining operational execution details for plant-wide rollout. Official Pilot duration is three working days (D-056), with one real case per department (D-057). Participant scoring (D-054), usability thresholds and overall/per-department aggregation (D-010–D-012) are confirmed. Final GO authority, failure retest discretion, voluntary rollout and no project-level PDCA owner are confirmed (D-070–D-073).

## 3. Users / Stakeholders

- **Confirmed — Eligible users:** Internal factory personnel only.
- **Confirmed — Pilot group:** Cutting & Packing plus **1–2 additional factory departments** before wider rollout. The other departments and participants are not yet selected.
- **Confirmed — Pilot usability sample (D-011):** At least **5 first-time users per department**. A two-department pilot therefore requires at least 10 testers; a three-department pilot at least 15. Testers should represent actual intended internal users. This is a minimum, not a maximum or a statistical representativeness claim.
- **Confirmed — Collaboration:** Any authorized user can view, create, and edit PDCA records of any department; no department-specific edit restriction.
- **Confirmed — PIC / Owner field:** Indicates responsibility for an activity; does not grant exclusive editing rights.
- **Confirmed — Pilot display-name identification (D-032):** Participants type their own display name without a password or Microsoft Account. The name is displayed during collaboration and in revision history, but it is self-declared, not verified identity. Internal-only access must be enforced separately.
- **Confirmed — Scope is one PDCA at a time for Node linking (D-041):** Users may connect Nodes freely only when both Nodes belong to the same PDCA. No direct links between separate PDCA projects in the initial scope.
- **Confirmed — Pilot device baseline (D-052):** Desktop web browsers only, targeting Full HD **1920 × 1080** pixels at **16:9**; Mobile and Tablet interfaces are excluded from the initial Pilot scope.
- **Confirmed — Performance case (D-058):** Validate approximately 200 Nodes per PDCA (not a hard product maximum), including their relationships, while roughly ten users can work on the same PDCA concurrently (D-024/D-025).
- **Confirmed — Directed PDCA links (D-060):** Within one PDCA, each Node link has a source and target. An arrow indicates direction, and users can inspect/traverse links in either direction for reasoning. Link-type taxonomy is not required for Pilot.
- **Confirmed — Link change history (D-061):** Track creation/removal of links, with the participant's entered display name and timestamp, and allow restoration of mistakenly removed links, respecting currently existing Node endpoints and current graph rules. Names are self-declared, not authenticated (D-032).
- **Confirmed — Circular relationships (D-062):** Link cycles are permitted without a special warning, and graph traversal must avoid infinite looping.
- **Confirmed — Concurrent link editing (D-063):** Multiple users can add/remove links in the same PDCA simultaneously; conflicts must not silently discard another user's link changes, and completed updates propagate automatically to collaborators.
- **Confirmed — Unique directed links (D-064):** At most one active directed link from a given source Node A to target Node B (A → B); the reverse link (B → A) is a distinct allowed relationship. Creating duplicate A → B must not produce a second active link, including on concurrent creation.
- **Confirmed — Pilot mandatory functional/data-safety gates (D-065):** Official Pilot must demonstrate *all accepted in-scope functionality* works, correct Node/link persistence, no silent lost or overwritten data under concurrent work, verified backup/restore of the full saved dataset, and access restricted to authorized internal factory users. These gates are mandatory in addition to existing novice usability rules (D-009–D-012, D-054). The ~200-Node/10-editor scenario remains a required workload check (D-058), but **no separate numerical performance threshold is an additional Hard Gate** at this time; specific acceptance test scripts remain to be finalized.
- **Confirmed — Factory LAN access boundary (D-066):** For initial Pilot, restrict access to authorized factory desktop computers connected through the *internal factory LAN*. Do not provide direct Internet access or Company VPN remote access in Pilot. Being on the LAN by itself must **not** grant unrestricted access; the system must apply appropriate independent network/host authorization controls, since display names are not authenticated (D-032). Concrete controls and IT permissions are deferred.
- **Confirmed — Primary and backup system administrators (D-067):** Assign a primary administrator and at least one alternate/backup administrator for Host operation, backup, recovery and application maintenance. **This explicitly supersedes the earlier tentative selection of IT as sole administrator**; IT may advise/support and its security/hosting approval remains necessary, but is not automatically assigned sole operational ownership. Names, roles, handover process and IT coordination are pending.
- **Confirmed — Four-hour RPO (D-068):** Set **Recovery Point Objective ≤4 hours** for a recoverable system failure when a valid, accessible backup remains available. The automated on-Host backup schedule and consistency safeguards must be designed and checked to meet this recovery-loss bound. This **cannot guarantee recovery** after loss of all Host storage and backups (D-046). Exact backup/retention implementation and testing are still pending.
- **Confirmed — One-working-day RTO (D-069):** Set **Recovery Time Objective ≤1 working day** for a recoverable service failure with usable backup and functioning/replacement infrastructure available. This is an objective to be validated against the actual primary/alternate admin availability, host constraints and restore method; it does **not** promise service recovery after total Host destruction without infrastructure or backup.
- **Confirmed — Final Pilot GO/REFINE/NO-GO authority (D-070):** The user as **Project Owner** personally makes the final decision whether to expand THE NODE OF PDCA after Pilot. The owner's GO decision must be grounded in passed Hard Gates and usability acceptance (D-009/D-065), and company-required IT/security/infrastructure approvals are separate prerequisites, not substituted by owner approval. No additional multi-party product GO committee is required.
- **Confirmed — Failure remediation and retesting policy (D-071):** If Pilot fails, the Project Owner decides case by case whether to rerun the complete three-working-day Pilot or perform targeted retests of affected functionality plus appropriate regression checks. **Failed, untested or invalidated mandatory Hard Gates cannot be waived or counted as passed**; evidence is required to confirm every impacted mandatory requirement again before GO.
- **Confirmed — Voluntary factory-wide adoption after approval (D-072):** Once Pilot has passed and the Project Owner declares GO, make the service available to **all authorized factory departments** without mandatory adoption, staged departmental rollout order or required adoption dates. Existing factory-LAN-only, internal-user and desktop restrictions remain in force until separately changed.
- **Confirmed — No required per-PDCA project Owner (D-073):** Creating, editing or continuing a PDCA does **not** require appointing a record/project-level Owner or project approval. All authorized internal factory users retain shared edit access (D-004). This does **not** remove action-level PIC/assigned responsibility fields (R-03), the system administrators (D-067), or the overall Project Owner (D-070).
- **Confirmed — No inactivity-based archive or deletion (D-074):** Retain and make inactive PDCA records searchable/accessible indefinitely while the applicable data and Host remain available, **without automatic Archive or inactivity-triggered deletion/reminders**. A PDCA remains editable as before (D-043). Explicit user-initiated deletion follows the existing seven-day PDCA Trash/automatic purge rules (D-044), not an idle-time policy.
- **Confirmed — Empty PDCA records permitted (D-075):** Users may create and save an entirely empty PDCA, with no Problem Node or any other Node required at creation or save time. Nodes and relationships may be added later; the existing no-Template/no-PDCA-Duplicate rule (D-048) still applies.
- **Confirmed — Free Node reclassification (D-076):** An existing Node may change freely among the seven fixed Node categories, without a mandatory confirmation dialog, a replacement Node, loss of its contents, images, document references, editing history, or existing links. The change must respect the existing same-Node edit protection and automatic persistence, with other viewers seeing the saved category.
- **Confirmed — Standalone/unconnected Nodes (D-077):** A Node may be created and kept with zero links, indefinitely, without warnings or forced linking. The user may attach, revise or remove its links at any time within the original PDCA.
- **Confirmed — No cross-PDCA Node transfer or duplication (D-078):** Initial scope includes **neither moving nor copying a Node between PDCA projects**. To reuse such material, a user manually creates a new Node in the other PDCA; no automatic cross-PDCA relationship or history transfer occurs. Existing within-PDCA link boundaries (D-041) remain unchanged.
- **Confirmed — Node category-change audit trail and revert (D-079):** Save category-change events with the previous category, next category, self-entered display name and timestamp. Users may revert to a formerly recorded category without losing the Node's current content, attachments or existing edges. Reverting is itself recorded as a new change, preserving earlier events. The display name is not authenticated (D-032). Category change history is confirmed in addition to existing Node text versioning (D-033/D-034); specific history storage/retention mechanics remain DESIGN/data-governance details.
- **Confirmed — Search across PDCA titles and Node text (D-080):** Provide one simple search that finds both matching PDCA titles and matching textual Node contents across the PDCA records the user may access. Results identify the containing PDCA and matching Node where relevant, and let the user open that result in the application without requiring advanced search filters.
- **Confirmed — No sharing/permalink feature (D-081):** Do not implement a dedicated Copy Link/Share PDCA/Share Node workflow or a Node-specific deep-link route in the initial scope. Users find and open PDCA/Node information through the application's primary search/navigation. This does not forbid ordinary internal hyperlinks inside Node content to other documents (D-022/D-023) or standard browser navigation where technically unavoidable.
- **Confirmed — Required name but duplicate PDCA titles allowed (D-082):** Every saved PDCA must have a non-empty display name/title. Multiple separate PDCAs may use the **same name**; assign each PDCA a persistent **unique internal ID** so their Nodes, links, images and history cannot be mixed up. A blank PDCA remains allowed (D-075) in the sense of **zero Nodes**, not a missing title.
- **Confirmed — PDCA title can be freely edited (D-083):** Any authorized PDCA editor may change its name at any time without requiring a special confirmation or mandatory rename history. Renaming must not change its internal unique ID or damage/alter its Nodes, attachments, relationships or stored records. A separate rename audit trail is not required by this decision.
- **Confirmed — No department field/group on PDCA (D-084):** PDCA records are part of one shared factory-wide collection and **do not require or expose a PDCA-department assignment, department list or department-based grouping** for Pilot. Editing access stays independent of department (D-004); department affiliation of **Pilot participants and real-work test scenarios** remains recorded in the test protocol for the confirmed per-department success checks (D-011/D-012/D-057). No automatic linkage from test participant's department to PDCA metadata is implied.
- **Confirmed — Optional structured Action PIC and Due Date (D-085):** Each Action Node provides distinct PIC and Due Date fields for tracking, **both optional**; an Action can be created/saved with text alone and assigned PIC/Due Date later. They remain separate from the main Node text and do not establish exclusive edit rights. No new required validation beyond the general Node requirements is implied.
- **Confirmed — Built-in Action Status (D-086):** Each Action Node has its own editable, structured Status field for tracking, independent of the existing **Status & Result** Node category. Changing Action Status does not require creating or connecting a Status & Result Node, which may still capture results/evidence separately.
- **Confirmed — Exactly five standard Action Status values (D-087, default D-093):** The fixed set is **Not Started, In Progress, Completed, Canceled, Blocked**. Canceled is distinct from Blocked; Blocked means an obstacle remains and is not equivalent to completion or cancellation. Users select from these five values rather than typing arbitrary statuses. **New Actions default to Not Started** (D-093); any forced transition order remains unapproved.
- **Confirmed — Completed without mandatory result (D-088):** A user may set an Action's status to **Completed** immediately, without needing to fill a result-summary field or create/connect a Status & Result Node or evidence. Users may record resulting observations and attachments later. This does not remove the requirement to preserve existing fields/data.
- **Confirmed — Action Status history for every change (D-089):** For each saved change of Action Status, store the preceding and next status, the participant's self-entered display name and the timestamp. Make status history reviewable. No dedicated one-click historical status restoration is required; users may update the current status normally and that new change is recorded. Entered names are not verified identities (D-032). Lifetime retention is confirmed by D-097; collision mechanics remain open.
- **Confirmed — Calculated Overdue indication (D-090):** For an Action with a Due Date that has passed, show Overdue when its current Status is anything **other than Completed or Canceled** (including Blocked). Overdue is a derived indication **not a sixth Action Status**, must not overwrite its existing Status, and must not create notifications/reminders. An Action with no Due Date cannot be Overdue; date-boundary details are specified by D-091.
- **Confirmed — Date-only Action deadline (D-091):** Due Date records a **calendar date only**, with no due time-of-day. It is due through the end of that date in the factory's local date context, and becomes overdue **from the following local calendar day** if still eligible under D-090. No separate time entry is required.
- **Confirmed — Per-PDCA Action Overview (D-092):** Provide a convenient Action Overview **inside each individual PDCA**, listing its own Actions with their Status, completion/open work, and Overdue indications. Do not add a factory-wide consolidated cross-PDCA Action dashboard in the initial scope. All authorized PDCA collaborators may view its Overview.
- **Confirmed — Default Action Status Not Started (D-093):** Each newly created Action Node begins with **Not Started** as its saved Status without requiring manual selection. Users may change it later among the five approved statuses (D-087).
- **Confirmed — One optional primary PIC name (D-094):** Action has **one** optional primary PIC, represented as a simple text field rather than a structured multi-person list. Additional contributors may be described in the ordinary Action text, without a mandatory co-owner field; this does not impose a PDCA-level Owner (D-073).
- **Confirmed — Due Date change history (D-095):** Whenever the Due Date is changed, record **old date, new date, the participant's self-entered display name, and timestamp**, including setting/clearing an optional date where applicable. Review past edits without requiring a reason for the change. This is in addition to Action Status change history (D-089). Display names are unverified (D-032); retention for the record lifetime is confirmed by D-097; technical implementation remains open.
- **Confirmed — Simple non-Action Nodes (D-096):** For the six Node categories other than Action, use common title/name and free-text content, with optional attached images and external document links; do not require type-specific structured fields. Action's distinct PIC, Due Date and Status rules remain.
- **Confirmed — History retained for record lifetime (D-097):** Retain approved Node text revisions, Node-category changes, directed-link create/delete events, Action Status changes and Action Due Date changes for as long as the owning Node/PDCA remains retained, including seven-day recoverable Trash. No automatic 1-/3-year history expiry. On final permanent deletion remove that record's live application history. Retained backup snapshots are subject to a separately confirmed 30-day backup retention policy (D-106), with IT handling of deleted records still open; no special image deletion audit is implied.
- **Confirmed — Images can be added/removed without separate audit (D-098):** Authorized editors may add or remove individual Node image attachments without separately recording a per-image add/remove audit event and without a dedicated image-level restore feature; other attached images, Node content, graph edges and already confirmed histories remain intact. Existing Node/PDCA Trash and whole-system backup still apply.
- **Confirmed — PDF + Excel + JSON exports (D-099):** Support the already approved hybrid graph-plus-details PDF report, structured tabular Excel export, and machine-readable JSON export for a PDCA. Markdown is not mandatory in initial scope. None of these formats substitutes for the automatic full-system Backup/Restore.
- **Confirmed — Export one selected PDCA only (D-100):** Each user-facing export contains exactly one selected PDCA's records; no multi-PDCA batch, combined export or factory-wide database export is required. The separate system-wide backup remains unchanged.
- **Confirmed — JSON includes current graph + retained histories; image references only (D-101):** For a single PDCA, JSON includes current PDCA identity/title, Node IDs/categories/text, Action PIC/Due Date/Status, directed edges, source-document hyperlinks and retained approved text/category/link/Action-status/Action-due-date histories. Image attachments appear only as references/metadata, not embedded binary images; the JSON may not provide accessible photos outside the host. No JSON Import, Restore or ZIP-with-images feature is approved. Schema and trashed-data inclusion remain future implementation questions.
- **Confirmed — Preserve hidden Action fields on category changes (D-102):** When a Node is reclassified from Action to another type, preserve but hide its Action-specific PIC, Due Date and Status. If reclassified back to Action, show those retained values, rather than reset or clear them. Preserve the existing Node ID, contents, images, document links, graph relationships and all agreed histories.
- **Confirmed — Excel export: Nodes and Relationships (D-103):** Per-PDCA Excel export has two worksheets: Nodes and Relationships. Nodes lists Node ID, category, text and applicable Action PIC/Due Date/Status; Relationships lists existing directed Source → Target Node links with stable IDs. History worksheets are not required in Excel; approved saved histories remain available in JSON (D-101).
- **Confirmed — Freely reopen Completed/Canceled Actions (D-104):** An Action in Completed or Canceled may be changed back to another of the five approved statuses (including Not Started, In Progress or Blocked) without a mandatory reason or approval. Log each change in existing Status History (D-089/D-097). Recompute Overdue based on Due Date and new current Status (D-090/D-091).
- **Confirmed — Disallow A-to-A self-link (D-105):** Do not allow a directed relationship from a Node to itself (A → A). Directed cycles involving two or more different Nodes remain allowed (A → B → A), following D-062. Apply to edge creation, recovery and saved/exported active graph structure while maintaining single-edge-per-ordered-pair rule (D-064).
- **Confirmed — Rolling thirty-day Host-only backup retention (D-106):** Maintain automated full-dataset backup snapshots on the Host for a rolling 30-day retention window and remove older snapshots according to the retention procedure. Preserve adequate and valid restore points to achieve the approved recoverable RPO ≤4 hours and RTO ≤1 working day (D-068/D-069). Validate Host storage capacity and backup integrity; failure must not be silent. Whole Host data/storage destruction remains an accepted unrecoverable risk (D-046). In-app Node/PDCA Trash recovery remains seven days, not 30 days; backup copies of purged data may survive within the 30-day backup window pending company IT erasure policy. The accepted cadence and Restore design are in §7. Verify capacity and the controls for live operation with IT.
- **Confirmed — Every authorized internal user may export (D-107):** Any independently authorized internal factory user who may access a PDCA can export that PDCA as PDF, Excel or JSON. No export-only administrator permission or file-format tier is required. User-entered display names are not authentication; the factory LAN/application access boundary and company information security obligations still control who may use the system. Export remains per single PDCA (D-100) with JSON image references only (D-101).
- **Intended future audience:** Personnel across the entire factory.
- **Unknown:** Which 1–2 additional departments participate, actual tester names/roles and any additional users beyond the 5-per-department minimum, definition of internal personnel for contractor cases, identity of required IT/security/infrastructure approvers, and formal GO evidence/report format. The overall Project Owner is already the sole final product GO decision-maker (D-070).

## 4. Constraints

**Confirmed**
- Browser-based web usage; ease of use for staff accustomed to everyday web applications.
- One common PDCA categorization and principle across departments.
- A central persistent record, image support, and simultaneous multi-user operation.
- Pilot-first rollout before opening use across the entire factory, starting with Cutting & Packing and 1–2 other departments.
- Authorized access limited to internal factory personnel; sharing does not imply public access.
- **Product delivery strategy (D-013):** Develop THE NODE OF PDCA as a purpose-built application for the factory's needs. **Do not purchase/adopt a new off-the-shelf PDCA/QMS/whiteboard product as the core solution.** Existing market products may inform benchmarking and UX/functional requirements, not replace the planned custom product.
- **Open-source policy (D-014, confirmed):** Existing open-source libraries and frameworks may be used to develop the custom application, subject to license compliance and compatibility with private internal company use. No specific library, framework, architecture, or license is approved yet.
- **Internal-only operation (D-014, confirmed):** The finished application is for authorized internal company use only, not public distribution or external customers. The deployment/access design must enforce that boundary; whether the system is hosted on-premises or in an approved private environment is not yet selected.
- **Host availability (D-015, clarified by D-029):** Temporary downtime while the host computer is switched off is acceptable. No always-on availability or automatic failover is required. Previously saved PDCA data must remain accessible after service resumes. For the Pilot, editing pauses during LAN/host disconnection and users are warned; unsaved draft preservation is separate (D-030), **not full offline editing**.
- **Host restart (D-016):** When the host computer is powered on again, the application must become available automatically, without an operator manually starting the application. The mechanism is deferred to DESIGN.
- **Interim host (D-018):** The owner intends to use their currently available laptop as a temporary host for initial use/testing while it is powered on, before the planned shared local server is ready. This is an approved host preference/operating requirement, **not** evidence that the application is installed or running, that LAN reachability or company IT authorization has been verified, or permission to begin DESIGN/BUILD.
- **Host transition/data portability (D-019):** When moving THE NODE OF PDCA from the interim laptop to the planned local server, **all previously saved project data must move with it**, including text-based PDCA records, node/link relationships, attached images and references to supporting documents where applicable. Previously saved content and connections must remain accessible and intact after the move. Exact storage technology, transfer method, validation procedure, and handling of externally hosted document references are deferred to DESIGN; no migration has yet been performed.
- **Visual evidence expectations (D-020):** Images are primarily staff screenshots/screen captures and real workplace photos. An operational estimate is around **50 images for a single Problem/PDCA case across its constituent nodes**, **not** 50 images per node; this is not a hard cap, and per-node attachment counts are unrestricted at the DEFINE stage. Automatic image compression is acceptable provided evidence remains legible and usable. Exact upload size, storage quota, image format, and compression settings remain unspecified.
- **Node text expectations (D-021):** Text content within an individual Node is normally **a few short paragraphs**, not an essay or multi-page report. Approximately **10,000 characters per Node** is the owner's suggested upper guideline, **not yet a confirmed hard validation limit**; the final enforcement behavior, character-count definition, and treatment of larger records remain open for DESIGN/DEFINE clarification.
- **Document references by hyperlink only (D-022, clarified by D-023):** Do **not** upload or store copies of non-image documents (e.g., PDF, Excel, Word) in THE NODE OF PDCA. Nodes may store references to original documents in existing factory storage or to other relevant online information/data sources. Images remain in scope as stored evidence per D-020. Moving hosts must preserve saved hyperlinks, **not migrate external source files**. Factory systems include Microsoft services and LAN network folders; external internet URLs are also legitimate references. Users will copy/paste links and take responsibility for checking whether references are valid. No automatic link verification, crawling, source integration, or guarantee that a local network-file path launches from a browser is required in Pilot. Clicking a supported link should attempt to open/navigate to its destination; source access remains subject to permissions and network/browser capabilities. Specific protocol compatibility is a DESIGN/IT implementation check, **not a DEFINE blocker**.
- **Shared PDCA collaboration workload (D-024, clarified by D-025):** Cutting & Packing has approximately **10 participants** who may join a table meeting to review **the same PDCA page/case at the same time**. **All 10 may open the same PDCA from their own separate computers and actively edit it simultaneously during the Pilot (D-025).** Changes must not silently overwrite or erase another participant's work; simultaneous-edit correctness must be verified in Pilot. This estimate is **per PDCA case in a meeting**, **not** a factory-wide simultaneous-user cap. Live feedback is specified by D-026; same-node edit contention is addressed by the approved Node-level temporary lock in D-027. No specific synchronization technology, performance SLA, or implementation is approved.
- **Automatic live collaboration feedback (D-026):** User expects an experience resembling the factory's Microsoft Excel for the web: while approximately 10 users work in the same PDCA, each user sees **which Node another participant is currently editing** (e.g., editor identity/visible editing state) and sees **completed changes appear automatically on their own screen without manually refreshing**. Show sufficiently prompt feedback to support a live shared meeting. This does **not** imply that every unfinished keystroke must be broadcast, nor establish a millisecond latency SLA. The behavior for two users attempting to edit the exact same Node is addressed by the user-approved temporary per-Node edit lock (D-027); no specific implementation/library is chosen.
- **Temporary Node-level edit protection (D-027):** For Pilot, multiple users may edit **different Nodes in one PDCA simultaneously**. When an authorized user begins editing a particular Node, only that user may change that Node until the edit session ends; others can still **view** it and see **who is editing** but cannot edit the same Node concurrently. On finishing/leaving the edit session, release the temporary restriction while respecting the automatic-saving state (D-028) and show completed changes to all open users automatically (D-026). If the editor disconnects or abandons the session, the lock must eventually be released without an indefinite block and without silently losing **saved** work. Unsaved draft preservation and recovery on reconnect are specified in D-030; exact Node-lock expiry/disconnect thresholds remain undecided. This is a **user-approved behavioral requirement**, not a choice of database, lock algorithm, or technology.
- **Excel-for-the-web-like automatic saving (D-028):** Edits to Node content/fields must be saved automatically during the editing workflow, without requiring a manual Save action. Users should be able to distinguish when changes are **saving**, **successfully saved**, or **not successfully saved**; failures or disconnection must not be falsely shown as saved. Once saved, changes become visible to other connected users automatically (D-026). Save interval, latency target, retry policy and storage mechanism remain unselected; offline editing during disconnection is **not** supported for Pilot (D-029), while unsaved drafts are protected and reviewed on reconnection (D-030). Do not treat Excel-web analogy as requiring any particular implementation.
- **LAN disconnection behavior (D-029):** During Pilot, show a clear connection-loss warning and **pause further editing** while factory LAN/host service cannot be reached. Existing successfully saved data stays intact. On reconnect, restore live access only after current state/permission and Node edit eligibility are checked; do not silently commit stale changes. This is an online-first requirement, not offline authoring.
- **Local unsaved-draft protection (D-030):** If LAN disconnects or Auto-save has not completed, retain the text the user already typed as a **temporary local draft on that device/browser** rather than silently losing it. After reconnection, check the user's editing rights and current Node lock/state, then **present the pending draft for the user to review and explicitly confirm before submitting it**. Do not automatically overwrite newer shared data. Exact duration, local storage mechanism, security restrictions, and recovery after full browser/device failure remain DESIGN/IT or subsequent DEFINE concerns; no guarantee of recovery from hardware failure is implied.
- **Multiple tabs on the same PDCA (D-031):** The same user may open one PDCA in multiple browser tabs for review; all tabs remain up to date automatically, but only **one active editing tab per collaboration Session per PDCA** is authorized to actively edit at a time. Other tabs remain view-only. The user can switch the designated editing tab after current Auto-save / unsaved-draft status is checked; if the editing tab closes/crashes, another tab can regain editing eligibility without losing successfully saved data. This is per-collaboration-Session/per-PDCA (Closure-03) and does **not** reduce the 10-person Pilot collaboration target.
- **Direct editing (BUILD 2 refinement of D-027/D-031):** Reading the Inspector and tabbing through fields do not reserve permission. Activating a field or an attachment action requests tab and Node permission and resumes at that control. Canvas changes request tab permission at the gesture threshold or when confirming a change. Wait for pending saves and attachments before releasing permissions. On an unresolved draft, keep the current view and require review. A same-Session handoff resumes only after the previous tab settles its work. Move the existing end-all-tabs action into the display-name menu as **เปลี่ยนผู้ใช้ / จบทุกแท็บ**. Keep the existing Session lifetime and draft protection. See [acceptance](design/qa/COLLABORATION_ACCEPTANCE.md).
- **Self-entered display name (D-032):** Pilot users enter a name with no password or Microsoft login. The entered name identifies who appears to be editing a Node and labels history entries, but is **not authenticated identity**. Authorized internal network/application access remains a separate prerequisite (D-005/D-014). Duplicate display names are permitted, and editing-tab coordination is based on a separate automatically generated collaboration Session ID, per the approved DEFINE Closure Patch. IT-approved network/app access controls remain unresolved.
- **Saved Node version history (D-033, supplemented by D-079):** Preserve previous saved Node text so users can inspect old versions together with the entered editor display name and change date/time. Separately record Node category reclassification (before/after, self-entered name, time) with category-only restoration (D-079). The entered name is self-reported, not verified identity. Record-lifetime retention of approved histories is confirmed by D-097; additional field histories remain undecided.
- **Restore previous Node version (D-034, distinct from category-only restore D-079):** Allow a user to restore an earlier saved **text** revision directly, without manual copying. A restore is recorded as a **new current version** and retains all prior history, including the formerly current version. Category change history/revert is separately required (D-079), and must not replace other current Node data merely to recover a category. Respect Node edit protection, Autosave, and live updates (D-027, D-028, D-026). Exact restoration UI and non-text fields beyond the confirmed category rule remain for later definition.
- **Operating window and shared-host intent (D-017):** THE NODE OF PDCA is expected to be available whenever its host computer is powered on; no fixed daily service schedule is required. The intended host is a **planned shared company LAN local server for Project Float Monitor and THE NODE OF PDCA**. This machine is **not yet confirmed set up or operational**. The owner plans to work with IT on its setup on 2026-11-05; feasibility, authorization, capacity, configuration compatibility, and impact on Float Monitor remain unverified. This is an operational constraint, not approval of a technology stack or deployment design.
- **Zero-spend constraint (D-014, confirmed):** Do not incur new software license fees, subscriptions, paid SaaS/API usage, paid hosting, or other new monetary charges for this project. Use no-fee components and existing company-approved resources only, subject to verification; a free tier with possible charges or restrictive limits must not be assumed to meet this requirement.

- **Recoverable Node deletion (D-035):** Deleting a Node moves it into **Trash (soft delete)** and hides it from the active PDCA, preserving its content and relationships for restoration during the recovery window.
- **Seven-day Trash retention (D-036):** A Node may be restored within **seven days of deletion**. **After seven days**, the system automatically deletes the Node permanently; restoration via Trash is no longer possible. Implementation scheduling and IT-approved handling of separately retained 30-day backup copies (D-106) and post-purge audit records remain for DESIGN.
- **Delete/restore permissions (D-037):** Every authorized internal user may soft-delete and restore eligible Nodes, consistent with open cross-department editing. Users cannot permanently delete before the seven-day period; expiry is automatic.
- **Non-cascading graph deletion (D-038):** Deleting a Node does not delete any other connected Node. Its edges are hidden in the active graph but preserved while in Trash; restoring the Node restores retained edges where their other endpoints are also active. Once the deleted Node is purged permanently, remove edges belonging to it while other Nodes and unrelated edges remain. Links to other trashed Nodes remain hidden until those endpoints return.
- **Mandatory delete confirmation (D-039):** Before soft delete, display the selected Node's name and the number of its relationships; provide Cancel and explicit Confirm, and state the seven-day restore window. Delete only after confirmation.
**Unknown**
- Hosting/network policies, access control independent of self-declared names, session lifecycle/shared-PC draft controls (DEFINE Closure Patch), implementation of approved change/audit histories (D-097), exact **image** upload limits and total storage capacity (despite the D-020 estimate), approved desktop-browser version and IT compatibility, **Node-lock expiry, autosave failure/retry, local draft retention/security, cross-tab edit handoff and full-browser-crash behavior (D-027–D-031), total factory-wide concurrent-user load**, availability, backup/recovery implementation under D-045/D-068/D-069/D-106, and corporate security approval.
- **Low-priority implementation check, not a DEFINE blocker (D-023):** Which pasted Microsoft service / LAN shared-folder / internet links browsers can launch, and how to present unsupported/unavailable destinations. User is responsible for link correctness; no automated verification or repair is required.
- Whether the owner's laptop can serve authorized LAN users (network reachability, firewall/security policy, available resources, company IT approval) as an interim host. The requirement to preserve and transfer saved PDCA data when changing hosts is confirmed (D-019); exact transfer method, integrity validation, backup/rollback, and treatment of externally linked documents remain to be defined.
- Whether the planned shared local-server computer for Project Float Monitor and THE NODE OF PDCA can be prepared with IT, without new spending, and whether external connectivity is allowed. A setup attempt with IT is planned for 2026-11-05; outcome, machine specifications, capacity, Float Monitor requirements, IT authorization, and deployment configuration remain unverified. No technical hosting design is approved.
- **Confirmed builder model:** Project Owner + AI Coding Agent (Closure-05). **Still unknown:** named Technical Maintainer and Primary/Backup Administrators, operation/support coverage, engineering capacity, and internal time/operational resource use. **Zero new monetary spending** is confirmed, but internal labor, existing hardware, electricity, storage, maintenance and opportunity costs still exist and must not be represented as zero total cost.
- Which open-source licenses satisfy company policy and any attribution, notice, redistribution or network-service obligations; license review is required before selecting dependencies.

**Confirmed focus for DEFINE (D-040):** Prioritize high-impact product/domain decisions. Standard, straightforward modern web-app UI/UX conventions and simple common interactions do not each require a separate owner decision; specifics are to be made and tested in DESIGN rather than treating them as already approved UI mockups.
## 5. Assumptions / Unknowns

### Assumptions (to validate)
- Separating information into distinct linked nodes will improve comprehension and action tracking versus the current Excel row/cell format.
- A common set of categories can cover PDCA use cases from different departments without forcing identical problem-solving paths.
- Pilot feedback will reveal usability issues before plant-wide rollout.

### Important unknowns
- Which additional 1–2 departments, pilot users (minimum 5 first-time testers per department, confirmed D-011), and representative PDCA cases will be selected; how to ensure cross-department representation.
- What proof is sufficient to declare pilot success and proceed to factory rollout.
- Exact PDF report composition/layout and usability task protocol, plus any additional image/document handling constraints. PDF export and hybrid visual-plus-detail content are confirmed (D-047/D-049); search, Node history/restoration and deletion are also confirmed (D-040, D-033–D-039, D-044).
- Which access/identity and data-governance rules are required by the factory.
- The builder model is already confirmed as Project Owner + AI Coding Agent (Closure-05). Still unknown: the named Technical Maintainer and Primary/Backup Administrators; practical operation/support coverage; which existing company resources can host the app without new expenditure; and internal labor, maintenance and delivery capacity.
- Which open-source licenses are compatible with internal-only company use and zero-fee operation; no library or framework has yet been selected.

## 6. Scope

### Confirmed product capabilities — intended end state
- [x] Seven categories only (no sub-types currently agreed): **Problem; Fact; Assumption / Hypothesis; Action; Status & Result; Measures to be implemented; Link to document**.
- [x] Free, many-to-many links between nodes across categories, including cross-stage and backward relationships.
- [x] **Within a single PDCA only**: nodes can link freely inside the same PDCA, including multiple Problem nodes. Direct cross-PDCA Node links are out of initial scope (D-041, D-042).
- [x] Separate, understandable items for reasons, actions, statuses/results, and measures.
- [x] Action follow-up by individual Action Node, with **separate optional PIC and Due Date**, and an editable structured Action Status field distinct from Status & Result Nodes (D-085/D-086).
- [x] Stored image evidence as supporting visual information; optional pasted hyperlinks to Microsoft services, LAN shared folders, other original factory documents, or external internet sources (no uploads/copies of non-image files; D-022, D-023).
- [x] Easy-to-use web interface for internal factory users.
- [x] Central, persistent PDCA database/shared records.
- [x] Simple search for **PDCA titles and contents of individual Nodes**, with matching results identifying PDCA and Node as applicable; no advanced filtering required for initial scope (D-040/D-080).
- [x] A PDCA may contain multiple Problem nodes; a single-Problem-per-PDCA rule is not required (D-042).
- [x] All PDCA projects remain editable without a mandatory project-level closure or Completed lock (D-043).
- [x] Whole-PDCA soft delete and recovery within seven days; thereafter automatic permanent purge including contained Nodes and relationships (D-044).
- [x] Automatically create restorable backups of the saved full PDCA dataset (including Node relationships, images and history); initial backups remain on the Host only (D-045, D-046).
- [x] Export a PDCA as PDF containing both its visual Node relationship network and a readable detailed section (D-047, D-049). Excel and JSON exports follow D-099/D-103, with one selected PDCA (D-100).
- [x] Start new PDCA projects from a blank project; no duplication or shared template feature for Pilot (D-048).
- [x] Concurrent collaboration on the same PDCA.
- [x] Common use across departments; open editing for authorized internal users.
- [x] Rollout in **Pilot → evaluate → expand factory-wide**, not an all-factory first release.
- [x] Pilot includes Cutting & Packing together with 1–2 additional departments; exact departments and participants pending.
- [x] Pilot usability sample includes at least 5 first-time users per participating department (D-011).
- [x] **Full-feature before official Pilot**: all agreed in-scope capabilities must be ready and preliminarily checked first; features explicitly excluded from scope remain excluded (D-050).
- [x] No import of old PDCA Excel data (manual copy/re-entry is acceptable), no one-time or continuous Excel import (D-051).
- [x] Desktop-only Pilot web application targeting **Full HD 1920 × 1080, 16:9**; Mobile and Tablet not required (D-052).
- [x] **Hybrid Pilot:** common standardized task-based tests plus separate real-work PDCA trials in participating departments (D-053).
- [x] Each individual passes standardized tasks only by completing **100% critical tasks and ≥80% total tasks** unassisted (D-054); overall and per-department pass rates remain ≥80% (D-010/D-012).
- [x] Designated critical Pilot task areas are Node create/edit/link, successful automatic saving, and backwards trace from Result to Problem (D-055).
- [x] Official Hybrid Pilot lasts **three working days**, including standardized tests and real departmental PDCA cases (D-056).
- [x] Use **one genuine PDCA project per participating department** during the real-case segment: two or three real projects across the already agreed two or three Pilot departments (D-057).
- [x] Target a **~200 Node/PDCA test workload** with approximately ten concurrent same-PDCA users; 200 is **not a maximum Node limit** (D-058).
- [x] Hybrid network layout: automatic graph arrangement and manual drag/position changes, with saved positions visible consistently across collaborating desktop users (D-059).
- [x] **Directed, untyped edges (D-060):** Show arrows representing source → target; support backward tracing and free within-PDCA directed connections.
- [x] **Link creation/deletion history and restore (D-061):** Show who (self-entered name) changed a link and when; allow mistakenly removed links to be restored if graph rules permit.
- [x] **Circular links allowed (D-062):** Nodes may participate in directed cycles; prevent endless traversal but do not warn or block solely for forming a cycle.
- [x] **Concurrent link modifications (D-063):** Multiple users can create/remove relationships in the same PDCA in parallel, without silent loss; broadcast saved changes.
- [x] **No duplicate same-direction edges (D-064):** One active A → B relationship per ordered Node pair, while B → A is allowed.
- [x] **Pilot mandatory Hard Gates** (D-065): all agreed in-scope functions work; correct Node/Link data, collaboration without silent loss, backup/restore, and authorized internal access. Performance load check remains, but no extra numerical performance Hard Gate is approved.
- [x] **Factory LAN Only (D-066):** no direct Internet or VPN access in Pilot; distinguish permitted machines/users from other LAN devices with independent controls.
- [x] **Primary + alternate administrator (D-067):** at least one primary and one backup owner of Hosting, Backups, Recovery and Maintenance; IT support/approval is separate, and actual people have not been appointed.
- [x] **RPO ≤4 hours (D-068)** when a usable Host-resident backup survives the incident; do not imply recovery from loss of the entire Host storage.
- [x] **RTO ≤1 working day (D-069)** when backup and necessary recovery infrastructure are available; verify actual recoverability during the Full-feature Pilot.
- [x] **Final Pilot release/rollout decision (D-070):** Project Owner decides GO/REFINE & RETEST/NO-GO, based on passed acceptance; IT/security approval remains independently required where applicable.
- [x] **Owner-directed failure retest scope (D-071):** The Project Owner selects full-Pilot or targeted retest plus regression based on each case; all impacted Hard Gates must be retested to PASS before GO.
- [x] **Voluntary factory-wide availability (D-072):** After GO, allow all authorized factory departments to use the platform without requiring a departmental sequence, adoption quota or mandated start date.
- [x] **No per-PDCA Owner required (D-073):** Any authorized user can create/edit a PDCA without naming a PDCA-level Owner; per-Action PIC and system-wide operational roles remain.
- [x] **No automatic inactivity archive/delete (D-074):** Keep old PDCA projects searchable and editable regardless of idle duration unless deliberately deleted via the existing seven-day recoverable Trash process.
- [x] **Create/save empty PDCA (D-075):** No mandatory Problem, Node, Action or connected graph needed when starting a PDCA; users may populate it later.
- [x] **Reclassify Nodes freely (D-076):** Change any Node among seven categories without required confirmation; preserve current Node data, evidence, history and relationships.
- [x] **Allow unconnected Nodes (D-077):** Save Nodes with no links indefinitely; no required connection and no special unconnected warning.
- [x] **No Node move/copy across PDCAs (D-078):** Users manually recreate content in another PDCA if needed; no built-in transfer/clone of Nodes.
- [x] **Category-change history and revert (D-079):** Track before/after category, self-declared editor, time; restore a previous category while preserving current content/links and all previous history.
- [x] **PDCA and Node text search (D-080):** Search saved PDCA names and text inside Nodes; show which PDCA/Node matched and allow users to open found content.
- [x] **No PDCA/Node link-sharing feature (D-081):** Do not add share/copy-permalink controls or direct Node deep links; rely on in-app discovery/search.
- [x] **Required PDCA name, duplicates permitted, stable unique ID (D-082):** Saving a zero-Node PDCA requires a nonempty title; names may repeat, records have separate immutable internal IDs.
- [x] **Freely editable PDCA title (D-083):** Authorized users may rename without forced confirmation or mandatory name-change history; preserve unique ID and all existing PDCA data.
- [x] **No department metadata/grouping on PDCA (D-084):** One shared collection regardless of department; Pilot department attribution remains only in Pilot participant/test records.
- [x] **Optional Action PIC and Due Date (D-085):** Structured fields separate from Action text; Action creation/saving requires neither value.
- [x] **Separate Action Status field (D-086):** Track the progress of Action Nodes directly, without requiring Status & Result Node creation.
- [x] **Five fixed Action Status values (D-087):** Not Started, In Progress, Completed, Canceled and Blocked; no custom status taxonomy or merged Canceled/Blocked value.
- [x] **Unconditional Completed status (D-088):** Allow Completed without mandatory result summary, evidence, or linked Status & Result Node.
- [x] **Action Status change history (D-089):** Record every status transition from/to with self-entered editor display name and timestamp; provide a read-only history view. No one-click revert was approved.
- [x] **Calculated Overdue badge/indicator (D-090):** Show Overdue on Actions whose date-only Due Date has passed and whose Status is not Completed or Canceled, including Blocked; do not mutate Status or send notifications.
- [x] **Date-only Due Date (D-091):** Use calendar date, no time; overdue begins the next local calendar day.
- [x] **Action Overview per PDCA (D-092):** Summarize/list only that PDCA's Actions, Status, open/completed and Overdue; do not add a cross-PDCA central Action Overview.
- [x] **Not Started by default (D-093):** Set initial Action Status to Not Started automatically.
- [x] **One primary optional PIC (D-094):** Single free-text PIC value; other helpers may be included in Action content, not additional dedicated PIC fields.
- [x] **Due Date edit history (D-095):** Log old/new dates, self-entered editor name and timestamp on updates; reason not mandatory.
- [x] **Simple non-Action Nodes (D-096):** Confirmed; see the detailed Scope decisions and R-90.
- [x] **History retained for record lifetime (D-097):** Confirmed; see the detailed Scope decisions and R-91.
- [x] **Images can be added/removed without separate audit (D-098):** Confirmed; see the detailed Scope decisions and R-92.
- [x] **PDF + Excel + JSON exports (D-099):** Confirmed; see the detailed Scope decisions and R-93.
- [x] **Export one selected PDCA only (D-100):** Confirmed; see the detailed Scope decisions and R-94.
- [x] **JSON includes current graph + retained histories; image references only (D-101):** Confirmed; see the detailed Scope decisions and R-95.
- [x] **Preserve hidden Action fields on category changes (D-102):** Confirmed; see R-96.
- [x] **Excel export: Nodes and Relationships (D-103):** Confirmed; see R-97.
- [x] **Freely reopen Completed/Canceled Actions (D-104):** Confirmed; see R-98.
- [x] **Disallow A-to-A self-link (D-105):** Confirmed; see R-99.
- [x] **Rolling thirty-day Host-only backup retention (D-106):** Confirmed; see R-100.
- [x] **Every authorized internal user may export (D-107):** Confirmed; see R-101.

**Confirmed Node deletion baseline (D-035–D-039):** Soft-delete Nodes into recoverable Trash for seven days, then purge automatically; any authorized internal user may soft-delete and restore; no earlier manual permanent purge; never cascade deletion to adjacent Nodes; preserve/restore eligible graph edges; confirm with Node name and relationship count.
**Confirmed PDCA-level deletion (D-044):** A user may delete an entire PDCA project, which enters Trash as a unit together with its contained Nodes, images and internal relationships. It can be restored as a whole within seven days; after seven days the entire deleted PDCA is automatically permanently purged from application-accessible records. Purging from separately retained backups is subject to an independent retention policy, not assumed by this decision.
**Confirmed automatic local backup and PDF report direction (D-045–D-049):**
- **D-045:** Automatically back up saved PDCA system records without requiring manual backup initiation, and provide a process for restoring the full application dataset from an available backup. Restore scope includes PDCA/Nodes, relationships, attached images, and retained edit history. Backup schedule, verification and detailed recovery procedure remain to be determined; success after total host-storage failure is not implied.
- **D-046:** Keep backup copies **on the Host computer only** for the initial scope; no cloud, separate backup machine, or off-host replica is required. This accepts the risk that physical failure, loss, ransomware, or total loss of Host storage can destroy both primary data and all backups. Whether to use a separate disk/partition on that same Host is a later design choice, not a confirmed safeguard.
- **D-047:** Allow users to view the PDCA in the web application and **export it to a PDF report** for meetings/management communication; the specific layout remains for DESIGN.
- **D-048:** Every new PDCA starts from an empty project, with **no Duplicate PDCA feature and no Template System** in Pilot.
- **D-049:** The exported PDF is a **hybrid report** including both a visual network of PDCA Nodes/links and readable details of the relevant Nodes. Report formatting, page layout, scaling and precise fields remain for DESIGN.
**Interaction policy:** During DEFINE, ask **two substantive questions together per turn**, each with **at least three clear A/B/C options**. Accumulate **six confirmed product Decisions** and commit them to GitHub in **one batch/commit** before starting the next set. Prioritize material product/domain decisions over standard UI/UX minutiae (owner direction; not itself an application capability).
**Confirmed Pilot preparation and evaluation (D-050–D-054):**
- **D-050 — Full-feature Pilot:** All previously agreed in-scope features must be available and have passed preliminary checks **before the official Pilot begins**. An internal readiness/dry-run check is permissible, but Pilot testing must not be used as a substitute for delivering accepted features. No previously agreed feature is deferred until after Pilot merely to accelerate launch; only explicitly out-of-scope items are excluded.
- **D-051 — No Excel import:** New PDCA records are created in the application and any needed historical Excel content is re-entered or copied manually. No one-time or continuous Excel-import tool is required.
- **D-052 — Desktop Full HD only:** Deliver the initial Pilot Web Application for desktop browser usage at **1920 × 1080, 16:9**. Do not require Mobile or Tablet support for the Pilot. Responsive behavior outside this target remains a later-scope question rather than a Pilot acceptance criterion.
- **D-053 — Hybrid Pilot test:** Combine (1) a common standardized, independently performed task-based usability test, scored consistently for first-time users, **and** (2) trials with real PDCA problems from participating departments to demonstrate operational fit. Task scores are computed from the standardized portion; real-case suitability and agreed hard gates are evaluated separately.
- **D-054 — Critical + Overall participant pass:** A first-time user's standardized task session **passes** only if they complete **all designated critical tasks (100%) and at least 80% of the entire agreed standard-task checklist**, without assistance. Failing any critical task means that participant does not pass even when overall task success is ≥80%. The resulting count of passing users must meet the prior **≥80% overall AND ≥80% for each Pilot department** criterion (D-010/D-012), plus average ease-of-use ≥4/5 overall. Exact task list and critical designation remain to be approved before testing.
**Confirmed Pilot workload, timing, and visual canvas behavior (D-055–D-059):**
- **D-055 — Critical Tasks:** The critical, no-fail task areas for the standardized novice Pilot test are creating a Node, editing a Node, linking Nodes, obtaining confirmation that edits have been saved through the application's automatic save, and tracing the defined Node relationships backward from a Result to an original Problem. Users must complete every critical task plus ≥80% of the entire standardized checklist without assistance (D-054). This does **not** require a manual Save button (D-028), and all precise instructions and pass/fail observations still need to be defined.
- **D-056 — Official Pilot period:** Run the official Pilot for **three working days** once all confirmed in-scope functions are ready (D-050). Conduct both the standardized and real-work portions within that period (D-053); dates and session allocation remain to be scheduled. Three working days can establish basic feasibility/usability, not long-term reliability.
- **D-057 — Real-work cases:** Each participating department tests **one real PDCA project** during the three-day Pilot. With Cutting & Packing plus 1–2 other departments (D-008), this means **2–3 distinct real PDCA projects** in total. The separate standardized novice usability tests still apply (D-053).
- **D-058 — Test graph scale:** Support a **representative approximately 200-Node PDCA** with its saved links and approximately **ten concurrent active editors** on the same PDCA (D-025). This is a **performance/usability test target, not an enforced maximum**; exact latency/frame-rate benchmarks remain unconfirmed.
- **D-059 — Hybrid graph layout:** Allow automatic positioning/arranging of Nodes and free manual movement by dragging Nodes on the visual canvas. Save user-arranged Node positions as shared PDCA layout state so collaborators viewing the same PDCA see the updated arrangement without Refresh (D-026). Position changes must not silently overwrite another user's edits; automatic layout must be explicit or otherwise avoid unexpected destructive rearrangements. The concrete algorithm and interaction design are deferred to DESIGN.
**Confirmed directed graph and collaborative relationship rules (D-060–D-064):**
- **D-060 — Directed edges:** Connections between Nodes are **arrows (source → target)**. Users can follow links in either direction for investigation; initial links require **no per-link category/relationship type**, and all linked Nodes must belong to the same PDCA (D-041). A reverse-direction edge is semantically a separate directed edge.
- **D-061 — Link history and recovery:** Maintain a history of link creation and removal, with the self-entered display name of the participant who performed each operation and a timestamp (names are not verified identity, D-032). Users can reinstate a link that was removed mistakenly, without restoring an entire PDCA snapshot. Restoration must respect whether both endpoint Nodes are active and the unique-edge rule (D-064). The deletion-history retention period, interaction of manually removed links with Node Trash, and precise conflict messaging remain to be defined; do not assume link history is identical to Node content version history.
- **D-062 — Circular relations:** Permit relationships creating directed cycles (for example Problem → Action → Result → Problem) freely, with **no mandatory circular-link warning**. Visualization, search, reverse trace and related graph traversals must handle cycles safely rather than recurse forever. **Same-Node A→A links are explicitly prohibited by D-105, without restricting multi-Node cycles.**
- **D-063 — Parallel relationship operations:** Users can create or remove links in the same PDCA **at the same time**, without requiring an exclusive project-wide link lock. Committed changes appear automatically on other clients (D-026). Concurrent operations on the same ordered pair must resolve without silent loss/false success and notify the affected user of a relevant conflict; exact transaction policy and collision UX remain DESIGN concerns. This does not abolish the distinct **per-Node content edit lock** already agreed (D-027).
- **D-064 — Directed duplicate prevention:** Only one **active** relationship may exist for each ordered pair (source Node, target Node) in a PDCA; if A → B already exists, another A → B is rejected/no-op with clear feedback. B → A remains a separate allowed link. Enforce consistently when users simultaneously add links or restore prior links. Relationship-type taxonomy is absent for Pilot (D-060).
**Confirmed Pilot operating, safety and recovery decisions (D-065–D-069):**
- **D-065 — Hard Gates: Full functionality + data integrity.** Before Pilot can PASS, all already agreed in-scope capabilities must function correctly, with trustworthy Node/Edge persistence, no silent loss when multiple users edit, valid whole-system backup recovery, and internal-only access controls. Do not declare a PASS on failed or untested critical functionality. The 200-Node/10-editor workload (D-058) still needs functional testing; no additional numeric response-time or throughput pass/fail gate was agreed. The earlier confirmed unassisted usability thresholds must still PASS.
- **D-066 — Factory LAN Only.** Initial Pilot must be accessible only from approved desktop machines within factory LAN, without direct public Internet or company VPN remote entry. Network access restrictions and deployment/IT checks must exclude unauthorized LAN devices/personnel; user-entered name alone is not proof of authority (D-032). Technical enforcement remains for DESIGN and IT.
- **D-067 — Administrator coverage: primary + substitute.** Operational ownership must include **one designated primary administrator and at least one backup administrator** capable of taking over Hosting, Backup, Recovery and Maintenance as needed. This supersedes the discussed but retracted choice to have IT own the entire system. IT collaboration/approval is still required. Names are not yet assigned, and absence of an appointed person is not evidence of operational readiness.
- **D-068 — Backup RPO: at most four hours.** A recoverable incident with surviving valid Host-resident backups must limit lost successfully persisted PDCA data to **four hours or less**. Automatic backup cadence/recovery-point consistency must satisfy this bound when tested. This does not override the owner-approved Host-only backup limitation (D-046), which can cause irrecoverable loss after total Host storage failure.
- **D-069 — Recovery RTO: at most one working day.** For recovery scenarios where backup and usable Host/replacement infrastructure are available, aim to restore the application and data to a usable state **within one working day**. Test this target and confirm operating coverage before a Pilot PASS; no 24/7 disaster-recovery guarantee or RTO after total equipment loss is implied. Exact definition of working-day recovery window remains an operational coordination detail.
**Confirmed ownership, Pilot exit and long-term record policies (D-070–D-074):**
- **D-070 — Sole product GO authority:** The user is the **Project Owner** with final authority to decide GO, REFINE & RETEST or NO-GO/HOLD after inspecting Pilot results. No approval by a separate cross-functional committee is required for this **product expansion decision**, but technical, security and company IT approvals remain independent conditions. Do not turn a failed Hard Gate into a PASS by discretion or bypass the approved usability threshold.
- **D-071 — Case-by-case retest decision:** For a Pilot not meeting the agreed requirements, the Project Owner chooses either a fresh full three-working-day Pilot or retesting only the failed/affected areas (with sufficient regression coverage). Remediation, impacted Hard Gates and any affected usability requirements must receive passing evidence before GO; scope decisions must be documented.
- **D-072 — Factory-wide access, voluntary uptake:** After an approved GO, expand eligibility to all authorized departments simultaneously; individual departments may start using the app voluntarily without compulsory order, milestones or mandated PDCA enrollment. Preserve all agreed access and device restrictions unless the Project Owner separately changes scope and company policy permits.
- **D-073 — No required Owner at PDCA project level:** A PDCA record can be opened, created and collaboratively edited without an assigned PDCA Owner; do not impose a project-owner assignment or record-level approval workflow. Preserve per-Action PIC fields and distinguish them from the **overall Project Owner** (D-070) and **system administration** (D-067).
- **D-074 — Inactivity never triggers lifecycle transitions:** No auto-archive, auto-delete, or inactivity notice after a given age (including 12 months). Inactive PDCA records stay in the normal searchable/editable collection until explicitly deleted or otherwise subject to a separate authorized data governance policy. Deleting intentionally still follows the seven-day soft-delete/recovery and purge policy (D-044); this decision does not negate valid legal/company retention requirements, which still require confirmation.
**Confirmed flexible authoring and Node taxonomy decisions (D-075–D-079):**
- **D-075 — Save an empty PDCA:** Do not require an initial Problem or any other Node; a PDCA can be created/saved with zero Nodes and built out incrementally. No automated missing-Node warning or forced PDCA process order. Existing project naming/identification details remain for DESIGN.
- **D-076 — Reclassify among the seven Node types:** Any existing Node may switch among the seven approved categories directly, with **no mandatory confirmation dialog**, while keeping the same Node identity, saved text, pictures, links to source documents, incoming/outgoing relationships and prior history. Do not create an orphan replacement Node. Category changes must honor the existing same-Node edit lock, auto-save and live synchronization policies (D-026–D-028). Action-specific fields follow D-102.
- **D-077 — Leave Nodes unconnected:** Users may create and save an isolated Node with zero incoming/outgoing links; do not block its saving or show a mandatory warning simply because it is not connected. An isolated Node remains a valid, editable part of the PDCA until explicitly removed.
- **D-078 — No inter-PDCA Node move or copy:** Neither a cross-project Node Move nor a cross-project Node Duplicate/Copy feature is required for the initial scope. Users may manually create a separate Node in another PDCA and type/copy the information into it themselves. No carry-over of graph links, identity or history is implied by manual recreation. This is distinct from the already disallowed Duplicate-PDCA/Template features (D-048), and respects existing no-cross-PDCA-links scope (D-041).
- **D-079 — Record and reverse category changes:** Maintain a history of each category change, storing **old category, new category, user-entered display name and date/time**. Permit restoration to a previous category; log this operation as another new event, leaving historical entries intact. Reversal changes the Node category only: **do not revert or erase its current text, attached evidence, incoming/outgoing links, or other history**. The display name is self-reported, not a verified audit identity (D-032). Category history adds to (rather than supersedes) Node text version history (D-033/D-034); retention policy and exact presentation remain undecided.
**Confirmed search, identification and department-neutral PDCA rules (D-080–D-084):**
- **D-080 — Title and Node-content search:** One simple discovery/search workflow must match **PDCA display names and textual content of individual Nodes** across PDCAs accessible to the user. Show the corresponding PDCA and matching Node so the user can find and open the correct information. No advanced filters or broader metadata search are required; full-text indexing approach is DESIGN scope. Because D-081 excludes sharable Node deep links, opening a result may be via in-app navigation/selection rather than a shareable external URL.
- **D-081 — No direct/share links to PDCA or Node:** Do not add a Share/Copy Link feature for either PDCA or Node and do not require externally navigable Node-level deep links. Users use the app's home/search/navigation to reach content. **This decision does not revoke ordinary document/source URLs that users paste *inside Node content*** (D-022/D-023), nor prevent internal navigation generated by the application's own interface.
- **D-082 — Mandatory PDCA title and identity independent of title:** A PDCA must have a nonempty name before saving; the same display name may belong to multiple PDCA records. Each PDCA must receive a stable **internal unique ID** to separate its data and prevent cross-record contamination. The previously approved ability to save an empty PDCA (D-075) refers only to a PDCA containing **zero Nodes**, not a blank name. Do not treat a name as the record's primary identity.
- **D-083 — Rename without forced history:** An authorized editor may update a PDCA display name freely while keeping the same internal unique ID and all Node/edge/evidence/history records. No mandatory extra rename confirmation or separate stored title-change history is required. Search reflects the saved current title. Other confirmed Node-level history requirements continue unchanged.
- **D-084 — No PDCA department metadata:** Initial PDCA records require no department identifier and no many-department association; avoid imposing department-based grouping/filtering or restricting edits by department. The shared collection is available to authorized users across the factory. **Pilot evaluation is still separated by *participant department***, and one genuine PDCA case per participating department is still exercised (D-011/D-012/D-057); these are test-protocol attributes, not PDCA master-data fields. No new departmental record property is inferred.
**Confirmed Action tracking and status lifecycle decisions (D-085–D-089):**
- **D-085 — Structured PIC/Due Date, both optional:** Each Action Node includes separately editable **PIC** and **Due Date** fields. Do not require either value to create or save an Action; a text-only Action is valid and those values can be filled/changed later. Responsibility indicates tracking ownership, not an exclusive edit permission (D-004); this requirement does not impose a PDCA-level Owner (D-073).
- **D-086 — Action-level Status, separate from Status & Result Nodes:** Each Action Node can track its current status directly using a structured field; users need not create a Status & Result Node just to reflect action progress. The **Status & Result** Node category remains available to describe actual outcomes, supporting evidence and linked PDCA reasoning. The two concepts must remain distinguishable rather than creating redundant mandatory records.
- **D-087 — Fixed five-state vocabulary:** Exactly **Not Started**, **In Progress**, **Completed**, **Canceled**, **Blocked** are the allowed Action Status values. **Canceled** means discontinued; **Blocked** means prevented from proceeding by an obstacle and could resume. They are two separate states, not the combined phrase “Canceled or Blocked”. They are not a progress percentage and Blocked is not Finished. **Initial state is Not Started (D-093)**; closed Actions may freely reopen under D-104; no other forced transition constraints have been specified. Preserve readable, consistent spelling in the UI.
- **D-088 — Completion without forced evidence:** Allow setting an Action directly to **Completed** without a required result description, upload, or any linked **Status & Result** Node. Users can add results/evidence later. This retains the freedom to revise Status and does not imply the Action is audited or independently validated as successful.
- **D-089 — Event log for Action Status changes:** Each saved status change captures **old value, new value, self-entered editor display name, and change date/time**. Authorized users can review the transitions. No separate one-click status history restoration is required; a normal status update may set a previously used value and is logged as a new event. Name is only a self-declared label and not proof of identity (D-032). Status history lifetime is confirmed (D-097); concurrency implementation remains undecided; protect the history when a Node is restored/deleted per existing data-safety rules.
**Confirmed Action follow-up, deadlines and overview (D-090–D-095):**
- **D-090 — Overdue as a calculated property, not Status:** If an Action has a Due Date before the current factory-local calendar date and its Status is **Not Started, In Progress or Blocked**, display an **Overdue** indication. If Completed or Canceled, the Action is not Overdue for current tracking, regardless of its past Due Date. Do not change the stored status, add a sixth Status or trigger any notifications. No Due Date means no Overdue.
- **D-091 — Date-only Due Date:** Action deadline has **no time component**. The Action is due until the end of its selected factory-local date and is eligible for Overdue from the start of the **next** factory-local calendar date, subject to D-090. Timezone/host-clock implementation and midnight refresh are DESIGN/test details rather than new owner choices.
- **D-092 — In-PDCA Action Overview:** Give each PDCA a focused overview/list of **its own Action Nodes** showing each Action, status, open/incomplete versus completed/canceled state, Due Date and Overdue as relevant, with suitable simple usability. This supplements the visual Node graph and does not imply a separate factory-wide Action Overview or advanced cross-project dashboard. Presentation and action counts/layout remain DESIGN details; status meanings are unchanged.
- **D-093 — Initial Action Status:** When an Action Node is created, initialize its status automatically as **Not Started**. The user may subsequently select any approved state (D-087). It is not necessary to select one to save the Action. Existing Action data must not be silently reset to Not Started after save, reload, or a later update.
- **D-094 — Single primary PIC:** Keep one optional **plain text** primary PIC field on each Action; it is not a multi-person field. Other people may be mentioned in the regular Action description. Do not require a separate contributors list or confer editing authority solely through the PIC; no PDCA project Owner is mandatory (D-073).
- **D-095 — Historical Due Date changes:** On each saved change to an Action Due Date, retain its **previous value and replacement value (including blank if set/cleared)**, self-declared editor name and change timestamp. Authorized users can view the log. **Do not require a change reason**. No distinct one-click Due Date revert feature was requested; the user may edit the date normally. Apply Node editing and Auto-save protections (D-027/D-028); record-lifetime retention is confirmed (D-097); concurrency mechanics remain open.
**Confirmed Node content, history and export policies (D-096–D-101):**
- **D-096 — Simple non-Action Nodes:** For the six Node categories other than Action, use common title/name and free-text content, with optional attached images and external document links; do not require type-specific structured fields. Action's distinct PIC, Due Date and Status rules remain.
- **D-097 — History retained for record lifetime:** Retain approved Node text revisions, Node-category changes, directed-link create/delete events, Action Status changes and Action Due Date changes for as long as the owning Node/PDCA remains retained, including seven-day recoverable Trash. No automatic 1-/3-year history expiry. On final permanent deletion remove that record's live application history. Retained backup snapshots are subject to the 30-day backup policy (D-106), with post-deletion record retention/erasure subject to IT review; no special image deletion audit is implied.
- **D-098 — Images can be added/removed without separate audit:** Authorized editors may add or remove individual Node image attachments without separately recording a per-image add/remove audit event and without a dedicated image-level restore feature; other attached images, Node content, graph edges and already confirmed histories remain intact. Existing Node/PDCA Trash and whole-system backup still apply.
- **D-099 — PDF + Excel + JSON exports:** Support the already approved hybrid graph-plus-details PDF report, structured tabular Excel export, and machine-readable JSON export for a PDCA. Markdown is not mandatory in initial scope. None of these formats substitutes for the automatic full-system Backup/Restore.
- **D-100 — Export one selected PDCA only:** Each user-facing export contains exactly one selected PDCA's records; no multi-PDCA batch, combined export or factory-wide database export is required. The separate system-wide backup remains unchanged.
- **D-101 — JSON includes current graph + retained histories; image references only:** For a single PDCA, JSON includes current PDCA identity/title, Node IDs/categories/text, Action PIC/Due Date/Status, directed edges, source-document hyperlinks and retained approved text/category/link/Action-status/Action-due-date histories. Image attachments appear only as references/metadata, not embedded binary images; the JSON may not provide accessible photos outside the host. No JSON Import, Restore or ZIP-with-images feature is approved. Schema and trashed-data inclusion remain future implementation questions.
**Confirmed final pre-audit product decisions (D-102–D-107):**
- **D-102 — Preserve hidden Action fields on category changes:** When a Node is reclassified from Action to another type, preserve but hide its Action-specific PIC, Due Date and Status. If reclassified back to Action, show those retained values, rather than reset or clear them. Preserve the existing Node ID, contents, images, document links, graph relationships and all agreed histories.
- **D-103 — Excel export: Nodes and Relationships:** Per-PDCA Excel export has two worksheets: Nodes and Relationships. Nodes lists Node ID, category, text and applicable Action PIC/Due Date/Status; Relationships lists existing directed Source → Target Node links with stable IDs. History worksheets are not required in Excel; approved saved histories remain available in JSON (D-101).
- **D-104 — Freely reopen Completed/Canceled Actions:** An Action in Completed or Canceled may be changed back to another of the five approved statuses (including Not Started, In Progress or Blocked) without a mandatory reason or approval. Log each change in existing Status History (D-089/D-097). Recompute Overdue based on Due Date and new current Status (D-090/D-091).
- **D-105 — Disallow A-to-A self-link:** Do not allow a directed relationship from a Node to itself (A → A). Directed cycles involving two or more different Nodes remain allowed (A → B → A), following D-062. Apply to edge creation, recovery and saved/exported active graph structure while maintaining single-edge-per-ordered-pair rule (D-064).
- **D-106 — Rolling thirty-day Host-only backup retention:** Maintain automated full-dataset backup snapshots on the Host for a rolling 30-day retention window and remove older snapshots according to the retention procedure. Preserve adequate and valid restore points to achieve the approved recoverable RPO ≤4 hours and RTO ≤1 working day (D-068/D-069). Validate Host storage capacity and backup integrity; failure must not be silent. Whole Host data/storage destruction remains an accepted unrecoverable risk (D-046). In-app Node/PDCA Trash recovery remains seven days, not 30 days; backup copies of purged data may survive within the 30-day backup window pending company IT erasure policy. Exact backup cadence, disk management and deletion compliance require DESIGN/IT review.
- **D-107 — Every authorized internal user may export:** Any independently authorized internal factory user who may access a PDCA can export that PDCA as PDF, Excel or JSON. No export-only administrator permission or file-format tier is required. User-entered display names are not authentication; the factory LAN/application access boundary and company information security obligations still control who may use the system. Export remains per single PDCA (D-100) with JSON image references only (D-101).
### DEFINE Closure Patch — Owner-approved (2026-11-04; no new D-IDs)
This closure clarification is an approved part of DEFINE, based on the independent review of v0.37. It **does not renumber or supersede D-001–D-107**, authorize DESIGN/BUILD, or claim any implementation or tests passed.

**Closure-01 — Seven shared Node semantics (approved).** Each of the seven Node types has a common **Title** and **Content**; Action additionally has optional structured PIC and Due Date and the already approved Status field. Definitions below are guidance for consistent classification, not new required metadata. Factory examples are illustrative, not claims about real incidents.

| Node type | Approved meaning | Illustrative Cutting & Packing example |
|---|---|---|
| **Problem** | An observed undesired outcome or gap against a target needing investigation/correction | A wooden box breaks during packing |
| **Fact** | Verifiable recorded information or direct observation, not guessed cause | A photo shows the Steel band offset from the wood support |
| **Assumption / Hypothesis** | An explanation or suspected causal mechanism still needing verification | Band pressure on an unsupported gap may crack the wood |
| **Action** | Work to perform and track using its own PIC, Due Date and current Status where appropriate | Inspect and correct the Steel band position on boxes being packed |
| **Status & Result** | Observable outcome, experiment result or factual progress/results of work | Inspection findings after trialing an adjusted packing method |
| **Measures to be implemented** | A preventive, control or standardization measure intended to address recurrence | Establish a standard for Steel band alignment with wooden supports |
| **Link to document** | A graph-visible reference Node representing a supporting document, potentially linked from several other Nodes | A reference to the packing work instruction (WI) |

**Distinctions:** Action is a **tracked activity**; Measures to be implemented describes a **measure or standard**. An Action may implement a Measure. Action's five-value Status is a field for work tracking, while Status & Result is an independent Node containing actual observations/results; Completed alone does not require a Result Node (D-088). A document **hyperlink on a Node** is an attached reference for that content, while a **Link to document Node** makes a source document a graph-visible object that can connect to other Nodes; actual non-image documents stay in their original systems (D-022/D-023). All seven Node types share a title and text body. **Node text search and per-PDCA Excel/JSON exports cover both Title and Content**, including Action (D-080/D-096/D-101/D-103).

**PDCA-phase convention:** Do not add a separate mandatory Plan/Do/Check/Act phase field, force a category-to-phase mapping, or require a Plan→Do→Check→Act chain. Users can express PDCA reasoning with freely directed Node relationships; existing graph rules remain unchanged.

**Closure-02 — Pilot scope freeze (approved).** D-050 applies to all already-confirmed in-scope behavior; no scope is dropped merely to accelerate the Pilot. The five items explicitly out of Initial Scope are documented above. For readiness planning, the **consolidated included capability inventory** is:
1. PDCA record lifecycle, nonblank editable title, simple title/Node-text search, stable IDs and 7-day Trash.
2. Seven Node types, shared title/content, free reclassification, evidence pictures and document reference hyperlinks.
3. Free directed within-PDCA graph links, cycles among different Nodes, no self-loops, link history, recovery and hybrid auto/manual shared layout.
4. Real-time ten-editor collaboration, visible editor labels, per-Node protection, one editing tab per collaboration Session per PDCA, Auto-save, disconnection handling and local unsaved draft protection.
5. Node text history/revision restore, category/link histories, and Action Status/Due-Date history.
6. Independent Action PIC, Due Date, five-state Status, free reopening, Overdue calculation and per-PDCA Action Overview.
7. One-PDCA PDF (visual + details), two-worksheet Excel (Nodes + Relationships), JSON with approved histories and image metadata references only.
8. Node/PDCA Delete/Restore/Automatic Purge audit under Closure-04, plus lifetime active history and bounded recoverable Trash.
9. Automatic Host-only complete-data Backup and full-dataset Restore, rolling 30-day snapshots, recoverable RPO ≤4h/RTO ≤1 working day, explicit whole-Host loss risk.
10. Authorized factory-LAN-only desktop use, unverified Display Name separate from network authorization, IT/security controls and agreed Pilot Hard Gates.
This inventory describes approved features and is the starting checklist for D-050; exact scripts, feasibility, layout and technical controls belong to DESIGN/VERIFY. Previously approved exclusions remain in force (including no Excel Import, no PDCA duplication/template, no factory-wide Action Dashboard and no cross-PDCA Node move/copy).

**Closure-03 — Display Name vs collaboration Session (approved).**
- Users enter a **Display Name** for editor labels/history. Duplicate names are allowed and do **not** establish personal identity.
- The system automatically generates a distinct **Session ID** to coordinate active collaboration, Node locking and multi-tab behavior. The ID is **not** a login, authentication or authorization credential.
- Multiple tabs in the **same collaboration Session** may view the same PDCA, but only **one tab per Session per PDCA** may actively edit at a time (clarifies D-031). Different authorized Sessions may edit different Nodes simultaneously under D-027.
- On shared factory PCs, unsaved local drafts must not accidentally become visible to or editable by a succeeding operator. Since names are unverified, switching/isolating sessions and safely clearing or protecting local drafts need a feasible DESIGN rule; a person who takes over an already-active Session cannot be reliably identified by name alone.
- Actual application/network access remains subject to independent IT-approved factory LAN/host controls (D-032/D-066/D-107). No claim is made that Session ID solves unauthorized access.

**Closure-04 — Delete/Restore/Purge Audit (approved).**
- For **both Nodes and complete PDCA projects**, record events for **Delete to Trash**, **Restore from Trash**, and **Automatic Permanent Purge**. Do not add approval requirements.
- Event attributes: action type; affected Node/PDCA stable ID; timestamp; for user-triggered changes, self-reported Display Name and Session ID **when available**; for automatic purge, clearly label **System Operation**.
- Existing 7-day Trash auto-purge and 30-day Backup retention remain intact. Active record history under D-097 is not silently extended forever: the storage and **post-permanent-purge retention of audit events** must be agreed in DESIGN with IT/company data governance; do not promise permanent identification of a deleted person or restoration from an audit entry. Source-name attribution remains unverified.

**Closure-05 — Delivery ownership and capacity (approved).**
- **Builder model:** Project Owner directs decisions, scope, review and acceptance; **AI Coding Agent** assists with code, testing and documentation under owner oversight. AI is not an accountable system administrator or a substitute for company approvals.
- Confirm a named **Primary Administrator** and **Backup Administrator** prior to Official Pilot (D-067); identify a responsible **Technical Maintainer** before actual use/operation. Names are not yet supplied or presumed.
- IT retains its separate infrastructure, access and information-security approval role. Select no dependencies or hosting stack until DESIGN evaluates maintainability and the approved no-new-spend constraint.
- A full-feature Pilot under D-050, without new spending and relying on internal time, presents a genuine delivery/schedule risk. No official Pilot date is committed until effort, maintenance coverage and Host feasibility are assessed in DESIGN.

**One-page Product Scope — owner-confirmed.** THE NODE OF PDCA is an internal factory desktop web app for recording, connecting and communicating evidence-based PDCA reasoning in a visual graph, collaboratively working on Nodes, monitoring Action PIC/Due Date/Status, searching, restoring history, exporting one PDCA and backing up full records. It is **not** an ERP, AI Root Cause generator, multi-step approval system, mobile/tablet application, or advanced notification/analytics service in Initial Scope. Hosting and backup copies are Host-only; complete Host/backup loss may be irreversible. Hard Gates and measured first-time usability still govern Pilot GO.

**Closure verification and stage control:** The five closure topics were approved by Project Owner. Editorial consistency updates do not constitute additional Product Decisions. **DEFINE closure documentation is ready for final owner review, but stage transition to DESIGN must be separately authorized.** Early DESIGN, if authorized, should prioritize UI/UX interactions using representative **mock data** under AGENTS.md §4; BUILD and production integration are not authorized.

### Pilot readiness examples — validation planning, not unapproved product scope
The following are candidate test activities for **already-confirmed capabilities**. Detailed scripts and execution evidence remain for DESIGN/VERIFY/Pilot; an unchecked test is not an unapproved feature:
- [ ] Create/edit/connect all seven Node types in a representative factory PDCA and test the approved category distinctions.
- [ ] Check blank optional Action PIC/Due Date, independent five-value Status, History and permitted reopen behavior.
- [ ] Add/view images; open document links; search PDCA titles and Node title/content.
- [ ] Save/reopen from authorized distinct desktop sessions and test ten-user collaboration, edit locks, safe drafts and data integrity.
- [ ] Validate seven-day Trash, Delete/Restore/Automatic Purge audit, 30-day Backup and complete recovery on the intended Pilot Host.
- [ ] Confirm restricted factory-LAN access, export scope and applicable security controls with IT.

### Explicitly OUT OF Initial Scope / Official Pilot — owner-confirmed
- [x] AI-generated root causes or Actions.
- [x] ERP or other plant-system integration.
- [x] Native mobile apps and Mobile/Tablet interface (D-052 remains).
- [x] Multi-level approval workflow.
- [x] Advanced notifications and analytics dashboards.

**Scope rule:** All confirmed in-scope capabilities still require pre-Pilot readiness and valid test evidence under D-050/D-065. Other specifically excluded features elsewhere in D-001–D-107 remain excluded. This list does not expand the product.

## 7. Solution / Design

**Confirmed delivery strategy (D-013, D-014):** Build a purpose-made THE NODE OF PDCA application; do not procure a new packaged PDCA, QMS or whiteboard platform as its replacement. Existing **open-source libraries/frameworks are permitted** if license-compatible and no-fee. The completed system is **for authorized internal company use only** and must require **no new monetary spending** on licenses, subscriptions, hosted services or infrastructure. Competitive research remains useful for requirements and benchmarking, **not** for purchasing the core product. Specific dependencies, hosting and implementation choices remain deferred to DESIGN.

**Current high-level concept only (Confirmed):** A visual PDCA knowledge network with individually linkable nodes, seven fixed categories, and common factory-wide access.

**Historical DESIGN-entry gate (2026-11-05) — UI/UX AND MOCK-DATA PROTOTYPE ONLY at that time.** The Project Owner explicitly approved the transition from DEFINE to DESIGN on 2026-11-05, after the v0.38 closure and N-01/N-03 editorial cleanup. Prior standalone prototypes and Blender-inspired visual discussions remain exploratory inputs, not accepted designs. DESIGN may choose a lightweight prototype approach but **not** commence production implementation, backend/database integration, live collaboration infrastructure, authentication/access-control integration, deployment or real factory record processing. Those activities remain prohibited until a separate BUILD authorization and any required IT approvals.

**DESIGN v0.1 — original authorized scope, work plan and review gates:**
1. **Information architecture and journeys:** Sketch PDCA discovery/create/open, graph canvas with seven Node categories, Node detail editing, Action Overview, history/restore, Trash and per-PDCA exports, using representative *fictional* factory data.
2. **Graph/canvas interactions:** Compare how users create Nodes, connect directed links, navigate a busy (~200-Node) canvas, trace back from Result to Problem, use Auto Layout versus saved manual positions, and distinguish seven Node types without forcing a PDCA phase.
3. **Collaboration state previews:** Simulate multiple named Sessions, duplicate display names, per-Node editing locks, one editing Tab per Session, save/pending/disconnected/conflict states and safe treatment of unsaved drafts. Mock-only behavior cannot prove concurrency correctness.
4. **Evidence and follow-up previews:** Show images/document hyperlinks, optional Action PIC/Due Date/five-value Status, overdue, reopen, action history, delete/restore/purge audit, export interaction and the distinction between 7-day Trash and 30-day Host-only backups. All values are mock data.
5. **Usability and acceptance:** Review key workflows in the confirmed desktop Full HD 1920×1080 target, including empty/long content and crowded graphs; capture owner feedback, adjust, then record a **separately owner-accepted UI/UX interaction baseline** before any BUILD gate.
6. **DESIGN/pre-BUILD risk tracking:** Plan for IT network access G-11, Pilot Host, backup sizing/recovery, deletion audit retention, data integrity/locking matrix, Session isolation and operational ownership. These risks are tracked but not represented as implemented or verified by mock screens.

**Historical DESIGN-entry boundary (2026-11-05):** UI prototypes at this gate used local fictional data only. DESIGN-entry approval did not authorize production database, factory hosting, IT integration, actual employee data or a full-stack application. Later BUILD approvals are recorded separately; live-data and Factory deployment approvals remain outstanding.

### UI/UX interaction baseline — core scope accepted

On 2026-11-08, the Project Owner explicitly accepted [DESIGN v0.10 at commit `684bc50`](https://github.com/FillGH/THE_NODE_OF_PDCA/blob/684bc5006f6dd60f717a3c755da7f68bfe63f430/design/prototypes/DESIGN_v0.10.html) as the **core UI/UX interaction baseline**. Accepted scope covers Node creation, editing and linking; reasoning trace; Canvas, Inspector and Mini-map; Snap and Free Float with Auto Arrange and Undo; and per-PDCA Action Overview presentation, statuses, counts, percentages and status filtering.

**Evidence:** Owner-reported B1–B5 and S1 passed, supported by simulated-DOM checks and three Edge timing runs per mode on the synthetic 200-Node, 273-link QA graph. See the [acceptance evidence record](https://github.com/FillGH/THE_NODE_OF_PDCA/blob/0ea10b7ac8c5ed96742913b22b26ca62c5c0d7f7/design/qa/DESIGN_v0.10-acceptance.md). This is UI/UX evidence for a mock-data prototype; Pilot acceptance, production persistence and concurrency require their own evidence.

**Requirements boundary:** D-001–D-107 and Closure-01–05 remain the product baseline. The demo's all-Workspaces Action Overview is outside D-092; its forward-category link restriction and arrowless rendering do not supersede D-060/D-105.

**Owner-approved polish after the BUILD 4 demo:** Restore v0.10's optional Workspace categories for topics in the shared collection, including create, rename, assign, filter and remove. Removing a category leaves its PDCAs uncategorized. D-084 continues to govern department grouping. Allow collaborators to lock a Node Card's displayed width and height in both modes as part of its saved layout. Auto Arrange and dragging can still move locked Cards. Snap columns accommodate their locked widths. The same round covers closing dialogs from the backdrop, scalable image previews, a wider Action Overview, Canvas action placement and three browser-local font choices.

Development acceptance for this polish uses fictional Workspaces. Close image, History, Action Overview, Export and an empty New Node dialog by clicking outside. Confirm that a populated New Node dialog asks before discarding. Resize a Card with an image and check that the whole preview grows. Lock the size, drag, run Auto Arrange in both modes, and reopen to check the same dimensions. Check that Action Overview keeps its close button and status filter available during scrolling, uses labeled status colors, and displays the due date on one line. Create, rename, assign, filter and delete a Workspace category, then confirm its PDCAs remain discoverable. Switch all three fonts and reload to check the browser preference. Confirm Action Overview, History and Export are in the top bar and the PDCA Trash command is in the overflow menu.

The follow-up polish adds multi-select status checkboxes to Action Overview, direct title editing on Card double-click or F2 with the existing Node edit permission and Autosave, and two larger text sizes at 130% and 145%. Show the Action reference at the upper right, assigned in order per PDCA when a Node first becomes an Action. Existing Actions receive references in saved Node order. Verify that saving, reordering, reclassification, Trash and reopening do not renumber retained Actions.

### DESIGN closeout — 2026-11-08

The [pre-BUILD design and gate review](design/DESIGN_PRE_BUILD.md) records Phil’s accepted workflows, the four BUILD increments, their entry conditions and acceptance checks. [Collaboration acceptance](design/qa/COLLABORATION_ACCEPTANCE.md) covers late save responses, stale locks/revisions, reconnect and draft review, tab handoff, browser closure and ending a Session. The single-page mock exercises the supported states and provides no evidence of separate browser Sessions or of Host persistence. The PDF, two-sheet Excel and JSON samples use the same [synthetic PDCA](design/examples/PDCA-SYN-01.json). Overdue compares date-only deadlines against the factory calendar, using Asia/Bangkok for the design.

- [x] Core UI baseline accepted and recorded. Accepted create/search, draft, History/Trash, per-PDCA Action Overview and export workflows carry into the four increments.
- [x] Remaining DESIGN behaviors and acceptance criteria documented. Product graphs use directed links, allow cycles between distinct Nodes, and reject self-links, duplicate ordered pairs and cross-PDCA links. See the baseline boundary above.
- [x] Design decisions and responsibility for Host/access, data lifecycle and backup/restore recorded. Deployment and access approvals for the actual environment, named operations coverage, and VERIFY evidence are subsequent gates.

### Data lifecycle and operating design

- **Workspace and History:** Inactivity alone never triggers PDCA deletion (D-074). Explicit deletion uses the seven-day Trash window (D-035–D-044). Restoring a whole PDCA preserves any Node's pre-existing Trash status and expiry. Purging a PDCA records the PDCA ID and each Node ID purged with it, linked to the same operation. Increment 1 starts recording saved text revisions, category changes, directed-link changes, and Action Status and Due Date changes. Increment 3 exposes History/restore and introduces Delete/Restore/Purge Audit. JSON exports the active graph and approved retained histories, with image references, and excludes trashed content, deletion Audit and hidden current Action values.
- **Audit and old-snapshot Restore:** Phil gave the design sign-off for IT-05/IT-06. Retain the operational Audit of permanently purged items for one year from the purge date, with IT-only access. Keep this Audit on the Host in a location that is preserved when reverting Workspace data. IT reconciles post-snapshot Delete/Restore/Purge events by ID and verifies results in an isolated area before reopening service. Preserve Trash status and original expiry where applicable and exclude purged records. If the evidence is incomplete, keep the recovered copy isolated. See the [IT handoff and decision record](design/IT_HANDOFF.md). Phil's DESIGN sign-off is recorded as owner evidence. Company IT/data-governance authorization for live use remains a separate gate.
- **Access and Host:** Phil confirmed the laptop and the feasibility of the approach used for Float Monitor. Use authorized dedicated desktops for Pilot. IT controls access to the Host IP for the authorized Float Monitor group on the factory LAN, excluding direct Internet, Company VPN and unauthorized LAN clients. Display Name and collaboration Session ID are independent of authorization. Drafts are recoverable on the same device in the same surviving Session. Ending the Session or closing the entire browser removes draft access, including when tabs reopen. Shared-device use requires IT-approved separation before being introduced.
- **Backup and responsibility:** IT owns Host operation, startup, access and support. Automatically start the application and backup task at boot without the owner logging in. Take full consistent snapshots on the Host every two hours while it is on and retain them for a rolling 30 days. IT and Phil may initiate full Backup Restore. IT verifies the recovered data before release. IT assigns primary, alternate and technical maintenance coverage by the gates in Closure-05. RPO ≤4 hours and RTO ≤1 working day apply under the approved recoverable conditions. Loss of the Host and all local backups remains outside recoverable scenarios.

### BUILD Increment 1 boundary

After explicit owner approval, deliver one saved PDCA graph in an isolated development environment with fictional data. Include blank named PDCA creation, open/rename/search, the seven Node categories, Action fields, evidence images and document references, directed links and reverse trace, saved layout, single-session Auto-save and capture of the five approved History groups. Validate stable IDs and persistence after reopening, correct search navigation, graph constraints and visible save failure. Increment 2 covers multi-user work. Increment 3 covers History/Trash, Action Overview and exports. Increment 4 covers Backup/Restore and Host integration. See the [increment acceptance table](design/DESIGN_PRE_BUILD.md#build-สี่ช่วงสำหรับพิจารณา).

## 8. Requirements

### Confirmed needs (not yet technical specifications)
- **R-01:** Seven shared categories with individually identifiable nodes.
- **R-02:** Free, many-to-many relationships; reasoning and results can be traced in either direction where links exist.
- **R-03 (clarified D-085–D-089):** Each Action has optional separate PIC and Due Date and a structured Status field using five fixed states, with a reviewable Status change history. Status & Result Nodes stay available as distinct result/evidence records; no forced link or result is required for Completed.
- **R-04:** Support relevant pictures and links to documents.
- **R-05:** Persist and share PDCA across authorized internal factory personnel.
- **R-06:** Allow simultaneous collaboration, with no department-specific edit ownership.
- **R-07:** Operate through a familiar, easy-to-use web interface.
- **R-08:** Pilot before plant-wide scale-up.
- **R-09 (D-014):** Build with permitted no-fee open-source libraries/frameworks as appropriate; reject dependencies or services requiring new paid licenses, subscriptions, usage fees or other new spending. Review actual license obligations before adoption.
- **R-10 (D-014):** Restrict deployment and use to authorized internal company personnel; no public-facing or external-customer release is intended.
- **R-11 (D-015):** Temporary downtime when the host is off is acceptable; saved records must persist across that outage.
- **R-12 (D-016):** The shared application must automatically start serving users after the host computer is powered on, without manual application startup.
- **R-13 (D-017):** No fixed daily availability window; provide service while the host computer is on. Target a planned shared company LAN local-server computer for Project Float Monitor and THE NODE OF PDCA, subject to setup, feasibility, IT approval, and non-disruptive co-hosting.
- **R-14 (D-018):** Allow the owner's laptop to be the interim host while powered on, before moving to the planned shared local server, subject to security/IT approval, LAN reachability, and capacity checks.
- **R-15 (D-019):** Preserve and transfer all saved PDCA information when moving from the laptop host to the local server, including node text, links/relationships, stored images, and supporting document references; preserve the ability to retrieve the same content and relationships. Implementation and verification details remain undecided.
- **R-16 (D-020):** Support screenshots and workplace photos as evidence; allow multiple images across nodes within a PDCA, with approximately 50 images per Problem/PDCA case as a non-binding workload estimate, no per-node image-count cap agreed, and acceptable compression without losing evidence readability.
- **R-17 (D-021):** Support concise Node text (typically a few paragraphs); treat 10,000 characters per Node as an indicative maximum-content guideline, not yet an enforced technical limit.
- **R-18 (D-022, D-023):** Allow users to paste optional clickable reference links on Nodes to factory Microsoft services, shared LAN folders, other factory sources, and online information/data sources. Do not upload/duplicate PDF, Excel, Word or other non-image documents; preserve link strings during host migration, not external files. Users check their own references; no automatic link validator is required. Respect existing source permissions and accept that some network paths may not open directly in all browsers; compatibility is a later implementation check, not a major DEFINE priority.
- **R-19 (D-024, D-025):** During the Pilot, support approximately **10 staff on separate computers, each able to open and actively edit the same PDCA case at the same time**. Preserve the integrity of all users' work; no silent lost updates. Live visibility requirements are specified by D-026; simultaneous edits to the same Node are temporarily blocked per D-027.
- **R-20 (D-026):** Support automatic, no-manual-refresh propagation of completed edits to other currently open clients of the same PDCA, and make the Node currently being edited by another participant visibly identifiable, with an Excel-for-the-web-like collaboration experience. Do not assume per-keystroke streaming or a numerical latency threshold until explicitly defined.
- **R-21 (D-027):** During Pilot, prevent two users from changing the **same Node at once** with a temporary per-Node editing restriction, while allowing all 10 users to edit **different Nodes** concurrently. Identify the active editor; allow view-only access for others to the locked Node; release protection after edit completion or eventually after disconnection/abandonment, with no indefinite lock and no silent loss of saved data. Exact lock expiration/recovery mechanics deferred.
- **R-22 (D-028):** Automatically save Node changes without manual Save, analogous to Excel for the web; visibly indicate saving, saved, and unsaved/error states so users can tell whether data reached persistent storage. Never claim success during a failed save/disconnection. Exact save timing and retry behavior remain to be decided; disconnection behavior is D-029/D-030.
- **R-23 (D-029):** On loss of factory LAN/host connectivity during Pilot, alert users and block further edits until reconnection; preserve previously saved data, and validate live session/state before resuming.
- **R-24 (D-030):** Preserve text typed but not yet successfully saved as a temporary draft on the current client during disconnection; on reconnect re-check access and Node editing eligibility, show the draft to the user for review and explicit confirmation before saving, and never silently overwrite shared data.
- **R-25 (D-031):** Permit multiple browser tabs for viewing the same PDCA, auto-updating each; only one tab per collaboration Session per PDCA (DEFINE Closure Patch) can actively edit, with safe handoff after checking saved/pending state and recovery of edit access from another tab if the first closes/fails.
- **R-26 (D-032):** Let Pilot users supply a display name with no password or Microsoft sign-in; use it for visible editor/history labels, never as verified personal identity. Enforce internal-only access independently. Display names may repeat; an automatically created collaboration Session ID (not verified identity) coordinates edit-tab ownership and must not replace IT authorization.
- **R-27 (D-033):** Retain saved Node text revisions with prior content, the editor's self-entered name and modification timestamp. Lifetime retention is confirmed (D-097); other versioned fields remain undecided.
- **R-28 (D-034):** Restore an earlier saved Node revision as a new revision while retaining the previous current version/history; maintain Node editing protection and avoid silent loss.

- **R-29 (D-035):** Soft-delete Node into Trash, hiding it from ordinary active PDCA while retaining recovery data.
- **R-30 (D-036):** Restore from Trash within seven days; after the period, permanently purge automatically. Backup retention is independently set to a rolling 30 days (D-106); interaction with irreversible erasure must be cleared with IT.
- **R-31 (D-037):** Any authorized internal user can soft-delete and restore Nodes; no manually forced permanent deletion before expiry.
- **R-32 (D-038):** No cascading deletion of connected Nodes. Hide links of trashed Nodes; restore saved links where both endpoints are active; remove a Node's links after final purge.
- **R-33 (D-039):** Require confirmation with Node name, relationship count and seven-day recovery notice before soft delete.
- **R-34 (D-040, clarified by D-080):** Provide straightforward searching/discovery with standard modern web-app UX across PDCA titles **and textual Node content**; no advanced filtering modes or bespoke search complexity required for Pilot.
- **R-35 (D-041):** Only allow links between Nodes belonging to the same PDCA. Cross-PDCA Node linking is excluded from the initial scope and may be reconsidered in a future phase.
- **R-36 (D-042):** Permit multiple Problem Nodes in one PDCA with free internal links to relevant other Node categories. Do not enforce one Problem Node per PDCA.
- **R-37 (D-043):** Do not require a PDCA project-level Completed/Closure state that makes the PDCA read-only; all non-deleted PDCA projects remain editable by authorized users. This does not remove the existing 'Status & Result' Node category or temporary Node editing locks.
- **R-38 (D-044):** Support deletion of an entire PDCA project through seven-day recoverable Trash as a single unit, preserving all contained Nodes and internal links during the recovery window. Allow restoration of the entire project within seven days; automatically permanently remove the PDCA and its application-held contents and links after expiry. Host backup retention is rolling 30 days (D-106), with company erasure policy/details still pending.
- **R-39 (D-045):** Provide automatic backups of the full saved PDCA application dataset (including Node text, inter-Node links, attached images, history and related project data) and a recovery mechanism to restore from an available valid backup. Retention is rolling 30 days (D-106); backup frequency, integrity checks and procedure still require DESIGN/IT verification.
- **R-40 (D-046):** Store backups exclusively within the Host computer for initial scope; do not require cloud or another machine. Explicitly accept lack of recovery guarantee after total loss of Host storage; do not describe this as protection from physical Host disaster.
- **R-41 (D-047):** Export a saved PDCA project into a PDF report in addition to viewing it through the Web Application, suitable for meeting and management communication.
- **R-42 (D-048):** Creating a new PDCA always starts from an empty project; do not include Duplicate PDCA or reusable template features in Pilot.
- **R-43 (D-049):** PDF export must include both a visual Node-link network and the supporting readable Node details in one hybrid report. Defer exact report design to DESIGN.
- **R-44 (D-050):** Make every already-confirmed *in-scope* product capability available and preliminarily validated before starting the official Pilot; do not rely on feature development during or after the Pilot to satisfy agreed scope. Internal smoke/dry-run checks are permitted ahead of the official Pilot.
- **R-45 (D-051):** Do not implement one-time or recurring Excel PDCA data import. Start PDCA data in this app; copy old Excel content manually when needed.
- **R-46 (D-052):** Target desktop browser interaction at 1920 × 1080 (Full HD), 16:9 in the Pilot; no Mobile/Tablet support obligation for Pilot.
- **R-47 (D-053):** Conduct a Hybrid Pilot that includes a common unassisted standardized task test for each first-time participant and use of real PDCA cases from each participating department; evaluate standardized task scores and real-work evidence distinctly.
- **R-48 (D-054):** Count each eligible Pilot tester as passing the standardized test only when all explicitly tagged critical tasks **AND at least 80% of the total standardized tasks** are completed without assistance. Overall and per-department user-pass thresholds remain ≥80% (D-012); ease-of-use mean remains ≥4/5 overall (D-010). Define exact tasks/critical tagging before tests.
- **R-49 (D-055):** Mark the following task areas critical in the standardized novice Pilot: create Node, edit Node, link Nodes, verify Node's Auto-save succeeds, and trace a Result back through saved relationships to Problem. A participant must complete all critical tasks unassisted (D-054); the exact task script/checklist awaits confirmation.
- **R-50 (D-056):** Schedule the official full-feature Hybrid Pilot for three working days after all confirmed functionality passes preliminary readiness checks; include both standard and real-work evaluations within that duration.
- **R-51 (D-057):** Test one real PDCA from each participating department (Cutting & Packing plus 1–2 other departments), therefore two or three real PDCA projects total, separate from the standard tasks.
- **R-52 (D-058):** Include a ~200-Node/PDCA representative workload with internal links and approximately ten concurrently active editors on that PDCA, without enforcing a 200-Node creation limit. Leave measurable performance thresholds for an agreed Pilot checklist.
- **R-53 (D-059):** Support both automatic graph layout and manual repositioning by dragging individual Nodes. Persist and automatically synchronize saved layout positions for concurrent viewers; protect against silent concurrent changes and unrequested loss of manual positioning.
- **R-54 (D-060):** Represent each link within a PDCA as a directed arrow with source and target. Allow navigation/tracing both ways along stored links; no mandatory relationship type or cross-PDCA links.
- **R-55 (D-061):** Retain link creation/deletion events showing the participant's self-entered display name and modification time; allow restoration of an accidentally deleted link subject to active endpoints and uniqueness. Retention for the owning record lifetime is confirmed (D-097); deleted-Node interplay remains open.
- **R-56 (D-062):** Permit directed cycles without warning or blocking merely due to a cycle; ensure traversal/rendering avoids infinite loops. A→A is prohibited by D-105.
- **R-57 (D-063):** Support simultaneous link creation/removal by multiple authorized users in one PDCA, with saved updates appearing without Refresh and conflicts not causing silent lost changes; retain the separate Node content edit lock policy.
- **R-58 (D-064):** Guarantee uniqueness of active links for an ordered (source, target) Node pair in the same PDCA, while supporting the distinct opposite direction and safe conflict handling during concurrent creation/restore.
- **R-59 (D-065):** Require all agreed in-scope functions, Node/Link data correctness, no silent concurrent loss, actual full-dataset backup and restore, and authorized factory-network access to pass Pilot Hard Gates; retain overall/per-department usability criteria. Do not add unapproved quantitative performance gates.
- **R-60 (D-066):** Restrict initial service to authorized factory LAN desktop machines; forbid direct external Internet access and company VPN entry for Pilot. LAN membership and self-declared display name cannot alone grant unrestricted authorization; IT-approved network/host safeguards are required.
- **R-61 (D-067):** Designate one primary and at least one backup system administrator responsible for Hosting, backups, recovery and maintenance. IT supports and authorizes relevant infrastructure/security, but is not the automatically sole operational owner.
- **R-62 (D-068):** Achieve a recovery point no older than four hours for a recoverable failure with available valid on-Host backups. Configure and validate backup frequency/integrity to match; no protection against complete Host storage loss is claimed.
- **R-63 (D-069):** Target restoration within one working day for a recoverable outage if usable backup and Host/replacement equipment are available. Demonstrate feasibility and confirm responsible primary/alternate coverage before claiming pass.
- **R-64 (D-070):** Allow expansion only after Project Owner's explicit GO based on valid Pilot Hard Gate/usability evidence; do not require a separate product GO committee. Company IT/security/host authorization remains independently necessary.
- **R-65 (D-071):** If Pilot fails, support the Project Owner's documented selection of either a full repeat Pilot or targeted affected-area retests with adequate regression coverage; all unpassed or invalidated Hard Gates and impacted usability criteria must be demonstrated PASS before GO.
- **R-66 (D-072):** After Project Owner GO and required company approvals, allow all authorized factory departments to start using the system voluntarily with no mandated order or departmental activation sequence.
- **R-67 (D-073):** Do not require a designated PDCA-level Owner, project approval, or owner-exclusive edit permission for creating or editing a PDCA; preserve distinct Action PIC fields and system administrator roles.
- **R-68 (D-074):** Never archive, delete or demote an active PDCA solely because of inactivity. Keep idle records available through regular search/open/edit indefinitely while retained, with user-initiated delete governed by seven-day recoverable Trash (D-044).
- **R-69 (D-075):** Allow creation and saving of a PDCA with no Nodes, including no Problem or Action; permit incremental Node/edge additions without a forced category sequence.
- **R-70 (D-076):** Permit an existing Node to be reclassified directly to any of the seven fixed categories without a confirmation modal or replacement Node; retain identity, current text, images, external-document links, history and all existing graph relationships. Enforce the established Node editing concurrency and auto-save/live-state rules. Action-specific values hidden during non-Action reclassification are preserved and restored on return (D-102).
- **R-71 (D-077):** Persist an isolated Node with no directed links without error or mandatory warning and let users link/unlink it freely later in the same PDCA.
- **R-72 (D-078):** Do not offer Move Node or Copy/Duplicate Node between PDCA projects in initial scope; users manually create and populate a separate Node in another PDCA if they wish to reuse its information.
- **R-73 (D-079):** Keep a retrievable category-change log of old/new category, participant's self-entered display name and timestamp, and permit restoring a previous Node category as a newly recorded change without losing current text/images/document references, links, identity or earlier history.
- **R-74 (D-080):** Search across both saved PDCA display names and individual Node titles AND free-text bodies (all seven categories) visible to the user, returning identifiable PDCA/Node matches with an in-app path to open them; no advanced filter or metadata indexing requirement.
- **R-75 (D-081):** Do not provide a PDCA/Node Share Link, Copy Link or publicly/sharably addressable Node deep-link feature in the initial scope. In-app navigation and Node document-reference hyperlinks remain possible.
- **R-76 (D-082):** Validate a nonblank display name before a PDCA is saved, while permitting repeated names; use a stable unique internal PDCA ID and distinguish its data independently of name changes. An empty PDCA may have zero Nodes but not a blank title.
- **R-77 (D-083):** Allow any authorized editor to rename a PDCA without required rename confirmation or title audit history, retaining the same internal ID and all saved Nodes, images, links and history; search uses the current title.
- **R-78 (D-084):** Do not require or store a PDCA-level department or department-list association, and do not introduce department-based PDCA grouping/permissions. Keep participating department identity in Pilot test data only for department-by-department assessment, without forcing a department field onto PDCA records.
- **R-79 (D-085):** Expose independently editable, **optional** PIC and Due Date fields on each Action Node, separate from its text; allow text-only Actions without required PIC/date and allow later updates.
- **R-80 (D-086):** Give each Action Node a structured current Status field independent of Status & Result Nodes; updating Status never requires creating a Status & Result Node.
- **R-81 (D-087, D-093):** Limit Action Status to the exact five choices Not Started, In Progress, Completed, Canceled, Blocked, keeping Canceled and Blocked distinct. Initialize new Actions to **Not Started** (D-093). D-104 permits reopening Completed/Canceled Actions; do not invent other forced transitions.
- **R-82 (D-088):** Permit setting Completed without filling a result field, adding evidence or linking to a Status & Result Node; later result documentation remains optional.
- **R-83 (D-089):** Record every persisted Action Status change as a history event containing previous/current status, self-reported display name and timestamp, retrievable for review. Preserve prior history and apply established Node edit/Auto-save rules; do not require a special history-based restore control.
- **R-84 (D-090):** Calculate Overdue from an existing Action's Due Date and current Status, displaying overdue only for late Not Started, In Progress or Blocked Actions. Do not alter the Status or create notifications, and do not mark undated/Completed/Canceled Actions Overdue.
- **R-85 (D-091):** Treat Action Due Date as a date-only field with no time; mark eligibility for Overdue after the end of the selected date, using the factory-local calendar.
- **R-86 (D-092):** Provide a per-PDCA Action Overview listing only Actions of that PDCA, showing current Status, completion/outstanding work, relevant Due Date and Overdue indication; no central dashboard across every PDCA is required.
- **R-87 (D-093):** Automatically initialize newly created Action Nodes with Not Started Status, allow subsequent edits among the approved five states and preserve current saved Status when reopened.
- **R-88 (D-094):** Restrict Action's primary PIC to one **optional free-text** value, with other collaborators recorded in Action description rather than required extra structured PIC slots.
- **R-89 (D-095):** Log each persisted Due Date edit as prior/new date (including optional blank), self-entered user display name and timestamp; allow review of edit events without requiring a reason for schedule changes.
- **R-90 (D-096):** For the six Node categories other than Action, use common title/name and free-text content, with optional attached images and external document links; do not require type-specific structured fields. Action's distinct PIC, Due Date and Status rules remain. All seven categories, including Action, have common Node title and content; Action adds its optional structured fields (DEFINE Closure Patch).
- **R-91 (D-097):** Retain approved Node text revisions, Node-category changes, directed-link create/delete events, Action Status changes and Action Due Date changes for as long as the owning Node/PDCA remains retained, including seven-day recoverable Trash. No automatic 1-/3-year history expiry. On final permanent deletion remove that record's live application history. Retained backup snapshots are subject to the approved rolling 30-day backup retention (D-106), with detailed erasure/IT treatment still unresolved; no special image deletion audit is implied. Thirty-day Backup retention is separate (D-106).
- **R-92 (D-098):** Authorized editors may add or remove individual Node image attachments without separately recording a per-image add/remove audit event and without a dedicated image-level restore feature; other attached images, Node content, graph edges and already confirmed histories remain intact. Existing Node/PDCA Trash and whole-system backup still apply.
- **R-93 (D-099):** Support the already approved hybrid graph-plus-details PDF report, structured tabular Excel export, and machine-readable JSON export for a PDCA. Markdown is not mandatory in initial scope. None of these formats substitutes for the automatic full-system Backup/Restore. Excel has exactly two worksheets under D-103.
- **R-94 (D-100):** Each user-facing export contains exactly one selected PDCA's records; no multi-PDCA batch, combined export or factory-wide database export is required. The separate system-wide backup remains unchanged. Any independently authorized internal factory user may export under D-107.
- **R-95 (D-101):** For a single PDCA, JSON includes current PDCA identity/title, Node IDs/categories/text, Action PIC/Due Date/Status, directed edges, source-document hyperlinks and retained approved text/category/link/Action-status/Action-due-date histories. Image attachments appear only as references/metadata, not embedded binary images; the JSON may not provide accessible photos outside the host. No JSON Import, Restore or ZIP-with-images feature is approved. Schema and trashed-data inclusion remain future implementation questions. Node text in exports includes both Node title and content for all seven categories (DEFINE Closure Patch).
- **R-96 (D-102):** When a Node is reclassified from Action to another type, preserve but hide its Action-specific PIC, Due Date and Status. If reclassified back to Action, show those retained values, rather than reset or clear them. Preserve the existing Node ID, contents, images, document links, graph relationships and all agreed histories.
- **R-97 (D-103):** Per-PDCA Excel export has two worksheets: Nodes and Relationships. Nodes lists Node ID, category, text and applicable Action PIC/Due Date/Status; Relationships lists existing directed Source → Target Node links with stable IDs. History worksheets are not required in Excel; approved saved histories remain available in JSON (D-101). The Nodes worksheet includes the title and content (DEFINE Closure Patch).
- **R-98 (D-104):** An Action in Completed or Canceled may be changed back to another of the five approved statuses (including Not Started, In Progress or Blocked) without a mandatory reason or approval. Log each change in existing Status History (D-089/D-097). Recompute Overdue based on Due Date and new current Status (D-090/D-091).
- **R-99 (D-105):** Do not allow a directed relationship from a Node to itself (A → A). Directed cycles involving two or more different Nodes remain allowed (A → B → A), following D-062. Apply to edge creation, recovery and saved/exported active graph structure while maintaining single-edge-per-ordered-pair rule (D-064).
- **R-100 (D-106):** Maintain automated full-dataset backup snapshots on the Host for a rolling 30-day retention window and remove older snapshots according to the retention procedure. Preserve adequate and valid restore points to achieve the approved recoverable RPO ≤4 hours and RTO ≤1 working day (D-068/D-069). Validate Host storage capacity and backup integrity; failure must not be silent. Whole Host data/storage destruction remains an accepted unrecoverable risk (D-046). In-app Node/PDCA Trash recovery remains seven days, not 30 days; backup copies of purged data may survive within the 30-day backup window pending company IT erasure policy. Exact backup cadence, disk management and deletion compliance require DESIGN/IT review.
- **R-101 (D-107):** Any independently authorized internal factory user who may access a PDCA can export that PDCA as PDF, Excel or JSON. No export-only administrator permission or file-format tier is required. User-entered display names are not authentication; the factory LAN/application access boundary and company information security obligations still control who may use the system. Export remains per single PDCA (D-100) with JSON image references only (D-101).
### Requirements pending confirmation
- Session/Display Name and shared-PC privacy design (DEFINE Closure Patch), plus authentication-free access risks and IT-approved factory-LAN client authorization methods; backup cadence and implementation of approved 30-day backup retention satisfying confirmed ≤4-hour RPO, working-day definition/recovery procedure for ≤1-working-day RTO (D-068/D-069), backup purge interactions and existing versioned content; limits of Host-only backups; quantitative performance measurements (not extra Hard Gates) for ~200 Nodes/10 editors (D-058), layout conflict handling (D-059), and task execution scripts (D-055). Advanced search is not a Pilot requirement (D-040).
- Implementation of approved link history, recovery after Node Trash/expiry and related integrity tests; A→A self-links are forbidden (D-105); same-edge concurrent create/delete conflict outcomes; accessible bidirectional traversal UX and graph performance with cycles. Directed links, cycles, parallel edits and duplicate prevention are confirmed (D-060–D-064).

## 9. Acceptance Criteria

### Confirmed evaluation policy (D-009)

**Two levels, both necessary:** (1) All owner-approved **Hard Gates** covering functional correctness, central records, cross-department usability, concurrent editing/data integrity, and authorized access must pass; (2) **Practical Usability** must satisfy the owner-approved measured threshold with representative pilot users. Minor issues may remain only when they are documented, assessed as non-blocking, and explicitly accepted. Do not treat an untested or deferred mandatory check as a PASS.

**Pilot exit decision:** **GO** = every mandatory hard gate passes, usability threshold is met, and any residual minor defects are accepted; **REFINE & RETEST** = correctable unmet criteria or usability problems; **NO-GO / HOLD** = material security/data-integrity risks or core failures not adequately controlled. No automatic roll-out decision is implied.

**Confirmed GO authority / retest discretion / expansion model (D-070–D-072):** The Project Owner personally makes the final GO/REFINE & RETEST/NO-GO/HOLD decision based on available Pilot results, while mandatory Hard Gates and usability thresholds cannot be bypassed and company IT/security approvals remain separate. If Pilot fails, the Project Owner chooses case by case between full repeat and affected-scope retest with regression evidence. Following an authorized GO, all departments may voluntarily participate without an enforced rollout order.

**Mandatory Hard Gate policy — confirmed D-065; individual test scripts/proof still to finalize:** The owner requires every agreed in-scope functionality, data integrity and concurrency, valid full backup/restore, and factory-LAN internal access protection to pass. The candidate G-01..G-12 checklist below is still a draft of the detailed cases, not an assertion that testing has happened or all exact cases are already approved. No extra numerical performance Hard Gate is approved; retain the ~200-Node/10-editor workload test (D-058).

| Gate | Candidate requirement | Proposed evidence |
|---|---|---|
| G-01 | Many-to-many linkage for a representative complex PDCA case | Model 1 Problem, 10 Facts, 5 Hypotheses and 20 Actions, plus related Results |
| G-02 | Backward reasoning traceability from Result to origin | Trace entered links to Action, Hypothesis, Fact, Problem |
| G-03 | Separate action-level PIC, relevant dates, status/result | Review individual Actions in sample case |
| G-04 | Central persistence across authorized sessions | Save, close, reopen, compare on separate sessions/devices |
| G-05 | Multi-user editing with no silent loss of changes; distinct Nodes editable in parallel, same Node temporarily limited to one active editor (D-027) | 10-user concurrent edit scenario, attempted same-Node edit, release/reconnect and data-integrity checks |
| G-06 | Same seven-category method across Pilot departments | Real representative case in Cutting & Packing and each chosen department |
| G-07 | Authorized internal access and no uncontrolled critical data-loss risk | Access checks and a documented data-safety scenario |
| G-08 | Zero new monetary expenditure and license compliance for selected dependencies/deployment (D-014 constraint; verification method proposed) | Dependency/license inventory, zero-fee checks, and company IT confirmation of existing infrastructure |
| G-09 | Automatic Host-only backup recovers complete valid dataset with ≤4 hours data loss (D-045, D-046, D-068) | Cause a controlled recoverable failure after known edits and verify restored age, integrity, images, nodes, links and history |
| G-10 | Recovery of a controlled recoverable failure within 1 working day with backup/infrastructure available (D-069) | Time the complete restore process against the agreed working-day window |
| G-11 | Factory-LAN-only restriction with no direct Internet/VPN access, and unauthorized LAN clients not implicitly authorized by display name (D-066/D-032) | Test authorized LAN desktop access and reject out-of-bound/unauthorized clients |
| G-12 | Every confirmed in-scope feature functional, without silent lost update or unacceptable data integrity failure (D-065) | Full-function readiness checklist and multi-user Node/link integrity verification |

**Confirmed usability acceptance thresholds (D-010, D-012, D-054):** At least **80% of first-time Pilot users overall AND 80% within each department** must pass the standardized tasks without assistance; each individual passes by completing **every designated critical task and ≥80% of total tasks** (D-054). Overall average ease-of-use remains **≥4/5**. At least five first-time testers per department are required (D-011). The exact checklist, critical-task tagging, final sample, survey wording and scripts are pending.

**Confirmed aggregation (D-012):** Calculate completion percentages using **the actual number of eligible first-time participants in each denominator**. Overall completion uses all participants pooled across participating departments; department completion uses only participants in that department. Each must be **≥80%**, with participant pass counts interpreted using exact fractions (e.g., 4 out of 5 passes). Do **not** substitute an average of departmental percentages for the pooled overall rate.

**Confirmed participant scoring (D-054):** For each eligible first-time user, mark a PASS only when **all critical tasks pass** and **at least 80% of all standard tasks pass**, without task-specific guidance. Calculate successful participants / tested eligible participants × 100, both pooled and by department (D-012). For example, with five tasks where two are designated critical, both critical and at least four of five tasks must pass. This arithmetic example **does not establish the task checklist or critical-task designations**. **Measurement details still proposed:** ease-of-use score = arithmetic mean of a consistent 1–5 rating per participant, judged overall. Final task checklist/classification, survey wording, missing-data handling and exact scripts require owner confirmation.

### Proposed Pilot Test Protocol v0.1 — task list/operational details not yet approved

The following is a **DEFINE-stage test protocol candidate**, not a UI/design instruction or a completed test. The **Hybrid approach** (standardized tasks plus real departmental PDCA trials) and **participant pass rule** are owner-confirmed D-053/D-054; the candidate task identities, which are critical, facilitator script and other procedures still require approval.

- **Participants:** At least 5 first-time users from Cutting & Packing and at least 5 from each of the 1–2 other participating departments (D-011); choose actual intended users with varied familiarity with PDCA and web tools.
- **Official Pilot duration (D-056):** Three working days, including standardized first-time testing and use of real department-specific cases; exact session timetable TBD.
- **Real case count (D-057):** Exactly one real PDCA case per participating department is required in the real-work segment (2–3 in total), separate from the common scored novice tasks.
- **Critical task areas confirmed (D-055):** Node creation, edit, connection, successful Auto-save status, and backward trace from Result through its connected reasoning to Problem. The tasks' exact scripted inputs/observations are not yet confirmed.
- **Materials/method (D-053):** Use the same agreed standardized task set and evaluation method for all novice testers, then separately test suitability with each department's real PDCA problem(s). A facilitator may provide the same opening explanation but may not guide participants during scored standard tasks. Capture real-work feedback and hard-gate results independently of the user task-completion rate.
- **Candidate essential task E-01:** Create a PDCA with a Problem, separate Facts and Assumptions/Hypotheses, and connect them meaningfully.
- **Candidate essential task E-02:** Add Action(s), create intended many-to-many links, and identify which assumption each action addresses.
- **Candidate essential task E-03:** Set and later locate an Action PIC, relevant due date, and its current status.
- **Candidate essential task E-04:** Record a Status & Result and trace its links backward to the related Action, Hypothesis, Fact, and Problem.
- **Candidate essential task E-05:** Include a visual image and a document reference, then open or locate that evidence.
- **Candidate essential task E-06:** Return to a previously saved PDCA and retrieve its connected information.
- **Confirmed aggregation (D-012):** The independent task-completion success rate must meet **≥80% pooled overall and ≥80% within EACH pilot department**. For a department testing the minimum of 5 users, at least 4 must pass. Overall uses the number of successful unique eligible participants divided by all eligible participants (not an unweighted average of department rates).
- **Confirmed participant scoring method (D-054):** Mark every standardized task PASS/FAIL for each unassisted first-time user and predesignate which tasks are **critical**. Count that participant as successful only if **every critical task passes** and **at least 80% of the complete standard checklist passes**; count a participant who fails even one critical task as FAIL regardless of total task percentage. Critical-task list and actual checklist still require approval.
- **Candidate usability survey:** Each participant answers one agreed ease-of-use question on an anchored 1–5 scale after the tasks; calculate the arithmetic mean and compare to the confirmed ≥4/5 threshold. Agree on question wording and missing-response handling beforehand.
- **Separate Hard Gate evidence:** Data safety, internal-only access, simultaneous edits, persistence and data integrity must also be tested; do not infer them from novice task completion.
- **Recording:** Preserve participant department, task outcomes, failure observations, ease-of-use rating, and noteworthy barriers without collecting unnecessary personal data. Provide aggregated results and issues for the GO / REFINE & RETEST / NO-GO decision.
- **Still undecided:** Exact scripted task details and extra noncritical task checklist, detailed scoring procedure, survey details, incomplete/missing observations and participant scheduling. Critical-task areas, three-working-day duration and one-real-PDCA-per-department count are confirmed (D-055–D-057). The hybrid test approach and per-user pass rule are **not** undecided (D-053/D-054). Do not claim generalizable factory-wide adoption from this small sample.

**Draft / Proposed functional scenarios:** No requirement is marked PASS; testing has not started.

| ID | Pilot acceptance scenario (proposed) | Status |
|---|---|---|
| AC-01 | A user links 1 Problem, multiple Facts and Hypotheses, multiple Actions and distinct Results with free many-to-many relationships | NOT TESTED |
| AC-02 | Starting from a Result, a user can trace connected Actions, Hypotheses, Facts, and Problem | NOT TESTED |
| AC-03 | A user can identify the PIC, relevant date, and status/result for a specific Action | NOT TESTED |
| AC-04 | With at least 5 first-time testers per participating department (D-011), **≥80% overall AND ≥80% in each department** independently complete agreed essential tasks (D-012), and overall mean ease-of-use rating is ≥4/5; task script and participant-level scoring method pending | NOT TESTED |
| AC-05 | An image and document reference can be associated with PDCA and retrieved later | NOT TESTED |
| AC-06 | Separate authorized sessions can retrieve the same shared PDCA after saving | NOT TESTED |
| AC-07 | Multiple authorized users can edit a shared PDCA; no edit is silently lost | NOT TESTED |
| AC-08 | Cutting & Packing and the selected 1–2 other departments can apply the same seven-category standard in representative cases; GO authority, voluntary uptake and pass requirements confirmed D-070/D-072; exact scripts pending | NOT TESTED |
| AC-09 | Proposed: after host shutdown and power-on, the application becomes available automatically without manual application startup, and previously saved PDCA records remain accessible (D-015, D-016) | NOT TESTED |
| AC-10 | Proposed: during the host's powered-on period, THE NODE OF PDCA can be accessed over the authorized company LAN without disrupting Project Float Monitor; subject to verified capacity and IT approval (D-017) | NOT TESTED |
| AC-11 | Proposed: authorized LAN clients can access THE NODE OF PDCA while the interim laptop host is on; stored records can be preserved for a future host transition (D-018). Exact transition procedure TBD | NOT TESTED |
| AC-12 | Proposed: after moving from laptop host to local server, previously saved node texts, relationships, attached images, and document references are retrievable and intact, with no silent loss (D-019). Exact migration test and acceptance method TBD | NOT TESTED |
| AC-13 | Proposed: users can paste and later retrieve reference links to factory Microsoft services, LAN shares, or internet information without uploading documents; an accessible supported URL can be opened. Users validate link correctness themselves; browser/protocol limitations need not block DEFINE (D-022, D-023) | NOT TESTED |
| AC-14 | Proposed: during a Pilot meeting, 10 authorized users on 10 separate computers can open and actively edit **different Nodes** in one PDCA concurrently without silent loss of changes (D-024, D-025, D-027). Attempts to edit a locked same Node are prevented and the owner is visible | NOT TESTED |
| AC-15 | Proposed: a user sees which Node another participant is actively editing and, after the change is completed, updated content appears automatically on other open screens without a manual Refresh during the 10-person Pilot session (D-026, D-027). Exact responsiveness threshold remains TBD | NOT TESTED |
| AC-16 | Proposed: when User A edits a Node, User B can view it and identify A but cannot edit it until A finishes; a disconnected/abandoned edit does not lock the Node indefinitely, and saved work is not silently discarded (D-027). Timeout and unsaved-draft policy remain TBD | NOT TESTED |
| AC-17 | Proposed: modify a Node without clicking Save; automatic persistence succeeds, a second authorized session can retrieve the update, and the editing session clearly distinguishes saving, saved, and failed/not-yet-saved states. A simulated save failure must not falsely report success (D-028) | NOT TESTED |
| AC-18 | Proposed: disconnect one of the 10 Pilot clients while editing; the application clearly warns and prevents further edits until connected; successfully saved data remains intact and current shared state is checked on return (D-029) | NOT TESTED |
| AC-19 | Proposed: type into a Node, interrupt connection before Auto-save completes; unsaved text is retained temporarily on that client; after reconnect the user sees and reviews it and must confirm before submission, with current access/Node eligibility revalidated and no silent overwrite (D-030) | NOT TESTED |
| AC-20 | Proposed: same user opens one PDCA in multiple browser tabs; both remain current, but edits are permitted from one tab only. After confirming any pending save/draft, user can switch the editing tab; closing the former tab does not permanently block editing or lose saved data (D-031) | NOT TESTED |
| AC-21 | Proposed: a Pilot user types a display name with no password/Microsoft login; other users see it as an unverified editor label, with internal access controlled separately (D-032) | NOT TESTED |
| AC-22 | Proposed: after multiple Node revisions, users can read earlier saved text together with editor-entered names and timestamps (D-033) | NOT TESTED |
| AC-23 | Proposed: restore an earlier saved Node version as a new revision, leaving the previously current version in history and respecting active edit protection (D-034) | NOT TESTED |
| AC-24 | Proposed: soft-delete sends a selected Node to Trash, hides it from active PDCA, and Restore recovers its contents during retention (D-035) | NOT TESTED |
| AC-25 | Proposed: a soft-deleted Node is restorable within seven days; after expiry the system automatically permanently deletes it and Trash recovery is unavailable (D-036) | NOT TESTED |
| AC-26 | Proposed: authorized internal users can soft-delete and restore while they cannot manually purge before seven days (D-037) | NOT TESTED |
| AC-27 | Proposed: deleting a Node does not delete neighboring Nodes, retains its relationships hidden while in Trash, reactivates eligible links on restore and removes links at purge (D-038) | NOT TESTED |
| AC-28 | Proposed: deletion always requires explicit confirmation presenting the selected Node name, relationship count and seven-day recovery notice; Cancel leaves data unchanged (D-039) | NOT TESTED |
| AC-29 | Proposed: a user finds a previously saved PDCA by straightforward search without needing an advanced query/filter interface (D-040) | NOT TESTED |
| AC-30 | Proposed: the same two Nodes can be linked if they belong to one PDCA; links between two different PDCA projects cannot be created (D-041) | NOT TESTED |
| AC-31 | Proposed: a single PDCA stores and displays more than one Problem Node linked to different Facts, Actions and Results (D-042) | NOT TESTED |
| AC-32 | Proposed: users can continue editing an existing non-deleted PDCA without a project Completed/Closure lock; Status & Result nodes still work and simultaneous same-Node edits are still protected (D-043) | NOT TESTED |
| AC-33 | Proposed: soft-delete an entire PDCA including Nodes and links, recover all within seven days, then observe automated removal and no Trash restoration after expiry; verify other PDCA projects are unaffected (D-044) | NOT TESTED |
| AC-34 | Proposed: an automatic backup is created without a manual request; restore from the available saved backup recovers project/Node content, relationships, images and stored history as a usable full dataset (D-045) | NOT TESTED |
| AC-35 | Proposed: backups reside on the Host computer without requiring cloud/off-host equipment; documentation and Pilot risk acceptance make clear that loss of Host storage can lose all backup copies (D-046) | NOT TESTED |
| AC-36 | Proposed: users can generate a PDF of an existing PDCA while continuing to view it in the Web Application (D-047) | NOT TESTED |
| AC-37 | Proposed: creating a new PDCA starts blank; no Duplicate or Template workflow is offered in Pilot (D-048) | NOT TESTED |
| AC-38 | Proposed: an exported PDF displays both the PDCA Node-link visual network and readable Node information; exact layout is subject to later DESIGN acceptance (D-049) | NOT TESTED |
| AC-39 | Proposed: official Pilot starts only after all confirmed in-scope functions are delivered and passed preliminary readiness checks; explicitly excluded functions need not be built (D-050) | NOT TESTED |
| AC-40 | Proposed: users create PDCA from scratch or manually copy needed old Excel details; no Excel-import function is provided (D-051) | NOT TESTED |
| AC-41 | Proposed: agreed Pilot functional tasks are operable on a desktop browser at Full HD 1920 × 1080, 16:9; mobile/tablet operation is not a Pilot gate (D-052) | NOT TESTED |
| AC-42 | Proposed: each participating department completes both identical standardized novice task tests and a real department PDCA scenario; report their distinct evidence (D-053) | NOT TESTED |
| AC-43 | Proposed: for each novice, all designated critical tasks and at least 80% of standard tasks must pass unassisted; the count of passing users must be ≥80% pooled and ≥80% in each department, with ease-of-use ≥4/5 pooled (D-010, D-012, D-054) | NOT TESTED |
| AC-44 | Proposed: each first-time tester completes all critical tasks unassisted: create, edit, link Node; confirm automatic persistence; trace backward from Result to Problem; all approved scoring rules still apply (D-055) | NOT TESTED |
| AC-45 | Proposed: official full-feature Pilot runs for three working days with standardized and real-department PDCA activities, with evidence captured for both (D-056) | NOT TESTED |
| AC-46 | Proposed: Cutting & Packing and each additional participating department completes one real PDCA case during Pilot, making two to three genuine cases overall (D-057) | NOT TESTED |
| AC-47 | Proposed: a graph of roughly 200 Nodes with links remains functionally usable while roughly ten users operate on the same PDCA; no hard cap at 200 Nodes; specific performance SLA still TBD (D-058) | NOT TESTED |
| AC-48 | Proposed: users can request Auto Layout, drag Nodes to chosen locations, retain saved positions across reopen, and see layout updates automatically on other collaborating desktops without lost edits (D-059) | NOT TESTED |
| AC-49 | Proposed: create A → B and observe directional arrow; reverse-trace from B to A; no link-type input is required and no cross-PDCA edge is allowed (D-060) | NOT TESTED |
| AC-50 | Proposed: create and delete an edge, inspect change records with self-entered name and timestamp, restore the deleted edge when both endpoints are valid; preserve history (D-061) | NOT TESTED |
| AC-51 | Proposed: create a cycle A → B → C → A without warning, then trace and display the cycle without hanging or infinite traversal (D-062) | NOT TESTED |
| AC-52 | Proposed: two or more concurrent users independently create/remove links in one PDCA; saved changes synchronize and same-link conflicts do not silently discard updates (D-063) | NOT TESTED |
| AC-53 | Proposed: after A → B exists, a second A → B cannot create another active edge, while B → A is allowed; same rule holds during simultaneous creation/restoration (D-064) | NOT TESTED |
| AC-54 | Proposed: full accepted feature checklist, concurrent Node/link edits, data integrity, backup/restore and authorized internal access all pass; no extra numeric response-time gate; usability criteria still apply (D-065) | NOT TESTED |
| AC-55 | Proposed: authorized machines can open Pilot on factory LAN, while direct Internet/VPN access and unauthorized LAN devices are blocked independently of self-entered user name (D-066) | NOT TESTED |
| AC-56 | Proposed: named primary and alternate administrator roles exist with documented responsibility and operational handoff for Hosting, backups, Recovery and Maintenance (D-067) | NOT TESTED |
| AC-57 | Proposed: after a simulated recoverable failure, surviving valid Host backup enables restoration with at most four hours of successfully saved data lost; no total-Host-failure guarantee (D-068) | NOT TESTED |
| AC-58 | Proposed: a controlled recoverable outage with usable backup/infrastructure is restored to operational PDCA use within one working day (D-069) | NOT TESTED |
| AC-59 | Proposed: an explicit GO/REFINE/NO-GO decision by Project Owner cites evidence that all mandatory gates/usability passed before voluntary factory expansion; required IT/security sign-offs independently remain (D-070) | NOT TESTED |
| AC-60 | Proposed: when a Pilot case fails, Project Owner documents a full or targeted retest choice with affected-area regression checks; failing Hard Gates never appear PASS without new evidence (D-071) | NOT TESTED |
| AC-61 | Proposed: after GO, authorized users from any factory department can create a PDCA on a voluntary basis without activation order, compelled adoption, or department-specific edit locks (D-072) | NOT TESTED |
| AC-62 | Proposed: a user creates/edits a PDCA with no named PDCA Owner, while individual Actions can still use optional PIC fields; users across departments retain collaborative access (D-073) | NOT TESTED |
| AC-63 | Proposed: a PDCA untouched for >12 months remains searchable and editable, with no automatic archive, notification or inactivity delete; deliberate deletion uses seven-day PDCA Trash (D-074) | NOT TESTED |
| AC-64 | Proposed: create and save an empty PDCA, close/reopen it and later add its first Fact or Problem Node without an initial required-Node validation error (D-075) | NOT TESTED |
| AC-65 | Proposed: reclassify a Node from Assumption to Fact and to another of seven categories without a mandatory confirmation; the same Node retains its text, images, hyperlinks, graph relationships and existing history, with synced edits (D-076) | NOT TESTED |
| AC-66 | Proposed: create and retain an isolated Node with zero edges and no warning; reopen, edit, connect then disconnect it without losing the Node (D-077) | NOT TESTED |
| AC-67 | Proposed: there is no built-in move/copy between PDCA projects; Node from PDCA A remains in A and does not automatically appear in B; user can manually create a separate Node in B (D-078) | NOT TESTED |
| AC-68 | Proposed: reclassify Assumption → Fact, review category event with old/new values, self-entered name/time, restore old category; the Node keeps current text/evidence/links and previous event entries remain available (D-079) | NOT TESTED |
| AC-69 | Proposed: a search term present in a PDCA title finds that PDCA; a different term present only inside a Node finds the matching Node and containing PDCA, both openable by in-app navigation without advanced filtering (D-080) | NOT TESTED |
| AC-70 | Proposed: no Share/Copy Link controls or directly addressable Node deep-link workflow exist; users can locate the Node through home/search, and existing pasted external document links in Nodes still work (D-081) | NOT TESTED |
| AC-71 | Proposed: create two zero-Node PDCAs with the same nonempty name and confirm distinct internal IDs and isolated records; attempting to save a nameless PDCA is rejected (D-075/D-082) | NOT TESTED |
| AC-72 | Proposed: rename a PDCA without forced confirmation; its stable ID, Node contents, images, relationships and history remain unchanged; search reflects its updated name (D-083) | NOT TESTED |
| AC-73 | Proposed: create and reopen PDCAs without any department field or department-based grouping, with cross-department editing unchanged; Pilot success metrics are still reported by tester department, not a PDCA department attribute (D-084/D-012) | NOT TESTED |
| AC-74 | Proposed: create and save an Action containing text only, with blank optional PIC/Due Date; subsequently enter, edit and reopen both fields independently of its text (D-085) | NOT TESTED |
| AC-75 | Proposed: edit Action Status in its own structured field without creating a Status & Result Node; separately create one later to document actual results if desired (D-086) | NOT TESTED |
| AC-76 | Proposed: Status choices are precisely Not Started, In Progress, Completed, Canceled and Blocked, with no merged Canceled/Blocked or unrestricted custom entry (D-087) | NOT TESTED |
| AC-77 | Proposed: mark an Action Completed with no result summary, no evidence and no linked Status & Result Node; save successfully and allow outcome details later (D-088) | NOT TESTED |
| AC-78 | Proposed: change Status from In Progress → Blocked → In Progress → Completed; each saved transition appears with old/new state, self-entered user name and timestamp, and prior entries remain visible (D-089) | NOT TESTED |
| AC-79 | Proposed: a date-past Action in Not Started/In Progress/Blocked shows Overdue while Completed/Canceled/undated Actions do not; original Action Status is unchanged and no notifications fire (D-090) | NOT TESTED |
| AC-80 | Proposed: enter date-only Due Date for an Action, verify it is not Overdue through that factory-local date and becomes eligible the following local calendar date; no time input is required (D-091) | NOT TESTED |
| AC-81 | Proposed: per-PDCA Action Overview shows only that PDCA's Actions with Status, due dates, completed/open and overdue distinctions; no factory-wide Action dashboard is required (D-092) | NOT TESTED |
| AC-82 | Proposed: create Action without selecting Status and verify saved initial Not Started; reopen and change to another state without undesired reset (D-093) | NOT TESTED |
| AC-83 | Proposed: Action PIC accepts one optional free-text primary name and permits blank; supporting collaborators can be described in Action text without extra PIC fields (D-094) | NOT TESTED |
| AC-84 | Proposed: change Due Date from 10-Nov to 15-Nov, inspect old/new values with editor display name/time and no mandatory reason; clearing a date is also logged (D-095) | NOT TESTED |
| AC-85 | Proposed: Create each of six non-Action types with common title/text alone, optionally add image/link, and save without any category-specific mandatory input. (D-096) | NOT TESTED |
| AC-86 | Proposed: Retrieve old approved event histories for retained and recoverably trashed records, then verify active history removal after permanent purge; assess separately held backup snapshots. (D-097) | NOT TESTED |
| AC-87 | Proposed: Attach two pictures, delete one, and confirm the remaining picture and unrelated Node data are unchanged; no image-specific audit/Undo is required. (D-098) | NOT TESTED |
| AC-88 | Proposed: Export a selected PDCA as hybrid PDF, tabular Excel and valid JSON; no Markdown export or system Restore from these files is required. (D-099) | NOT TESTED |
| AC-89 | Proposed: Export PDCA X and verify PDCA Y is excluded; multi-select or full-factory export is not required. (D-100) | NOT TESTED |
| AC-90 | Proposed: Inspect JSON for current Nodes/edges and approved histories; ensure image references but no image binary, and verify no Restore/Import is promised. (D-101) | NOT TESTED |
| AC-91 | Proposed: Create Action with PIC/Due Date/In Progress; reclassify to Fact and back to Action; confirm values return and histories/links remain. (D-102) | NOT TESTED |
| AC-92 | Proposed: Export selected PDCA to Excel; verify exactly two worksheets named Nodes and Relationships and correct directed source/target connections. (D-103) | NOT TESTED |
| AC-93 | Proposed: Reopen Completed and Canceled Actions as In Progress; check History and Overdue recomputation. (D-104) | NOT TESTED |
| AC-94 | Proposed: A→A creation is rejected; A→B and B→A persist as two links. (D-105) | NOT TESTED |
| AC-95 | Proposed: Demonstrate automatic rolling 30-day backups, expiry, restore integrity, ≤4-hour recovery data loss in recoverable scenarios and warnings about insufficient Host disk; seven-day Trash recovery remains independent. (D-106) | NOT TESTED |
| AC-96 | Proposed: Authorized user exports PDF, Excel and JSON; an unauthorized outsider cannot access/export merely by entering a name; exported files include only the chosen PDCA. (D-107) | NOT TESTED |


## 10. Important Risks

| Risk | Potential consequence | Proposed mitigation to define | Verification TBD |
|---|---|---|---|
| Concurrent edits overwrite changes | Lost work or misleading PDCA | Restrict concurrent changes to one editor per Node (D-027) and one editing tab per collaboration Session/PDCA (D-031, Closure-03) | Multi-user and multi-tab pilot test |
| LAN disconnect during unsaved Auto-save | Lost work or accidental overwrite after reconnect | Stop editing, preserve local pending draft, verify lock/current Node, require review/confirmation (D-029, D-030) | Disconnect/reconnect with unsaved text; check no false saved status and no overwrite |
| Open editing causes accidental deletion/change | Loss of records or reasoning trace | Saved Node version restore (D-033/D-034), soft-delete Trash and seven-day recovery (D-035–D-039); external backup retention TBD | Controlled history, Trash, restore, expiry and linked-Node tests |
| Node reclassification wrongly replaces content or breaks graph links | Existing evidence/relationships are lost when a hypothesis becomes a fact or is reversed | Keep same Node identity and all content/edges on category change; log and permit category-only restore (D-076/D-079) | Reclassification, live collaboration and category-history-reversal tests |
| Status tracking is confused with mandatory Status & Result Node links | Users must create redundant Node records before reporting Action progress | Distinguish Action's current structured Status from independent Status & Result evidence Node; Completed has no mandatory result/evidence link (D-086/D-088) | Change statuses without Result Nodes and verify separate result linking still works |
| Blocked actions are reported as canceled or completed | Follow-up work is missed or misclassified | Keep five fixed Action states with Canceled and Blocked separate (D-087); record each change (D-089) | Exercise all five choices and sequential history audit |
| Optional action metadata becomes mandatory | Early-stage Action brainstorming is blocked | PIC and Due Date fields are optional, separately editable and can be added later (D-085) | Save Action with text only, then update fields |
| Overdue flag misclassifies Blocked or completed Actions | Users miss late tasks or see misleading warnings | Calculate Overdue only from date-only deadline and current nonterminal status, never mutate status or notify automatically (D-090/D-091) | Boundary-of-date checks for each of five states, absent Due Date and blocked cases |
| Default Status rewrites saved Action state | Previously Completed or Blocked items revert to Not Started after reopening | Use Not Started only upon Action creation, never on later save/reload (D-093) | Create, change, reopen and verify state persistence |
| Schedule edits lack traceability | Repeated Due Date postponement cannot be investigated | Maintain Due Date before/after audit with self-reported editor and time (D-095) | Enter/clear/change dates multiple times; inspect event order |
| Long-lived record histories are prematurely trimmed | Investigation provenance lost | Keep approved history for record lifetime including recoverable Trash; backup retention separately defined (D-097) | Check old histories and final purge |
| Removing an image damages unrelated evidence | Other Node contents or photos lost | Image removal must affect only the selected attachment, without requiring extra per-image audit/Undo (D-098) | Delete one of multiple images |
| JSON mistaken for complete backup containing photos | External JSON cannot recreate image evidence | Explicitly export image references only and retain separate full-dataset Backup (D-099/D-101) | Inspect JSON content and verify no binary images |
| Action-only data lost after type changes | PIC, schedule and progress disappear after switching back to Action | Preserve/restore hidden Action fields and all histories during reclassification (D-102) | Action→Fact→Action with original data intact |
| Completed/Canceled tasks cannot resume | Real reopened work requires new Action and breaks original history | Permit direct status reopening; keep Status history and derived Overdue behavior (D-104) | Completed/Canceled→In Progress tests |
| Invalid self-loop distorts graph | A→A yields unclear cause/effect links | Disallow same-Node directed edge; keep different-Node directed cycles (D-105) | Reject A→A, allow A→B→A |
| Thirty-day Host-only backups fill disk or become unusable | No valid restore points; failure to satisfy RPO/RTO | Check storage/restore reliability; rolling 30-day expiration; no silent failure (D-106) | Backup size/capacity and restore/expiry tests |
| Broad exports cause external disclosure | Sensitive internal information is downloaded | Authorize access independently of self-entered names, follow IT information handling (D-107) | Authorized export and unauthorized access rejection |
| Isolated or initially empty projects are rejected | Early-stage PDCA brainstorming or data capture is blocked | Support empty PDCA saves and zero-edge Nodes without warnings/forced linking (D-075/D-077) | Empty PDCA create/reopen and isolated Node persistence tests |
| Cross-PDCA copying or move implemented despite scope exclusion | Unexpected project data boundary crossing and misleading history/link ownership | No built-in Node copy/move between projects; manual recreation only (D-078), no cross-PDCA links (D-041) | Verify transfer actions are absent and original Node remains unchanged |
| PDCA names collide or rename breaks Node data | Same-title projects or changed titles lead to intermingled data or missing records | Require a stable unique internal PDCA ID, allow duplicate titles, and retain that ID/data on rename (D-082/D-083) | Create same-name PDCAs, rename one and compare content/ID |
| Search only matches PDCA names, hiding important old findings | Historical Fact/Action text is effectively undiscoverable | Include accessible Node text search and identify the matching Node and parent PDCA (D-080) | Query terms only inside Node content, verify in-app retrieval |
| Department-neutral storage accidentally weakens Pilot department scoring | False Pilot PASS based on pooled results only | Keep the participant's department in *test evidence* independently from PDCA records; preserve per-department ≥80% rule (D-012/D-084) | Verify test reports still compute each department separately |
| Inconsistent use between departments | Failure of common factory standard | Shared categories and pilot learning | Cross-department sample cases |
| Usability too complex for casual users | Low adoption | Full-feature desktop Pilot readiness; common novice tasks and real operational scenarios (D-050, D-052, D-053), with all critical tasks and ≥80% of standard tasks required per passing participant (D-054) | Pilot scored tasks, real departmental case observations and user feedback |
| Large PDCA graph becomes unreadable or slow with simultaneous edits | Core reasoning and collaboration become impractical | Exercise a ~200-Node case with ~10 concurrent editors and test shared Hybrid Auto/Manual Layout (D-058/D-059); quantitative latency targets pending | Scenario-based load, link traceability and graph-position persistence checks |
| Concurrent add/delete of the same relationship or duplicate edges | Lost graph meaning, contradictory results or duplicate arrows | Enforce unique ordered-pair links and conflict-safe concurrent operations (D-063/D-064); preserve change history and link restoration (D-061) | Multi-user same-edge races, reverse-edge case and deletion/restore tests |
| Cyclic links cause infinite traversal or unusable traces | Frozen UI and misleading PDCA reasoning | Allow cycles but make traversal cycle-safe without blocking valid links (D-062) | Large connected cyclic graph backward/forward trace checks |
| Three-day Pilot misses intermittent reliability failures | Overestimate stability and readiness for factory rollout | Keep all mandatory hard gates and explicit limitations; 3 working days is a bounded Pilot, not proof of long-term reliability (D-056) | Record test coverage and residual risks in GO/REFINE/NO-GO decision |
| Pilot retest scope omits affected regressions or allows a failed gate to be waived | Critical functionality may remain unsafe despite a GO decision | The Project Owner chooses retest breadth but failing/invalidated hard gates require evidence of PASS, and company approvals still apply (D-070/D-071) | Review retest impact statement, regression evidence and GO sign-off |
| Forced department adoption obscures value or blocks local autonomy | Unnecessary rollout friction | Make all factory departments eligible after GO but do not require any to start (D-072) | Verify access without compulsory department onboarding |
| Dormant knowledge records removed or hidden automatically | Loss of long-term PDCA historical learning and traceability | Do not auto-archive/delete on inactivity; preserve manual delete and seven-day recovery (D-074) | Retrieve and edit a long-idle record; inspect lifecycle events |
| Sensitive factory information exposed | Confidentiality or compliance impact | Internal access and factory IT/security review | Access validation |
| Shared local host affects Project Float Monitor | Resource contention, port/configuration conflicts or correlated downtime | Check existing host capacity and Float Monitor dependencies with IT before DESIGN | Co-hosting feasibility and non-disruption test (proposed) |
| Interim laptop is unavailable or later replaced | Temporary service outage or risk to locally stored PDCA records | Define laptop security/availability and data preservation for host transition | Proposed interim-host access and data-continuity checks |
| Host migration misses images or graph relationships | Lost evidence or broken reasoning trace after moving from laptop to local server | Define complete migration scope, backup, and integrity verification | Proposed before/after text, relationship, and image retrieval checks |
| Local Host backup and primary data are lost together | Complete loss of saved PDCA records despite automatic backups | Owner-approved Host-only backup constraint (D-046) explicitly accepts this residual risk; recovery possible only while usable backup remains. Validate scope and restore process (D-045) | Test restore from a surviving local backup; separately record no protection against total Host storage loss |
| Four-hour recovery-point objective missed or unusable local backup | More than four hours of saved work lost after recoverable incident | Schedule and validate on-Host backup to meet ≤4h RPO (D-068) and verify restore integrity; explicitly retain total Host-storage-loss limitation | Controlled backup-age and full-dataset restoration test |
| Lack of backup administrator during outage | Restore takes longer than one working day | Require primary/alternate operational ownership (D-067) and rehearse restore-to-service against ≤1-working-day RTO with available backup/hardware (D-069) | Admin coverage and timed recovery exercise |
| Unapproved clients connect to accessible LAN service | Factory information seen/modified by unauthorized parties despite display-name entry | Restrict to authorized factory LAN desktop machines, block Internet/VPN direct entry, obtain company IT/network controls and approval (D-066) | Network access boundary/unauthorized LAN tests |
| Expired Trash records remain inside retained backups | Deleted Node/PDCA data may remain recoverable outside the active application even after seven-day purge | Separate active data expiry (D-036/D-044) from backup retention; define compliant retention/purge handling with IT before deployment | Confirm backup policy does not misrepresent irreversible erasure |

**PDCA-level deletion risk (D-044):** Deleting the whole project affects its contained Nodes and internal links; show clear project-level warning using standard safe-delete UX, preserve as a recoverable unit for seven days, and keep backup-retention policy and final purge validation explicit.
## 11. Definition of Done

**DEFINE exit — owner-approved, complete (v0.38, independent review and explicit DESIGN transition):**
- [x] Problem, intended factory users, core seven-category PDCA method, constraints and desired outcomes described (§1–§5).
- [x] Existing 107 approved product Decisions remain intact; all confirmed Initial Scope behavior remains binding, including D-050 and all Pilot Hard Gates (D-009/D-065).
- [x] Seven Node categories and their boundary cases defined with examples; no forced PDCA phase classification (Closure-01).
- [x] Initial Scope frozen, five named deferred capabilities explicitly out; one consolidated included-capability inventory recorded (Closure-02).
- [x] Display Name / automatically generated Session ID / duplicate-name and shared-PC draft constraints clarified without adding authentication (Closure-03).
- [x] Node/PDCA Delete/Restore/Automatic Purge Audit scope approved; post-purge audit retention to DESIGN with IT (Closure-04).
- [x] Project Owner + AI Coding Agent selected as development model, with admin and maintainer appointments scheduled before their applicable readiness gates (Closure-05).
- [x] One-page what-it-does/what-it-does-not-do scope confirmed by Project Owner (Closure Patch).
- [x] Contradictory/stale text addressed: optional PIC in AC-62; no A→A self-link; confirmed success thresholds; G-01..G-12; scope/test separation; Node title + content in search/exports; remaining Unknowns narrowed.
- [x] **Separate explicit Project Owner authorization to ENTER DESIGN granted on 2026-11-05.** Scope is restricted to UI/UX DESIGN and mock-data prototyping; BUILD is explicitly not authorized.

**DESIGN exit and BUILD carry-forward**
- [x] UI baseline, follow-up interactions, lifecycle/operating decisions and acceptance criteria recorded in §7 and the linked design evidence.
- [x] Reviewed readiness for the Increment 1 decision. Separate owner approval is required before starting BUILD.
- Select maintainable and license-compatible zero-new-spend dependencies at increment entry. Verify browser/session behavior, large PDF pagination, storage, recovery and environment constraints at the applicable increments. Obtain company IT/security authorization for work on the factory environment and identify the administrators and technical maintainer at the gates in Closure-05.

**VERIFY / Official Pilot readiness and GO — must be satisfied at those later stages:**
- Select the additional 1–2 factory departments, actual first-time testers (≥5 per department), actual cases (≥1 per department) and record evaluator roles without introducing a PDCA-level department field.
- Complete Pilot task scripts/critical task tagging, evidence plans, all in-scope readiness tests (D-050), Hard Gates including G-11, ~200-Node/10-editor test, RPO/RTO restore tests, seven-day purge and thirty-day backup expiry via appropriate pre-Pilot time simulation, and cross-department usability scoring.
- Owner's GO/REFINE/NO-GO remains subject to all passed mandatory gates, agreed usability thresholds and independent company IT authorization (D-070/D-071). No test is reported PASS without evidence.

**Ready to Release remains NOT MET:** BUILD 4 implementation and Windows CI evidence exist; Factory LAN verification, Official Pilot, production acceptance and company IT/security authorization remain NOT TESTED / NOT APPROVED.

## 12. Current Baseline

**Requirements baseline:** DEFINE v0.38 — approved Closure Patch; 107 Decisions remain preserved  
**Current lifecycle baseline:** DESIGN v0.10 accepted (2026-11-08); BUILD 4 accepted by Project Owner (2026-11-10) for subsequent Factory LAN verification with fictional data.  
**Current implementation status:** Windows Prebuilt + Recovery Hardening implemented at Draft PR #1, source commit `7cef97e7e798debaf470f601d240549f47f40b56`; Windows CI and clean-machine automated tests PASS. The PR remains unmerged; Factory LAN V-01–V-08, live Recovery/RPO/RTO drill, IT security acceptance, Official Pilot and Production Release are NOT YET APPROVED / NOT TESTED.  
**Rollout decision:** Pilot-first, with Cutting & Packing and 1–2 additional departments; following full Pilot PASS and the Project Owner's final GO decision (D-070), **all authorized factory departments can voluntarily start using the system**, with no mandatory adoption order or timetable (D-072). Specific Pilot departments/participants, detailed evidence scripts and IT/security operational approvals remain to be decided. The Hybrid Pilot and scoring rules are confirmed (D-053/D-054). Minimum sample size is ≥5 first-time users per department (D-011). The two-level exit policy (D-009), usability thresholds (D-010), and overall-plus-each-department task-completion evaluation (D-012) remain binding; Project Owner decides full vs targeted remedial retests (D-071).

**Delivery strategy:** Custom-build the application for the factory (D-013); existing market products are references, not purchase candidates for the core solution. Open-source libraries/frameworks are allowed, finished use is internal-only, and no new monetary spending is permitted (D-014). This is not a claim of zero internal labor or existing-infrastructure cost.

**Pilot identity and revision control:** The user enters an unverified name (no Microsoft account or password) for collaboration labels; saved Node text history and restore-as-new-version are required (D-032–D-034). Node category changes additionally require before/after history and category-only restore as a new change (D-079). Name entry does not replace internal access controls.

**Host operating expectation:** Use Phil’s laptop as the interim Host while powered on, with app and backup startup at boot and two-hour backups retained 30 days (§7). The later shared LAN server with Float Monitor requires its own IT setup, migration and validation. Preserve all saved PDCA data, images and document references through the transfer (D-019).

**Current approval boundary:** BUILD implementation using synthetic data has been accepted. Factory deployment, access to real data and Official Pilot still require their separate security/acceptance gates. Nothing in the automated CI results authorizes production operation.

### Historical DEFINE-stage requirement notes (2026-11-04; retained for traceability)

The D-035–D-107 summaries below record the scope and authorization language **as of the DEFINE stage**. Phrases such as “BUILD not authorized,” “DESIGN only” or “DEFINE only” describe the historical decision date; they are superseded for *current lifecycle status* by BUILD 4 acceptance above. The technical requirements and decision IDs remain authoritative; this editorial clarification does not change them.

**Node deletion:** D-035–D-039 establish recoverable Trash for seven days, automated final removal thereafter, authorized-user delete/restore, no cascade to other Nodes, and explicit confirmation identifying Node and relationship count. DESIGN is authorized for UI/UX with mock data only; BUILD is not authorized.
**Core PDCA boundary (D-040–D-044):** Keep discovery/search simple; links stay within one PDCA; each PDCA can contain multiple Problem Nodes; there is no project-level closure-based edit lock; whole-PDCA deletion uses seven-day recoverable Trash followed by automatic permanent removal. Fine UI/UX decisions follow modern web conventions during DESIGN. DESIGN is authorized for UI/UX with mock data only; BUILD is not authorized.
**Data protection/reporting (D-045–D-049):** Full-dataset automatic backups with restore capability are required, but their location is restricted to the Host; complete Host storage failure may destroy all recovery copies. Web viewing plus PDF hybrid visual-network-and-Node-detail export is required. New PDCA projects start blank; no duplicate/template feature in Pilot. Retention of backups is rolling 30 days (D-106); the two-hour cadence and example hybrid report are recorded in §7. Storage and restore validation remain part of VERIFY. DESIGN entry is limited to UI/UX and mock-data prototype; BUILD remains unauthorized.
**Pilot scope/testing (D-050–D-054):** All confirmed in-scope features must be present before the official Pilot; no Excel import; initial testing on Desktop Full HD 1920×1080 at 16:9 only. Use standardized novice tasks plus real departmental PDCA cases. Each tester passes only by completing all predesignated critical tasks and ≥80% of all tasks, without assistance; ≥80% of users overall and in each department must pass, and mean ease-of-use ≥4/5 overall. Critical task domains are confirmed by D-055; exact scripts still pending. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Pilot operational confirmation (D-055–D-059):** Mandatory critical tasks span Node creation/editing/linking, confirmation of automatic saving, and reverse Result-to-Problem trace. Official Pilot lasts three working days; use one real PDCA per department. Validate an approximately 200-Node linked PDCA with about ten concurrent users (test target, not creation cap); enable Auto Layout plus manually dragged, persistent and shared Node positions. Fine UX mechanics and numeric responsiveness gates remain for DESIGN/test protocol. Project is now in DESIGN (mock-data UI/UX only).

**Graph relationship semantics (D-060–D-064):** Connections are directional arrows with no mandatory link taxonomy; link creation/removal is recorded with the self-reported editor name and timestamp and removed links can be restored subject to validity; circular connections are allowed and must not cause endless traversal. Multiple collaborators may edit links simultaneously, with no silent overwrite. One active A → B edge is allowed, and B → A remains a separate permitted edge. Details of collision resolution and link-history retention are deferred. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Operational Hard Gates, access and recovery (D-065–D-069):** Require all agreed functions, concurrency/data integrity, backup/restore and internal-only access to pass, with no added numeric performance Hard Gate. Pilot is restricted to authorized factory LAN desktop computers, without Internet/VPN access. Phil has assigned team-level operational ownership to IT. IT assigns a primary and at least one alternate administrator within that team under Closure-05. Company infrastructure and access approval remains separate. A recoverable incident with usable local backups has a target RPO ≤4h and RTO ≤1 working day when backup and infrastructure exist; total Host storage loss remains outside assured recovery. The operating design is recorded in §7. Exercises remain scheduled for VERIFY.
**Pilot ownership, voluntary expansion and inactivity retention (D-070–D-074):** The Project Owner personally signs the final GO/REFINE & RETEST/NO-GO decision after accepted Pilot criteria pass; separate IT/security policy requirements still apply. If Pilot fails, Project Owner chooses a full rerun or targeted retest with appropriate regression checks, never waiving a failed Hard Gate. After GO, any authorized factory department may opt in without an enforced rollout order. No record-level PDCA Owner is mandatory (distinct from Action PIC). Inactive PDCA records remain normally searchable/editable with no idle-time Archive/delete; explicit user deletion retains seven-day recoverable Trash. DEFINE only; no DESIGN/BUILD authorization.
**Flexible PDCA authoring / Node classification (D-075–D-079):** Create and save a PDCA with no Nodes, and store unconnected Nodes freely without warning. Change a Node among the fixed seven categories directly and without confirmation, preserving its identity, text, evidence and all relationships. No built-in Node move or copy between PDCA projects is in initial scope; manual recreation is permitted. Every category change is recorded with old/new category, unverified display name and timestamp, and a previous category can be restored as a new change without reverting current text or links. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Search, stable identity and factory-wide PDCA records (D-080–D-084):** Use one simple search for PDCA titles and Node text, showing matching project and specific Node where relevant, with opening via in-app navigation. Do not add PDCA/Node Share Link or Node deep-link features; ordinary source-document URLs inside Nodes remain allowed. A PDCA may contain zero Nodes but must have a nonblank name; duplicate names are allowed because each PDCA carries a stable unique internal ID. Authorized users can freely rename without mandatory name-history tracking while retaining all data. The PDCA record has no department attribute/grouping; Pilot users' **test** departments remain tracked to preserve existing per-department Pilot acceptance rules. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Action tracking and Status History (D-085–D-089):** An Action has separate optional PIC and Due Date and may be created using text only. An editable current Action Status is distinct from the Status & Result Node category and uses exactly five states: Not Started, In Progress, Completed, Canceled, Blocked (separate Canceled vs Blocked). Completed requires no result summary, evidence or linked Result Node. Every saved Action Status transition retains old/new status, self-entered editor name and timestamp for review; no dedicated one-click revert is in scope. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Action follow-up, dates and Overview (D-090–D-095):** Indicate Overdue (without altering Action Status or notifying anyone) when a dated Action is beyond the due calendar day and is Not Started, In Progress, or Blocked; Completed/Canceled and undated Actions are not Overdue. Due Date is date-only, overdue starting the next factory-local day. Every PDCA has its own Action Overview (no cross-PDCA master dashboard). New Actions default to Not Started; there is one optional free-text PIC. Changes to Due Date record before/after, self-entered editor name and time without a mandatory reason. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Node content, history and export (D-096–D-101):** Six non-Action categories use common title/text with optional images/links, without mandatory special fields. Approved change histories persist for the owning record lifetime including recoverable Trash; backup retention remains separate. Images can be added/removed without their own audit/Undo. Each selected PDCA can export PDF, Excel and JSON; JSON includes current graph/Actions and supported histories, images as references only, and no JSON import/restore. No required Markdown or bulk multi-PDCA export. DESIGN is authorized for UI/UX/mock-data only; BUILD is not authorized.
**Six final pre-audit decisions (D-102–D-107):** Action-only PIC/Due-Date/Status fields are retained hidden when reclassified away from Action and restored when changed back; Excel export has Nodes and Relationships sheets; Completed/Canceled Actions may be reopened without reasons and tracked in History; A→A links are disallowed but multi-Node cycles remain; Host-only automatic Backup has a rolling 30-day retention horizon, distinct from seven-day Trash, with recoverable RPO/RTO and disk/IT controls still required; every independently authorized factory user may export single-PDCA PDF/Excel/JSON. DEFINE audit completed and DESIGN UI/UX mock-data scope approved; BUILD not authorized.
**DEFINE Closure Patch v0.38 — approved, stage-gated:** Five owner-approved closure clarifications (Closure-01–05) define Node semantics and no forced PDCA phase; freeze Pilot in-/out-of-scope; establish Display Name vs autogenerated Session ID; add Node/PDCA Delete/Restore/Automatic Purge Audit with post-purge retention pending IT; and confirm Project Owner + AI Coding Agent builder model. Product scope was reconfirmed in plain language; documentation inconsistencies corrected. Administrator appointments, infrastructure/access checks, technical design and test evidence remain stage-specific work. DEFINE→DESIGN authorization has **not** been granted.
## 13. Important Decisions

| ID | Decision | Reason | Date |
|---|---|---|---|
| D-001 | Move from Excel row/cell-heavy PDCA toward individually linkable PDCA nodes | Existing format obscures relationships and action tracking | 2026-11-04 |
| D-002 | Standardize on seven named categories; free many-to-many linkage; no sub-types yet | Common reasoning structure while retaining flexibility | 2026-11-04 |
| D-003 | Target one browser-based central PDCA platform for all factory departments | Shared standard, ease of use, common knowledge | 2026-11-04 |
| D-004 | All authorized users can view/create/edit across departments | Open collaboration rather than department ownership restrictions | 2026-11-04 |
| D-005 | Eligible users are internal factory personnel only | Intended organizational boundary | 2026-11-04 |
| D-006 | Roll out to a pilot first; evaluate before factory-wide expansion | Validate adoption and effectiveness at lower risk | 2026-11-04 |
| D-007 | Remain in DEFINE; hold implementation and technology decisions | Scope and success measures not yet approved | 2026-11-04 |
| D-008 | Pilot with Cutting & Packing plus 1–2 additional departments, then evaluate before factory-wide expansion | Test the shared PDCA standard across departments while controlling rollout risk | 2026-11-04 |
| D-009 | Pilot acceptance policy: Functional Excellence + Practical Usability; all agreed hard gates and usability threshold must pass, while documented and owner-accepted minor non-blocking defects may remain | Avoid declaring success solely on functional completion while retaining proportionate engineering rigor | 2026-11-04 |
| D-010 | Ease-of-use Pilot thresholds: ≥80% of first-time users complete agreed essential tasks without assistance; average ease-of-use rating ≥4/5 | Require demonstrable usability before broad factory rollout | 2026-11-04 |
| D-011 | Pilot usability test population: at least 5 first-time users in each participating department (Cutting & Packing plus 1–2 others) | Include multiple perspectives from each department in the pilot | 2026-11-04 |
| D-012 | Require independent task-completion rate ≥80% in the pooled overall pilot population AND separately in every participating department; mean ease-of-use rating ≥4/5 remains an overall criterion | Ensure one department's strong performance cannot mask another department's usability failure | 2026-11-04 |
| D-013 | Custom-build THE NODE OF PDCA for factory-specific needs; do not buy/adopt a new packaged PDCA/QMS/whiteboard product as the core solution | Owner explicitly chose a purpose-built system over purchasing a new tool | 2026-11-04 |
| D-014 | Open-source libraries/frameworks permitted; final product for authorized internal company use only; no new monetary spending on software, subscriptions, services or infrastructure | Owner confirmed internal-only, zero-spend custom-build constraint | 2026-11-04 |
| D-015 | Temporary unavailability while the host computer is off is acceptable; no always-on or automatic failover requirement | Keep availability expectations proportionate to existing resources | 2026-11-04 |
| D-016 | Application must automatically become available after the host computer is powered on, without manually launching the application | Reduce operational steps for internal users | 2026-11-04 |
| D-017 | No fixed operating hours: THE NODE OF PDCA should be available whenever its host is on. Intended host is a planned shared company LAN local server for Project Float Monitor and THE NODE OF PDCA, not yet set up or verified; pending IT and capacity checks | Reuse existing internal resources without new spending; avoid prescribing implementation prematurely | 2026-11-04 |
| D-018 | Owner's currently available laptop is the intended interim host while powered on, before the planned shared LAN local server is ready; feasibility remains unverified | Enable initial testing using existing equipment without assuming infrastructure is already operational | 2026-11-04 |
| D-019 | All previously saved PDCA information must transfer from the interim laptop to the planned local server, preserving node text, relationships, stored images and supporting document references | Prevent loss of work, evidence, and traceability when the host changes | 2026-11-04 |
| D-020 | Support screenshot/workplace-photo evidence; estimate about 50 images per Problem/PDCA case across its nodes (not per Node), without imposing a hard image count limit; automatic image compression acceptable if legibility is retained | Reflect shop-floor evidence patterns without artificially restricting investigations | 2026-11-04 |
| D-021 | Node text is normally a few short paragraphs; 10,000 characters per Node is a suggested upper guideline, not yet a hard validation limit | Capture actual writing needs without prematurely specifying UI or data storage | 2026-11-04 |
| D-022 | Store images as evidence, but do not upload/duplicate other file types; attach hyperlinks to original PDF/Excel/Word/other documents rather than copies. Host migration preserves links, not the external documents | Keep authoritative source files outside the PDCA system while minimizing storage duplication | 2026-11-04 |
| D-023 | Optional pasted references may point to factory Microsoft services, LAN network shares, or public/other internet information and data sources. Users manually cross-check validity; no automated link verification or provider integration required. Link protocol/browser support is a lower-priority implementation check rather than a DEFINE blocker | Preserve simple copy-paste workflow and avoid unnecessary integration scope | 2026-11-04 |
| D-024 | Pilot working scenario: approximately 10 Cutting & Packing staff may simultaneously access/review one PDCA case during a table meeting (clarified by D-025 to include active editing by all 10); not a factory-wide user cap | Set realistic same-PDCA collaboration workload | 2026-11-04 |
| D-025 | All 10 meeting participants can open and actively edit the same PDCA from separate computers simultaneously; no user's changes may be silently overwritten/lost | Enable genuine concurrent collaborative PDCA editing rather than passive group review; live visibility defined by D-026, conflict UX remains open | 2026-11-04 |
| D-026 | Excel-for-the-web-like live collaboration: identify the participant currently editing a Node and automatically show completed edits on all other open clients without Refresh, for the 10-person shared PDCA Pilot. No per-keystroke requirement or precise latency target yet | Preserve awareness and shared context in meetings without manual reloading; same-Node protection defined in D-027 | 2026-11-04 |
| D-027 | Approved temporary Node-level edit lock for Pilot: edit different Nodes concurrently; editing a Node reserves it to one user, other users see editor and cannot edit it until released; release at edit completion and eventually on disconnection/abandonment without indefinitely blocking or losing saved work. Timeout/unsaved changes policy TBD | Protect factual PDCA content from semantic conflicts while supporting 10-person real-time team collaboration | 2026-11-04 |
| D-028 | Adopt Excel-for-the-web-like automatic saving for Node edits rather than a manual Save button, with clear saving/saved/failure indications; persistence success must not be claimed for unsaved work. Disconnection clarified by D-029/D-030 | Make routine PDCA editing effortless while guarding against unnoticed loss of work | 2026-11-04 |
| D-029 | During Pilot LAN/host disconnection, pause further editing and warn user; previously saved work remains preserved and editing resumes after validated reconnection, without full offline authoring | Avoid ambiguous stale writes and lost-update risk during unstable connectivity | 2026-11-04 |
| D-030 | Preserve already-typed unsaved text temporarily on the local client; after reconnect, re-check Node/edit access and present recovered draft for explicit user review/confirmation before saving, never silently overwriting shared updates | Avoid losing partially entered PDCA evidence and prevent unexpected overwrites | 2026-11-04 |
| D-031 | Allow multiple tabs showing the same PDCA and receiving automatic updates, but only one active editing tab per collaboration Session per PDCA (Closure-03); switch editing tab after checking save status and permit safe recovery if the original tab closes | Keep multi-view review flexible without self-conflicting concurrent edits | 2026-11-04 |
| D-032 | Pilot users enter a self-chosen display name with no password or Microsoft account; show it for editor/history labels but not as verified identity; secure internal access separately | Minimize friction for small Pilot group without pretending usernames authenticate people | 2026-11-04 |
| D-033 | Store past saved Node text versions with editor-entered name and modification time | Allow review of changes and prior content | 2026-11-04 |
| D-034 | Direct restore from an earlier saved Node version creates a new version while preserving the former current version and intervening history | Reverse mistakes without destroying audit trail | 2026-11-04 |
| D-035 | Soft-delete Node into recoverable Trash instead of immediate permanent deletion | Allow recovery from mistaken removal | 2026-11-04 |
| D-036 | Restore soft-deleted Nodes within seven days; automatically permanently delete them after that period | Limit Trash retention while protecting recent work | 2026-11-04 |
| D-037 | All authorized internal users may soft-delete and restore Nodes; no manual permanent deletion before expiry | Preserve open collaboration without premature irreversible action | 2026-11-04 |
| D-038 | Deleting a Node never deletes connected other Nodes; preserve hidden links during Trash, restore eligible links, and remove those links when the Node is finally purged | Protect PDCA relationships and prevent cascading deletions | 2026-11-04 |
| D-039 | Require delete confirmation showing Node name, relationship count and seven-day restore period | Reduce accidental deletion of connected Node information | 2026-11-04 |
| D-040 | Implement simple, familiar PDCA project search/discovery, without advanced search UI; defer ordinary modern UI/UX minutiae to DESIGN and focus DEFINE questions on high-impact product decisions | Keep Pilot usable without spending DEFINE time on low-impact interface choices | 2026-11-04 |
| D-041 | Initially allow Node relationships only within the same PDCA; do not allow links across different PDCA projects | Keep initial graph scope manageable | 2026-11-04 |
| D-042 | One PDCA can contain multiple Problem Nodes, with free links to other applicable Node categories within that PDCA | Support real operational cases involving several interrelated problems | 2026-11-04 |
| D-043 | No PDCA-level Completed/Closure status that locks editing; existing non-deleted PDCA projects remain editable | Avoid unnecessary lifecycle complexity in Pilot | 2026-11-04 |
| D-044 | Permit whole-PDCA soft delete with all contained Nodes/links, seven-day recoverability, then automatic permanent deletion; backup retention remains a separate unresolved policy | Allow safe removal of obsolete/mistaken projects without immediate loss | 2026-11-04 |
| D-045 | Automatically create restorable backups of the full saved PDCA dataset, including Nodes, relationships, images and history; exact backup schedule and restore validation remain undecided | Recover data after software or data corruption while local backup remains intact | 2026-11-04 |
| D-046 | Initially keep backups on the Host computer only; no off-host or cloud backup required, accepting loss risk from complete Host storage failure | Avoid additional infrastructure and spending while explicitly accepting the risk | 2026-11-04 |
| D-047 | Support exporting a PDCA project to PDF as well as viewing it in the Web Application | Facilitate meetings and management reports | 2026-11-04 |
| D-048 | All new PDCA projects begin blank; no Duplicate PDCA or Template System in Pilot | Keep initial creation workflow simple and scope controlled | 2026-11-04 |
| D-049 | Use a Hybrid PDF Report containing both the visual Node-link network and detailed Node information | Make reports suitable for high-level explanation and later reference | 2026-11-04 |
| D-050 | Begin the official Full-feature Pilot only when every agreed in-scope capability is implemented and preliminarily checked; no agreed capability intentionally left for after Pilot | Evaluate the complete intended solution rather than a partial core prototype | 2026-11-04 |
| D-051 | No one-time or ongoing Excel PDCA import. Start new PDCA records in the application; users may manually re-enter/copy Excel data when needed | Avoid unreliable mapping of old spreadsheet records to new node relationships | 2026-11-04 |
| D-052 | Target Desktop Web Browser only at Full HD 1920×1080, aspect ratio 16:9 during Pilot; no Mobile or Tablet support required | Focus usability and layout for actual desktop workstations | 2026-11-04 |
| D-053 | Pilot assessment combines standardized independent task tests across all departments with real PDCA work trials specific to each department | Measure comparable ease of use and actual operational fitness separately | 2026-11-04 |
| D-054 | A first-time tester passes only after finishing 100% of predesignated critical tasks plus ≥80% of every standardized task without help; overall and per-department eligible participant pass rates still ≥80%, mean ease rating ≥4/5 overall | Prevent poor performance on essential functions from being obscured by noncritical task scores | 2026-11-04 |
| D-055 | Critical standardized Pilot task types are create/edit/link Nodes, successfully Auto-save, and trace relationships backward from Result to Problem; individual testers must pass every critical task unassisted | Make core graph reasoning and persistence non-negotiable to usability acceptance | 2026-11-04 |
| D-056 | The official full-feature Hybrid Pilot duration is three working days, after all in-scope capabilities are ready | Keep testing focused and time-bounded while preserving agreed gates | 2026-11-04 |
| D-057 | Use one actual PDCA project per participating department in the real-work Pilot segment; two or three real PDCA projects overall | Exercise operational relevance without overloading the three-day Pilot | 2026-11-04 |
| D-058 | Test representative performance/usability with approximately 200 Nodes in one PDCA and roughly ten concurrent same-PDCA editors; 200 is not a maximum allowed count | Validate realistically complex linked investigations and collaborative usage | 2026-11-04 |
| D-059 | Support Hybrid Layout: automatic arrangement, manual Node dragging, and persistence/shared visibility of saved positions to other viewers; no silent conflict loss | Let teams efficiently arrange large visual networks while maintaining shared layout | 2026-11-04 |
| D-060 | Store directional source → target Node links with visible arrows, support forward/backward tracing, and require no link type classification | Make PDCA reasoning direction explicit while preserving simple relation modeling | 2026-11-04 |
| D-061 | Keep history of link creation/removal with self-declared editor name and timestamp, and enable recovery of accidentally deleted links where endpoints/rules allow | Protect the knowledge graph from accidental changes without requiring whole-PDCA rollback | 2026-11-04 |
| D-062 | Allow circular directed Node relationships without mandatory warning; cycle-aware traversal must not loop endlessly | Represent iterative PDCA reasoning freely while protecting navigation | 2026-11-04 |
| D-063 | Allow multiple users to add/delete links in a shared PDCA concurrently, with automatically visible committed changes and no silently lost conflicts | Preserve collaborative editing of the relationship graph without project-wide locks | 2026-11-04 |
| D-064 | Only one active A → B link per source/target ordered pair; reverse B → A remains independently allowed, including during parallel edits | Avoid redundant arrows while maintaining directional semantics | 2026-11-04 |
| D-065 | Confirm Full-feature plus Data Integrity Pilot Hard Gates: agreed in-scope features, Node/link correctness, concurrent work without silent loss, backup/restore and internal-only access must PASS; no extra numerical performance gate | Require complete, safe functionality without overfitting arbitrary response-time targets | 2026-11-04 |
| D-066 | Factory LAN Only for initial Pilot: access only from authorized desktop computers on internal LAN, no direct Internet or company VPN access; internal LAN membership and display name alone do not establish authorization | Limit system exposure while keeping Pilot simple and consistent with internal-only use | 2026-11-04 |
| D-067 | Require a primary administrator and at least one backup administrator for Hosting, backup, recovery and maintenance; replaces earlier discussion favoring IT as sole owner, while still allowing IT support and requiring applicable approvals | Avoid single-person dependency without assigning operational ownership exclusively to IT | 2026-11-04 |
| D-068 | Set RPO to no more than four hours for recoverable failures where valid on-Host backups remain accessible; schedule and check backups accordingly; total Host storage failure remains unprotected | Constrain potential loss of successfully saved PDCA records within accepted local-backup model | 2026-11-04 |
| D-069 | Set RTO to no more than one working day when recovery backups and needed infrastructure remain available; confirm feasibility with primary/backup admins and restore testing | Restore usable service within an operationally practical time after a recoverable outage | 2026-11-04 |
| D-070 | The user is THE NODE OF PDCA Project Owner and sole final product GO/REFINE & RETEST/NO-GO decision-maker after Pilot; all hard gates/usability must pass and applicable IT/security approval remains independent | Make accountable release decisions without an unnecessary approval committee or safety bypass | 2026-11-04 |
| D-071 | When Pilot fails, Project Owner selects either an entire repeat Pilot or targeted remediation/retest with regression checks on a case-by-case basis; failed Hard Gates require passing evidence before GO | Permit proportional retesting without compromising safety and usability requirements | 2026-11-04 |
| D-072 | After Project Owner GO, open access to authorized factory departments for voluntary use with no compulsory order, quota or mandated start date | Enable organization-wide access without forced adoption or artificial staged rollout | 2026-11-04 |
| D-073 | Do not require a PDCA-level Owner or project approval to create or collaboratively edit a PDCA; action-level PIC and system administrative roles remain separate | Keep knowledge capture open and remove unnecessary assignment friction | 2026-11-04 |
| D-074 | Keep PDCA records discoverable and editable regardless of inactivity; do not automatically Archive, delete or issue idle-time notices; deliberate deletion still uses recoverable seven-day Trash | Preserve historical operational learning without hidden inactivity lifecycle changes | 2026-11-04 |
| D-075 | Allow users to create and save an empty PDCA without any Problem/Action/other Node; populate it later | Enable incremental investigation and brainstorming without forced initial data | 2026-11-04 |
| D-076 | Allow direct reclassification of any existing Node among seven categories without required confirmation or replacement, preserving contents, image/document evidence, existing links, identity and history | Allow evolving understanding without losing established PDCA reasoning | 2026-11-04 |
| D-077 | Allow creation and continued saving of standalone Nodes with no directed links, without requiring a connection or displaying a warning | Support staging facts and ideas before their logical relationships are known | 2026-11-04 |
| D-078 | Exclude cross-PDCA Node move and copy/duplicate features; manually recreating Node content in another PDCA is allowed | Preserve clear project boundaries and limit initial complexity | 2026-11-04 |
| D-079 | Track all Node category changes with prior/new category, entered editor name and timestamp; permit restoring an earlier category as a new history event while retaining current content/evidence/links | Preserve reasoning provenance and safely reverse misclassification | 2026-11-04 |
| D-080 | Search saved PDCA names and text inside accessible Nodes, showing matching PDCA and Node and allowing in-app opening without advanced search | Make long-lived PDCA reasoning retrievable beyond project titles | 2026-11-04 |
| D-081 | Do not implement direct/share link or copy-link capabilities for PDCAs or Nodes, nor Node-specific deep links; use homepage/search navigation instead, retaining pasted document references inside Nodes | Keep navigation and rollout simple without a separate sharing workflow | 2026-11-04 |
| D-082 | Require a nonblank PDCA title before saving, but allow duplicate names; assign a stable unique internal PDCA ID that identifies each record independently of its title | Avoid collisions or mixed-up PDCA data while supporting naturally repeated problem names | 2026-11-04 |
| D-083 | Permit authorized users to rename a PDCA freely without required confirmation or extra name-change history while preserving unique ID and every stored Node/relationship/evidence record | Support evolving project terminology without damaging graph records | 2026-11-04 |
| D-084 | Do not have a PDCA-level department field, department list or grouping in initial scope; keep one shared factory collection and distinguish departments only in separate Pilot participant/scenario data | Avoid unnecessary department taxonomy and maintain open factory-wide collaboration | 2026-11-04 |
| D-085 | Action Node has distinct optional PIC and Due Date fields; a text-only Action is valid and those fields may be filled later | Keep early Action capture flexible while preserving follow-up responsibility and scheduling | 2026-11-04 |
| D-086 | Each Action Node has its own structured Status field, distinct from the Status & Result Node category and not dependent on creating a Result Node | Make Action progress directly visible while retaining PDCA outcome/evidence links | 2026-11-04 |
| D-087 | Action Status has exactly five selectable values: Not Started, In Progress, Completed, Canceled, Blocked; distinguish Canceled from Blocked | Standardize work progress language and prevent confusion between temporary obstacles and canceled actions | 2026-11-04 |
| D-088 | Users may mark Action Completed immediately with no mandatory result text, evidence attachment or Status & Result Node linkage | Keep progress updating simple without forcing documentation before setting completion | 2026-11-04 |
| D-089 | Keep a reviewable history for every saved Action Status transition, including previous/current values, self-entered editor name and timestamp; no dedicated history-based revert required | Preserve traceability of workflow progress and blockers without adding unnecessary revert UI | 2026-11-04 |
| D-090 | Show derived Overdue for dated Actions after their due date unless Status is Completed or Canceled, including Blocked; never change the Status or send notifications | Make late work visible without adding workflow states or alert complexity | 2026-11-04 |
| D-091 | Action Due Date is a calendar date only; the deadline lasts through that day, with Overdue eligibility starting on the next factory-local date | Keep scheduling simple while giving an unambiguous overdue boundary | 2026-11-04 |
| D-092 | Provide an Action Overview within each PDCA showing its Actions, progress and overdue items; no factory-wide consolidated Action dashboard | Enable fast within-case follow-up while preserving per-PDCA graph scope | 2026-11-04 |
| D-093 | Initialize every new Action Node with Status Not Started automatically; allow subsequent changes to the other approved Action states | Eliminate unnecessary setup while ensuring a meaningful initial Status | 2026-11-04 |
| D-094 | Use one optional primary PIC as a plain text field per Action; others may be identified in Action content, not separate mandatory PIC slots | Make responsibility clear without complex assignments or restricting collaboration | 2026-11-04 |
| D-095 | Log old/new Due Date, editor's self-entered name and timestamp for every Due Date modification; no reason is mandatory | Retain visibility of deadline postponements without additional compulsory fields | 2026-11-04 |
| D-096 | For the six Node categories other than Action, use common title/name and free-text content, with optional attached images and external document links; do not require type-specific structured fields. Action's distinct PIC, Due Date and Status rules remain. | Reduce authoring friction while preserving flexible PDCA reasoning. | 2026-11-04 |
| D-097 | Retain approved Node text revisions, Node-category changes, directed-link create/delete events, Action Status changes and Action Due Date changes for as long as the owning Node/PDCA remains retained, including seven-day recoverable Trash. No automatic 1-/3-year history expiry. On final permanent deletion remove that record's live application history. Retained backup snapshots are subject to a separate unresolved backup retention/erasure policy; no special image deletion audit is implied. | Keep complete reasoning and progress traceability while PDCA records exist. | 2026-11-04 |
| D-098 | Authorized editors may add or remove individual Node image attachments without separately recording a per-image add/remove audit event and without a dedicated image-level restore feature; other attached images, Node content, graph edges and already confirmed histories remain intact. Existing Node/PDCA Trash and whole-system backup still apply. | Keep evidence editing straightforward without adding image-specific history machinery. | 2026-11-04 |
| D-099 | Support the already approved hybrid graph-plus-details PDF report, structured tabular Excel export, and machine-readable JSON export for a PDCA. Markdown is not mandatory in initial scope. None of these formats substitutes for the automatic full-system Backup/Restore. | Serve management presentation, spreadsheet analysis and structured data reuse. | 2026-11-04 |
| D-100 | Each user-facing export contains exactly one selected PDCA's records; no multi-PDCA batch, combined export or factory-wide database export is required. The separate system-wide backup remains unchanged. | Keep user-facing extraction bounded to the specific investigation. | 2026-11-04 |
| D-101 | For a single PDCA, JSON includes current PDCA identity/title, Node IDs/categories/text, Action PIC/Due Date/Status, directed edges, source-document hyperlinks and retained approved text/category/link/Action-status/Action-due-date histories. Image attachments appear only as references/metadata, not embedded binary images; the JSON may not provide accessible photos outside the host. No JSON Import, Restore or ZIP-with-images feature is approved. Schema and trashed-data inclusion remain future implementation questions. | Preserve machine-readable graph traceability without implying a self-contained media/restore package. | 2026-11-04 |
| D-102 | When a Node is reclassified from Action to another type, preserve but hide its Action-specific PIC, Due Date and Status. If reclassified back to Action, show those retained values, rather than reset or clear them. Preserve the existing Node ID, contents, images, document links, graph relationships and all agreed histories. | Maintain Action tracking through iterative PDCA categorization. | 2026-11-04 |
| D-103 | Per-PDCA Excel export has two worksheets: Nodes and Relationships. Nodes lists Node ID, category, text and applicable Action PIC/Due Date/Status; Relationships lists existing directed Source → Target Node links with stable IDs. History worksheets are not required in Excel; approved saved histories remain available in JSON (D-101). | Enable tabular analysis of Nodes and graph structure without excessive worksheets. | 2026-11-04 |
| D-104 | An Action in Completed or Canceled may be changed back to another of the five approved statuses (including Not Started, In Progress or Blocked) without a mandatory reason or approval. Log each change in existing Status History (D-089/D-097). Recompute Overdue based on Due Date and new current Status (D-090/D-091). | Enable iterative action follow-up without locking tasks prematurely. | 2026-11-04 |
| D-105 | Do not allow a directed relationship from a Node to itself (A → A). Directed cycles involving two or more different Nodes remain allowed (A → B → A), following D-062. Apply to edge creation, recovery and saved/exported active graph structure while maintaining single-edge-per-ordered-pair rule (D-064). | Prevent unhelpful self-loops without prohibiting valid cause/effect cycles. | 2026-11-04 |
| D-106 | Maintain automated full-dataset backup snapshots on the Host for a rolling 30-day retention window and remove older snapshots according to the retention procedure. Preserve adequate and valid restore points to achieve the approved recoverable RPO ≤4 hours and RTO ≤1 working day (D-068/D-069). Validate Host storage capacity and backup integrity; failure must not be silent. Whole Host data/storage destruction remains an accepted unrecoverable risk (D-046). In-app Node/PDCA Trash recovery remains seven days, not 30 days; backup copies of purged data may survive within the 30-day backup window pending company IT erasure policy. Exact backup cadence, disk management and deletion compliance require DESIGN/IT review. | Balance recovery flexibility with bounded local storage and existing 4-hour RPO. | 2026-11-04 |
| D-107 | Any independently authorized internal factory user who may access a PDCA can export that PDCA as PDF, Excel or JSON. No export-only administrator permission or file-format tier is required. User-entered display names are not authentication; the factory LAN/application access boundary and company information security obligations still control who may use the system. Export remains per single PDCA (D-100) with JSON image references only (D-101). | Align export with open collaboration while upholding factory information controls. | 2026-11-04 |

## 14. Change History

| Version | Change | Reason | Date |
|---|---|---|---|
| DEFINE draft v0.1 | Replaced template placeholders with confirmed user decisions and proposed pilot scope / criteria | Establish traceable requirements before DESIGN | 2026-11-04 |
| DEFINE draft v0.2 | Confirmed pilot group spans Cutting & Packing plus 1–2 other departments; cross-department acceptance scenario updated | Test common standard before scaling | 2026-11-04 |
| DEFINE draft v0.3 | Confirmed the pilot evaluation policy, distinguished mandatory gates from proposed metrics, and documented GO/REFINE/NO-GO logic | Establish decision policy before selecting thresholds and test population | 2026-11-04 |
| DEFINE draft v0.4 | Approved quantitative ease-of-use targets and separated confirmed thresholds from unapproved measurement procedure | Define measurable pilot exit requirements without prematurely specifying test protocol | 2026-11-04 |
| DEFINE draft v0.5 | Confirmed ≥5 first-time usability testers per Pilot department; added a proposed task-based protocol and identified aggregation decision | Make usability testing actionable while retaining DEFINE-stage uncertainties | 2026-11-04 |
| DEFINE draft v0.6 | Confirmed ≥80% task-completion criterion must pass both overall and separately for each pilot department | Avoid cross-department averages masking poor usability | 2026-11-04 |
| DEFINE draft v0.7 | Confirmed custom-build delivery strategy; reframed market research as benchmarking, not procurement, and left component/infrastructure policy open | Honor owner direction without prematurely starting DESIGN or BUILD | 2026-11-04 |
| DEFINE draft v0.8 | Confirmed open-source permission, internal-only deployment/use and zero-new-spend constraint; identified license and existing-infrastructure verification | Establish delivery constraints before technology selection | 2026-11-04 |
| DEFINE draft v0.9 | Confirmed host-off downtime tolerance and automatic service availability after host power-on (D-015, D-016) | Define operational behavior without choosing architecture | 2026-11-04 |
| DEFINE draft v0.10 | Confirmed no fixed operating window and intended reuse of Float Monitor's existing company LAN local server, subject to IT/capacity validation (D-017) | Record shared-host operational requirements without entering DESIGN | 2026-11-04 |
| DEFINE draft v0.11 | Clarified that the shared local server for Float Monitor and THE NODE OF PDCA is planned, not yet operational; owner intends IT-assisted setup attempt on 2026-11-05 | Avoid treating planned infrastructure as available or IT-approved | 2026-11-04 |
| DEFINE draft v0.12 | Confirmed owner's laptop as intended interim host while powered on, pending LAN/IT/capacity verification and data-continuity planning | Record staged hosting intent without beginning DESIGN or BUILD | 2026-11-04 |
| DEFINE draft v0.13 | Confirmed all saved PDCA data must survive host migration, including text, node relationships, images and document references (D-019) | Define data portability requirement before selecting database or file storage | 2026-11-04 |
| DEFINE draft v0.14 | Recorded screenshot/photo evidence expectations, a non-binding estimate of ~50 images per Problem/PDCA case, compression acceptance, and concise Node text with a suggested 10,000-character guideline (D-020, D-021) | Establish realistic content-volume expectations without selecting storage technology or enforcing unapproved limits | 2026-11-04 |
| DEFINE draft v0.15 | Confirmed hyperlink-only references to original factory-storage documents, with no non-image file uploads; identified storage-access validation questions (D-022) | Simplify data storage and preserve original document ownership without locking in a link protocol | 2026-11-04 |
| DEFINE draft v0.16 | Clarified user-pasted links can target Microsoft services, LAN shares, or internet sources; user validates correctness; link compatibility is not a DEFINE blocker (D-023) | Keep reference workflow lightweight and shift focus to important unresolved collaboration requirements | 2026-11-04 |
| DEFINE draft v0.17 | Recorded the approximately 10-person same-PDCA departmental meeting/review workload for Pilot, distinguished viewers from concurrently active editors (D-024) | Size the collaboration requirement from actual operations without guessing 10 simultaneous edits | 2026-11-04 |
| DEFINE draft v0.18 | Confirmed all 10 staff may actively edit the same PDCA from separate computers simultaneously (D-025); updated Pilot acceptance candidate | Distinguish multi-editor synchronization and data-integrity needs from merely concurrent viewing | 2026-11-04 |
| DEFINE draft v0.19 | Confirmed Excel-for-the-web-like automatic change visibility and visual indication of which Node is being edited, with no manual Refresh (D-026) | Define essential collaboration UX without committing to an implementation or hard latency SLA | 2026-11-04 |
| DEFINE draft v0.20 | Approved Node-level temporary edit protection with visible editor, concurrent editing of separate Nodes, and eventual release after disconnect without silent loss of saved changes (D-027) | Clarify real-time collision handling without selecting a locking algorithm or starting DESIGN | 2026-11-04 |
| DEFINE draft v0.21 | Confirmed automatic saving of Node edits like Excel for the web, without manual Save, with visible saved/saving/error states (D-028) | Establish a low-friction, loss-aware authoring requirement before DESIGN | 2026-11-04 |
| DEFINE draft v0.22 | Batched three approved collaboration decisions: stop editing on LAN loss, protect/confirm unsaved local drafts on reconnect, and allow multi-tab viewing with one edit tab per user/PDCA (D-029–D-031) | Reduce GitHub update overhead while maintaining data integrity and preserving DEFINE-only stage | 2026-11-04 |
| DEFINE draft v0.23 | Batched three confirmed DEFINE choices: self-entered display names without password/Microsoft login, saved Node edit history, and restore of old versions as new revisions (D-032–D-034) | Keep collaboration easy and errors reversible without equating labels with verified identities | 2026-11-04 |
| DEFINE draft v0.24 | Batched five confirmed Node deletion decisions: Trash soft delete, seven-day auto purge, open delete/restore, preserve neighboring Nodes and links, and explicit confirmation (D-035–D-039) | Set recoverability and graph deletion rules before DESIGN | 2026-11-04 |
| DEFINE draft v0.25 | Batched five confirmed DEFINE decisions: simple search/modern UX defaults, within-PDCA link scope, multiple Problems per PDCA, no closure-based edit lock, and seven-day whole-PDCA Trash (D-040–D-044) | Prioritize material product scope and minimize unnecessary UI-detail decisions | 2026-11-04 |
| DEFINE draft v0.26 | Batched automatic backup, Host-only storage, PDF export, blank-only PDCA creation, and hybrid PDF visualization plus details (D-045–D-049); future questions require three or more choices | Focus important DEFINE decisions and make accepted data-loss tradeoffs explicit before DESIGN | 2026-11-04 |
| DEFINE draft v0.27 | Batched five confirmed decisions: Full-feature Pilot readiness, no Excel import, Desktop-only Full HD 16:9, Hybrid standardized/real-case Pilot, and per-user critical-plus-80% task success (D-050–D-054) | Firm up meaningful Pilot scope and interpretation of existing usability thresholds without prematurely entering DESIGN or BUILD | 2026-11-04 |
| DEFINE draft v0.28 | Batched five confirmed Pilot and graph decisions: critical task categories, three-working-day duration, one real case per department, ~200 Nodes with ~10 editors, and Hybrid saved Auto/Manual Node layout (D-055–D-059) | Fix practical Pilot workload and essential visual-canvas behavior without authorizing DESIGN/BUILD | 2026-11-04 |
| DEFINE draft v0.29 | Batched five approved directed-graph decisions: directed untyped links, link event history and recovery, cyclic relationships, concurrent edge changes, and one active link per ordered pair (D-060–D-064) | Define link integrity, traceability and collaboration behavior without selecting implementation technology | 2026-11-04 |
| DEFINE draft v0.30 | Batched five accepted operating decisions: mandatory full-function/data integrity Hard Gates, factory LAN-only access, primary+alternate admin, RPO ≤4h and RTO ≤1 working day (D-065–D-069) | Set safe Pilot operation and bounded local backup recovery objectives without initiating DESIGN or BUILD | 2026-11-04 |
| DEFINE draft v0.31 | Batch D-070–D-074: Project Owner final Pilot GO authority, discretionary full/targeted failure retest with no Hard Gate waiver, voluntary factory-wide uptake after GO, no mandatory PDCA record Owner, and indefinite retention of inactive PDCA without automatic archival | Define the expansion governance and long-term ownership/retention model while staying in DEFINE | 2026-11-04 |
| DEFINE draft v0.32 | Batch D-075–D-079: empty PDCA creation, lossless free Node reclassification, isolated Nodes without warnings, exclusion of cross-PDCA Node move/copy, and category change history with category-only restore | Preserve flexible PDCA authoring while keeping Node identity and reasoning traceability; DEFINE only | 2026-11-04 |
| DEFINE draft v0.33 | Batch D-080–D-084: simple PDCA-name plus Node-text search, no PDCA/Node sharing/deep-links, mandatory but duplicate-friendly PDCA names with stable unique IDs, unrestricted title edits, and no PDCA department metadata | Improve retrieval and record identity while preserving factory-wide department-neutral collaboration and Pilot scoring | 2026-11-04 |
| DEFINE draft v0.34 | Batch D-085–D-089: optional PIC/Due Date on Action Nodes, independent Action Status, five fixed values, no compulsory results for Completed, and reviewable per-change Status History | Clarify lightweight Action follow-up and status audit without forcing evidence or changing overall PDCA graph modeling | 2026-11-04 |
| DEFINE draft v0.35 | Batched six confirmed Action tracking decisions: derived Overdue, date-only Due Date, per-PDCA Action Overview, Not Started default, optional single text PIC, and Due Date change history (D-090–D-095); future batches collect 6 decisions with two questions per turn | Strengthen practical Action follow-up and reduce repeated GitHub commits, while staying in DEFINE without authorizing DESIGN/BUILD | 2026-11-04 |
| DEFINE draft v0.36 | Batch six decisions D-096–D-101: simple non-Action Nodes, lifetime approved history, image edits without special audit, per-PDCA PDF/Excel/JSON exports and JSON current graph/history with only image references | Resolve authoring, traceability and export scope while remaining in DEFINE | 2026-11-04 |
| DEFINE draft v0.37 | Six owner-approved choices D-102–D-107: preserve hidden Action fields on reclassification, two-sheet Excel export, free reopening of closed Actions, disallow self-links, thirty-day rolling Host-only backups, export permitted for authorized factory users; proceed to DEFINE Completion Audit rather than starting another decision batch | Finalize core decisions and assess remaining DEFINE exit requirements before DESIGN | 2026-11-04 |
| DEFINE draft v0.38 — approved Closure Patch | Five owner-confirmed closure topics (seven Node semantics and optional phases; Pilot scope freeze; Display Name/Session; Delete/Restore/Purge Audit; Project Owner + AI Coding Agent delivery); consistency correction and reorganized DEFINE exit vs DESIGN/Pilot work without altering D-001–D-107 | Resolve material DEFINE ambiguity from independent Claude review while keeping DESIGN/BUILD unauthorised | 2026-11-04 |
| DEFINE v0.38 — independent follow-up audit documentation cleanup (N-01/N-03) | Reconcile three active per-user/per-PDCA references with Closure-03 Session-based editing; update two outstanding-owner/maintainer unknowns to reflect the confirmed Project Owner + AI Coding Agent builder model while retaining administrator, technical maintenance and capacity unknowns | Remove misleading implementation guidance without changing product scope or authorizing DESIGN/BUILD | 2026-11-05 |
| DESIGN entry v0.1 — owner-authorized UI/UX mock-data prototype only | Owner explicitly authorizes transition to DESIGN after DEFINE v0.38 Closure Patch and independent follow-up review; design will refine information architecture, seven-Node canvas/editor and workflows using fictional mock data with a separate UI baseline acceptance gate | Record the authorized lifecycle transition without silently authorizing BUILD, backend integration, production data processing or deployment | 2026-11-05 |

| DESIGN v0.10 — core UI/UX baseline accepted | Project Owner accepts the tested core mock-data interactions at commit `684bc50`; owner-reported B1–B5 and S1 are recorded in the acceptance evidence | Freeze the reviewed UI scope and preserve the separate remaining DESIGN and BUILD gates | 2026-11-08 |
| DESIGN closeout — ready for the Increment 1 decision | Record Phil’s workflow and data-governance design decisions, the IT handoff, four increment gates and separate VERIFY evidence requirements | Close DESIGN and prepare a separate authorization decision for the first saved-PDCA increment | 2026-11-08 |

---

# Decision Gates

## Ready to Build — MET; BUILD 4 subsequently authorized and accepted

- [x] **Problem and desired outcome.** §1–2 define traceable PDCA relationships, separate Action tracking, central persistence and collaborative use.
- [x] **Scope, constraints, thresholds and important unknowns.** Closure-02 freezes Pilot scope. §7 and the [four increment plan](design/DESIGN_PRE_BUILD.md#build-สี่ช่วงสำหรับพิจารณา) identify the accepted direction, acceptance checks and prerequisites. Increment 1 uses fictional data in an isolated development environment.
- [x] **DESIGN and accepted UI baseline.** §7 records v0.10 and the reviewed discovery, collaboration, recovery, History/Trash, Action Overview and export designs, with mock evidence and export samples.
- [x] **Material risks addressed in DESIGN.** The [IT handoff](design/IT_HANDOFF.md) records the Host/access responsibility and Phil’s Audit/Restore sign-off. The acceptance matrix covers stale writes, Session isolation and restore quarantine. Company approvals and actual safeguards must be verified at the applicable later gates.

**Before Official Pilot — VERIFY evidence:** Restricted access on the actual factory LAN (G-07/G-11), a complete restore drill meeting RPO ≤4 hours and RTO ≤1 working day (G-09/G-10), and a representative concurrent exercise with about 200 Nodes and ten editors in the same PDCA (D-058/G-05/G-12) are all **NOT TESTED**. See the [verification plan](design/DESIGN_PRE_BUILD.md#verify-ก่อน-official-pilot).

**BUILD 4 closed by the Project Owner on 2026-11-10.** The owner approved handoff of the Pilot package for factory LAN Test using fictional Demo data. Start with the [VERIFY runbook and evidence sheet](design/PILOT_VERIFY.md). Factory host, access, recovery and collaboration gates remain pending IT evidence. Official Pilot approval and the post-Pilot GO decision are separate gates.

## Lean Verification Roadmap — owner approved 25 November 2026

This is the current execution plan; it supersedes the earlier separate Gate III (Factory Laptop/LAN) and Gate IV (Dedicated Server) sequencing, not their acceptance requirements or historical evidence. Combine work and evidence, not permissions or pass criteria. Gate I/II engineering acceptance and WP-01–09 closure remain unchanged.

### Phase 1 — Server Readiness (former Gate III + IV)

- Prefer the final IT-approved Windows Server directly, if available. A temporary factory Laptop is optional preparation/fallback only; it is not a mandatory duplicate full verification. If the Server is unavailable, retain the existing synthetic Laptop route under IT authorization; later verify the target-dependent controls on the Server. No claim that IT Server is ready.
- Entry: exact Owner-accepted verified candidate; confirmed IT permission for the intended host, private IP/port, local NTFS/ACL, HTTP residual risk and synthetic-data scope. Existing authorization for synthetic Laptop testing does not itself authorize a Server installation. Obtain explicit IT and Owner confirmation of the actual Server synthetic execution before installation. No production deployment, real data, merge, release or Official Pilot at this point.
- Use one [Test Plan/Evidence Matrix](design/PILOT_VERIFY.md) covering all applicable IT-N01–N14, V-01–V-08, C-01–C-11, F-07, all pre-Pilot mandatory functional/security/data/recovery gates and operational readiness. IT-N04 remains N/A by selected design unless policy requires TLS (STOP and revisit ADR). Reuse valid evidence only where candidate, configuration, environment, dataset and risk are applicable; repeat affected checks when changed. CI and Laptop evidence do not substitute for target-dependent evidence.
- Verify actual network admission/revocation, all accepted functions, representative ~200 Nodes / 10 editors, no silent loss/overwrite, startup without interactive login, verified backups and restart, timed full recovery (RPO ≤4 h, RTO ≤1 working day with usable surviving backup and infrastructure), maintenance/rollback and named primary/alternate administrators and technical maintainer. Keep one writable authority. Follow D-019/R-15 and existing migration/rollback safety requirements; actual transfer if retained Laptop data needs moving, representative synthetic rehearsal for migration/rollback capability even when no live data transfer is needed. Never seed/overwrite a retained dataset. Record the absence of actual transfer as N/A only when justified; do not waive recovery/rollback evidence.
- Exit / STOP-GO 1: all applicable pre-Pilot mandatory controls demonstrated PASS; approved product scope ready, IT approves actual operational and permitted real-data scope, Owner explicitly authorizes Official Pilot and any initialization/cutover needed. Failed, missing or invalidated mandatory evidence blocks GO. Record any justified N/A; no silent waiver. Until separate GO, Real Data and Official Pilot HOLD.

### Phase 2 — Pilot & Final Acceptance (Official Pilot + Final Acceptance & Release V1.0)

- Conduct the already-approved full-feature Hybrid Pilot for three working days on the accepted Server. Cutting & Packing plus 1–2 departments; at least five first-time users per department; one approved real PDCA case per department; standardized unassisted tasks scored separately. Finalize task scripts/critical designations and survey before testing.
- Preserve D-050/D-053–D-058/D-065, D-068–D-073 and existing requirements: each participant passes only with 100% designated critical tasks AND ≥80% total standardized tasks unassisted; ≥80% passing users overall AND in each department; mean ease of use ≥4/5 overall; all accepted in-scope functionality and mandatory Hard Gates pass, including verified full-dataset restore and no silent concurrent loss. Reuse valid Phase 1 evidence where applicable; verify real-work applicability and recheck any invalidated/affected gate. No new quantitative performance target or mandatory rollout quota.
- Exit / STOP-GO 2: Project Owner makes explicit GO / REFINE & RETEST / NO-GO under D-070/D-071, with applicable independent IT/security approvals. Do not waive failed/untested mandatory gates. Owner chooses targeted or full Pilot retest as appropriate. Only after GO and explicit release authorization may merge, publish V1.0, production deployment/authorized voluntary factory-wide access and project closure proceed. Final Acceptance is the conclusion of Phase 2, not a separate redundant verification phase.

## Ready to Release — NOT APPLICABLE YET
Production release remains pending Phase 1 acceptance, Phase 2 Pilot evidence, Project Owner final GO and applicable IT approval. No permissions are granted by this roadmap revision alone.

---

# Lifecycle Reminder

`DEFINE → DESIGN → BUILD → VERIFY → OPERATE → LEARN`

Current stage: **DEVELOPMENT CLOSED by Owner, 7 December 2026 / OPERATE & LEARN transition. Image Viewer 57c5486 remains the accepted frozen engineering baseline; IT handover reported 25 Nov and Server installation/open/basic operation reported 27 Nov, continued usability reported 7 Dec (Owner-reported, actual installed SHA and IT controls not independently verified). No further development/rebuild without justified feedback or defect. Formal Phase 1 STOP/GO 1 and Phase 2 STOP/GO 2 remain NOT ESTABLISHED; independent IT/data authorization and mandatory outstanding checks are not waived. Real-data expansion, Official Pilot, Production authorization, Merge and formal Release V1.0 remain HOLD per existing gates. Operational follow-up belongs to Owner/IT, not a reopened BUILD. See closeout record and LESSONS_LEARNED.md.**


### Post-BUILD 4 deployment/recovery tooling decision (23 November 2026)

Project Owner authorized combining a Windows Prebuilt Deployment Package and an IT-only Managed Recovery Operator before Factory LAN recovery verification. This is an operational implementation improvement addressing manual database-path selection, not a change to D-001–D-107 product scope, DESIGN v0.10 or Pilot pass criteria. The implementation adds an opt-in Active DB pointer, automatic Workspace/Audit validation on managed startup, and controlled ADOPT/RESTORE/PREPARE/ACTIVATE/ROLLBACK with explicit recovery-point acceptance for any possible lost non-Audit edits. Application core Node/Graph/Export functionality remains unchanged. Factory V-01..V-08 and IT authorizations remain independent mandatory gates. Technical CI and Factory acceptance must not be conflated.


### Post-QA F-01 / F-05 / F-06 corrective increment (23 November 2026)

Owner approved a single corrective increment before Factory handoff. F-01: a prepared recovery candidate is promoted into a **permanent Active DB directory outside Restore Staging** before cutover; former Workspace is preserved for controlled rollback. F-05: a **monotonic cross-file Workspace/Audit witness (generation + random token)** is updated in the SAME SQLite transaction for each legitimate application data mutation, including ordinary create/save/category writes that do not produce a deletion Audit event. On restart, a reverted Workspace copy is rejected even when its Deletion Audit cutoff has not changed. A controlled IT ADOPT/ACTIVATE/ROLLBACK reseals the selected pair and deliberately invalidates older copies. F-06: Full Inventory comparisons also include Workspace `last_save_id`, `scope_versions`, `save_receipts` and category `name_key`; changes to these internal values are material for Recovery/Conflict Safety. Existing Deletion Audit replay remains separate and does not automatically reconstruct unlogged edits. If a recovery candidate differs from the current Workspace, IT must explicitly accept the selected recovery point and possible data loss (`ACTIVATE-RECOVERY`).

**Crash boundary:** The pointer is a separate file and cannot be committed atomically in the SQLite Workspace/Audit transaction. An interruption between witness reseal and pointer replacement deliberately results in STOP/NO-START; it is NOT silent self-recovery. IT must preserve existing files, investigate and re-run controlled Restore/Prepare with a fresh Stage rather than editing pointer/path by hand. **Legacy migration:** Pre-witness databases require IT-controlled baseline checks; the new witness cannot prove changes made before initial enrollment. Factory V-07 and full RPO/RTO drills remain NOT TESTED.


**Preview safety adjustment after Windows regression:** BUILD 4 legacy preview tests were updated to use the IT-prepared `preview-audit.sqlite` snapshot rather than pairing an old staged candidate with live Audit. This preserves strict Witness checks without modifying the active Audit file during Preview.


### Codex Recovery Hardening — C-01/C-02/C-03 (23 Nov 2026)

Owner authorized fixing P1 C-01 SQLite Hot Journal startup failure, P2 C-02 retained pre-Witness Snapshot PREPARE failure, and P2 C-03 existing pre-Witness BUILD 4 ADOPT upgrade procedure in one controlled increment. C-01 permits SQLite native rollback of incomplete writes on existing Workspace/Audit files ONLY, before strict cross-file integrity and witness checks; stale/missing pairs remain BLOCKED. C-02 enrolls witness only on validated isolated Candidate + Preview Audit; original Backup and Live Audit are unchanged. C-03 is an IT-authorized stopped-service copy migration and review of original-preserving legacy pair before ADOPT, with explicit external configuration update to the reviewed candidate. No PDCA user-facing feature change. Factory V-07, RPO/RTO, IT and Owner approval remain mandatory, independent of Windows CI or Codex review.


### F-07 Admin Status Read Contention — Targeted Corrective Test (24 Nov 2026)

Before changing the application, independent Windows Server 2022 / Node.js 24.11.0 Probe on the approved Draft PR showed 292 of 297 IT Status attempts returning `database is locked` under 2×1,200 continuous synthetic PDCA creates. Writer persisted all 2,405 expected PDCA records. This is Operational Availability, not evidenced Data Corruption. The corrective scope is limited to **IT Status**: bounded retry (5 s nominal) of transient SQLite BUSY while preserving every strict Integrity/Audit/Witness requirement, with an explicit BUSY/RETRY failure after saturation. Do not change database journaling mode, startup/restore gates, or user-facing PDCA features. Gate: deterministic EXCLUSIVE-lock regression, Windows clean-machine tests and repeated write-contention Probe, plus factory verification separately.

**F-07 validation refinement:** Stress on Windows for retry-only commit `212356e` improved diagnostic errors but remained 30/35 BUSY outcomes, and the two writer runs took 81–86 seconds versus about 45 seconds on the earlier runner. Runtime conditions differ; this is a possible upstream regression rather than proven causation. The next experiment adds a scoped SQLite read-only busy timeout and repeats the same probe before F-07 disposition. No journal-mode change or core PDCA feature changes.


### Owner Laptop as Host + Client — Factory LAN dry-run preparation (24 November 2026)

Project Owner authorized preparation of a Windows laptop-hosted LAN testing kit: the owner's laptop is the sole writable PDCA Host and simultaneously an authorized Edge client, while other authorized factory desktops use the exact same HTTPS URL without per-client static IP settings. The application remains loopback-only; an IT-controlled HTTPS reverse proxy on that laptop is the only network ingress and must preserve the app's Bearer authorization header, replace the ingress key, remove caller-supplied operator keys, and enforce company-approved user/device access. Reference configuration uses IT-issued mTLS certificates; other IT-approved proxy solutions are acceptable if the same gates pass. This is an implementation/deployment **preparation approval only**, not authorization to open LAN access, install unapproved software, use real factory data or begin Official Pilot. Verify V-01/V-02/V-05/V-07 and IT security separately. See [Laptop Host + Client test kit](deployment/LAPTOP_HOST_LAN_TEST.md).


### Direct Private-IP LAN — Owner direction and implementation planning (24 November 2026)

The Owner now selects the Float Monitor-style Direct HTTP/private IPv4 deployment direction for both the temporary Laptop Host+Client and Dedicated IT Server, without reverse proxy, Caddy, certificate or per-client network configuration requirements. IT authorization of this approach is **Owner-reported**; actual PDCA network authorization, HTTP residual-risk/data-scope acceptance and Factory evidence remain separate. Runtime must be prebuilt; **no npm invocation, dependency or Registry download on target Host**, while CI may continue npm ci/build/test. Keep Node runtime, data authority, Audit/Witness/Recovery and all applicable hard gates. Reject wildcard default bind and implicit access bypass. Prior HTTPS kit is historical runtime baseline/rollback reference, not selected target architecture. Proposed config targets explicit private Host IP, Port, Data Root; derive existing PDCA_* paths consistently without replacing Active Pointer.

**Current authorization: planning only.** See [ADR-001 revision 2](design/architecture/ADR-001-private-ip-lan-transport.md), [Direct Private-IP implementation plan](deployment/DIRECT_PRIVATE_IP_IMPLEMENTATION_PLAN.md), and [IT acceptance matrix](deployment/IT_NETWORK_ACCEPTANCE_PHASE0.md). WP-01 documentation prepared; WP-02–09 HOLD until separate Owner command. This planning record supersedes the previous HTTPS proposal for target architecture, not the currently implemented source. No application code, merge, deployment, production data or Official Pilot authorization. Existing Draft PR #1 remains intact; changes isolated in documentation-only Draft PR #2. F-07 remains MITIGATED / OPEN pending representative Factory evidence.

### Direct Private-IP implementation authorization (24 Nov 2026)

Owner explicitly approved ADR-001 revision 2 and WP-02–06 with regression tests, preserving Data Integrity and Managed Recovery. No merge/deploy approved. Implementation is isolated from prior Draft PRs; exact test and review results recorded separately. Candidate uses explicit assigned RFC1918 bind, derived HTTP Origin, no remote operator credentials, cryptographic UUIDv4 fallback, managed-root coordination database with OS-backed exclusive lock independent of IP/port, and minimal external configuration and CMD launchers. Existing legacy runtime must be stopped before cutover; one canonical data root per dataset and ACL enforcement are required. No schema or journal-mode change to Workspace/Audit. Factory access, HTTP risk/data scope, load F-07 and real-data approval remain pending.

### Corrective increment — F-08 / F-09 (24 November 2026)

Owner authorized both independent-review findings to be fixed in one increment before WP-07. F-08 (P1): resolve actual Workspace/Audit file identity and check both lexical and canonical managed-root ancestors; reject hard links and unresolvable aliases. Preserve the canonical managed-root/IT ACL boundary and explicit prohibition on concurrent legacy runtimes. F-09 (P2): explicit demo seed --existing-empty option for IT-prepared empty directory; preserve existing ACL, use exclusive initialization, refuse repeat or partial data overwrite. The Windows installation test must exercise the documented seed command rather than a direct openStore fixture, then ADOPT, Diagnose, Start and actual Edge. No merge/deploy or WP-07 authorization; test/review evidence recorded separately.

### Corrective increment — F-10 Direct LAN endpoint readiness (24 November 2026)

Owner approved Option D: CI-only TCP bindability preflight before Setup, with OS-selected available port validated as an explicit fixed endpoint for the rest of each independent installation. [Run 45317157879](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45317157879) failed 2/3 repeatability (two passed, one failed): local ADOPT received EACCES on the fixed runner endpoint before the adoption task ran. Exact OS cause and original historical failure remain unconfirmed. Do not infer database corruption or weaken fail-closed guards. Add separate occupied-private-endpoint regression proving ADOPT refusal, unchanged Workspace/Audit and absent Active Pointer, and lease release. Preserve production explicit IT-approved IP/port and managed recovery. No retries of installation or ADOPT; preflight selection only. Three fresh Windows jobs must each pass full and staged regression plus documented installation E2E. No merge/deploy, WP-07–09 or real-data authorization. Test results recorded separately.

### F-10 closure and WP-07 authorization (24 November 2026)

Owner accepted F-10 closure (8/8 corrective criteria, independent installation 3/3) at verified baseline `924c2cb276a1c161148bf9314a2dff2467e28593`, [CI 45330657130](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45330657130), and authorized WP-07 Phase 4 only. Historical ADOPT cause and precise Windows EACCES mechanism remain unconfirmed; endpoint race protection retained. WP-08–09, Release, Merge, Deploy, real data and Pilot remain HOLD. WP-07 verification uses synthetic data, reuses valid evidence, extends actual Edge workflow and measures F-07 on a fixed synthetic 200-node/10-editor workload with no-status comparison. Factory acceptance remains separate. No production runtime/security/recovery change authorized by this verification record.

### WP-07 acceptance / WP-08 authorization (24 November 2026)

Owner explicitly accepted WP-07 and Gate II local candidate engineering at `7666598bceb170932f4d5b5abc6e1a71c868c8f8`, [CI 45332235054](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45332235054) attempt 1 (4/4 jobs; each Windows runner 60/60 full and 27/27 staged; actual Edge collaboration/reconnect/security and recovery). Final archive/clean target acceptance remains in WP-08. Owner authorized WP-08 only: package exact accepted source SHA, verify archive SHA-256, manifest and independent Windows Node 24.11.0 target without npm/Registry dependency installation, synthetic data only. Retain runtime/security/recovery controls. F-07 mitigated/open for Factory. WP-09, Final Release, Merge, Factory Deploy and real data/Pilot remain HOLD. Candidate CI artifact only, not IT handover or release; prior proxy documentation remains historical pending WP-09.

### WP-08 acceptance / WP-09 authorization (24 November 2026)

Owner accepted WP-08 10/10 and CI 6/6 jobs, completing Gate II within Windows CI Candidate scope. [WP-08 run 45340062713](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45340062713) and [parallel run 45340062562](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45340062562). Accepted runtime source 7666598, inner ZIP SHA-256 16ad747d15c0a38e642ee73a6e921aecd9284e5e6489e69821d51a6598081456, 6,910 manifest files, extracted 31/31. [Review](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7124204492). Artifact 14895438955 expires 2026-12-08 06:24:37 UTC. Preserve original evidence; changed docs require new archive SHA and independent target verification. Owner authorized WP-09 only: concise Direct-IP README4IT and managed migration/backup/recovery/rollback, reconcile active docs and mark historical proxy kit. No runtime changes. WP-09 candidate docs/packaging verification, not actual IT distribution. Final Release, Merge, Factory Deploy, real data and Pilot HOLD. F-07 mitigated/open Factory. Current instructions supersede historical proxy entries; actual IT-N/V gates remain NOT TESTED.

### WP-09 corrective authorization — WP09-D01 / D02 (24 November 2026)

Owner approved documentation-only correction after [WP-09 review](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7124454126): package CI 6/6 but documentation 8/10. Split managed vs genuine pre-witness legacy source preconditions, preserve original files, review inventory/cutoff, use isolated legacy copy migration before ADOPT; never bypass missing managed pointer. Settle committed saves before planned cutover access closure, explicitly handle drafts; remove Factory VERIFY source-checkout ambiguity and use Start CMD. No runtime, database schema, security or recovery logic changes. Rebuild new exact source candidate ZIP and SHA-256 and repeat independent clean-target and parallel regression before WP-09 acceptance. Final Release, Merge, Factory Deploy, real data and Pilot HOLD. Actual IT handover/Factory evidence not authorized.

### Owner acceptance — Direct Private-IP Implementation closure (24 November 2026)

**Decision: WP09-D01 CLOSED; WP09-D02 CLOSED; WP-09 ACCEPTED/CLOSED (10/10); Direct Private-IP Implementation WP-01–09 CLOSED (9/9) in Engineering / Windows CI Candidate scope.** Owner explicitly accepted the [final engineering review](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7124789510). This is the current decision and supersedes earlier implementation HOLD records for these nine WPs only. It is not project/production closure or authorization to open Factory LAN.

#### Frozen candidate identity (do not rebuild or alter under this approval)

| Field | Accepted value |
|---|---|
| Candidate source SHA | `a109423103732a905edee228e7caa5fdb3e1fbf6` |
| Accepted application/runtime baseline | `7666598bceb170932f4d5b5abc6e1a71c868c8f8` (unchanged runtime) |
| Inner deployment ZIP | `PDCA-Direct-Windows-CANDIDATE-a10942310373.zip` |
| Inner ZIP SHA-256 | `dd2f9ee800b002c33d3726d7e855de2458868e2209f6527503c9dec74dc6e045` |
| Inner ZIP size | 15,644,103 bytes |
| Manifest | 6,910 hashed files; verified before and after tests |
| Runtime | Windows x64 candidate, Node.js 24.11.0 |
| Package CI | [45345202050](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45345202050), attempt 1, 2/2 jobs |
| Parallel regression | [45345202114](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45345202114), attempt 1, 4/4 jobs |
| Candidate artifact | [14898140722](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45345202050/artifacts/14898140722), NOT RELEASE; expires 2026-12-08 07:05:47 UTC |

Build 60/60 full tests; independent extracted 31/31 (12 Direct, 15 Recovery, 4 historical LAN contract); three parallel Windows runners each 60/60 full and 27/27 staged; actual Edge, collaboration, offline draft/reconnect, security, documented installation, restart, ACL and immutable archive/manifest PASS. No npm invocation or registry dependency on isolated target in CI. D01/D02 corrected and reviewed, R-14 legacy-copy regression PASS. F-07 five paired synthetic runs: 2,000/2,000 edits, 249/249 IT Status, zero surfaced BUSY/unexpected errors; latest duration +1.86% with polling, p95 edit cycle -0.33%; no causal performance claim. F-07 MITIGATED / Factory OPEN.

This approval record is written **after** the frozen candidate commit. Later Project Record commit(s) are not the packaged source, do not modify the accepted ZIP or its checksum, and do not authorize a rebuild. Do not use a later branch HEAD as the candidate identity. Preserve the exact inner ZIP and checksum in approved storage before artifact expiry; retention/download is not yet evidenced. Any rebuilt/changed package needs new identity, hash, independent verification and approval. No Release tag or publication authorized.

#### Remaining gates / authority

- Gate I and Gate II accepted in defined architecture / local engineering and Windows CI candidate scope.
- Gate III Factory LAN synthetic verification: HOLD / NOT TESTED; actual IT authorization, HTTP residual risk/data classification, network admission, IT-N01–N14, V-01–V-08, representative load/F-07, recovery drill and RPO/RTO evidence required.
- Gate IV actual Dedicated Server migration / relevant pilot readiness: HOLD / NOT TESTED; migration and rollback rehearsal, one writable authority and applicable IT/Owner acceptance required.
- Merge, Final Release, Factory Deploy, real data and Official Pilot remain HOLD; actual IT distribution not authorized by this closure. PR #3 remains Draft/Open/Unmerged.
- No runtime, database schema, security, recovery, dependency or test logic change authorized. Further actions require separate Owner approval.


### Lean Engineering & Simplification V0.1 — Owner authorization (24 November 2026)

Owner approved S01/S02/S03/S04/S06/S07/S11/S12/S13/S14 in two bounded increments: (1) rules, IT documentation and candidate preservation; (2) CI and Direct-IP delivery contents. No intermediate approval within scope; final engineering evidence and Owner acceptance required. No changes to src/web, schema, launchers, recovery logic, dependencies, security, product behavior or Factory/Pilot criteria; WP-01–09 remain CLOSED. Gate III/IV, Merge, Final Release, Factory Deploy, real data, official Pilot and actual IT distribution remain HOLD. Stop on scope expansion, unproven runtime equivalence, failed required checks, or IT policy conflict; revert only affected commits without rewriting history.

**Current change-control policy (supersedes earlier per-WP re-verification/approval instructions for subsequent changes, not historical evidence):**

| Change class | Minimum sufficient verification |
| --- | --- |
| C0 record only | Diff and requirement/record review; no rebuild or runtime CI. |
| C1 docs only | Accuracy/link review; operational procedure changes require affected installation/recovery walkthrough. No full/parallel/F-07 by default. If a ZIP changes, check new SHA/manifest and unchanged executable/dependency inventory, independent package verification and affected smoke. |
| C2 packaging/CI | Diff, trigger/failure-path check, new archive SHA/manifest and independent Windows clean target if package changes; full source regression once for material packaging/test orchestration changes; targeted extracted tests. |
| C3 runtime | Separate Owner authorization for this project increment; targeted and full regression as risk requires; new package verification when distributed. Parallel and F-07 only when concurrency, contention, fresh-install stability or related harness changes justify them. |

Classify mixed changes by highest impact; unknown impact is not grounds to skip checks. Verify exact source SHA, runtime/dependency file hashes (including packaged node_modules), Node/Windows compatibility and evidence mapping before reusing prior results. New ZIP is a new candidate, never a replacement for frozen artifact identity; new package acceptance is not runtime re-acceptance by default. Do not rebuild for record-only commits. PROJECT.md is the authoritative Owner/status record; CI and PR evidence are referenced, not recopied. Preserve historical records.

D-046/D-106 remain authoritative: Host-only automatic backup on startup/every 2h, 30-day retention, RPO <=4h / RTO <=1 working day with surviving valid backups/infrastructure; total Host-storage loss may be unrecoverable. Off-host database backup is not required by project scope; IT policy may require it, in which case resolve before deployment. Preserve all existing integrity, recovery and admission controls.

S14: original artifact 14898140722 downloaded in engineering session; inner ZIP SHA-256 dd2f9ee800b002c33d3726d7e855de2458868e2209f6527503c9dec74dc6e045, source a109423103732a905edee228e7caa5fdb3e1fbf6, and all 6,910 manifest entries independently checked against bytes. ZIP and sidecar supplied to Owner for authorized storage; durable IT storage/copy verification NOT TESTED. Original artifact expiry 2026-12-08 07:05:47 UTC. No publication or IT distribution authorized.

Simplification implementation is pending engineering verification and final Owner acceptance. Preserve prior verified ZIP and Git baselines; no new runtime baseline asserted.


### Lean Simplification V0.1 — engineering review (24 November 2026)

Implementation source `03c804cb71cdbf0df5f8d380bd7e0e3eb0d0fa6e`; [source regression](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45381188994) and [candidate/clean target](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45381188923), both attempt 1 success. Required jobs 3/3; source 60/60, extracted Direct/Recovery 27/27, zero failed/skipped/cancelled tests. Extended 3-run regression and F-07 intentionally not run (F-07 impact False); prior F-07 engineering mitigation / Factory open unchanged. Independent Windows clean target verified actual Edge, launchers, recovery, restart, ACL, isolated node.exe and CI-only Internet egress guard, no npm/registry use on target.

New **engineering candidate only**: `PDCA-Direct-Windows-CANDIDATE-03c804cb71cd.zip`, SHA-256 `ebaf128f324430b0ac8f75f4d33167731c95f658ce520c6085f738e58534425e`, [artifact 14914030809](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45381188923/artifacts/14914030809), expires 2026-12-08 11:07:36 UTC. Downloaded inner ZIP/sidecar independently verified: 6,894/6,894 manifest entries, source/profile, no missing/extraneous entries. Compared against original frozen ZIP (6,910 entries), all 6,885 scoped runtime/dependency/launcher/recovery/demo/asset files identical by SHA-256 and size, including node_modules and lock; only 16 developer/legacy files removed and 8 docs/verifier files modified. No forbidden app-level proxy/test/credential/state files; packaged local Markdown links resolve. Original frozen ZIP and acceptance remain distinct.

This record-only commit is a negative trigger verification case, not packaged source. Actual manual dispatch is not verified: both Direct workflows are absent on default main, and GitHub requires default-branch presence for the UI manual trigger. Do not merge to resolve this limitation; defer actual manual-trigger check to authorized integration or use an explicitly authorized relevant push for necessary candidate checks. Durable authorized storage for original/new ZIP+sidecar and actual copy hash confirmation remain pending; downloads alone do not prove retention. Engineering review recommends conditional Owner acceptance only after outstanding record-only trigger observation and retention confirmation or explicit Owner disposition. No WP reopened; Gate III/IV and Merge/Release/Deploy/IT distribution/real data/Official Pilot remain HOLD.


### Lean Engineering & Simplification V0.1 — Owner acceptance (24 November 2026)

**Decision: ACCEPTED / CLOSED WITH FOLLOW-UP.** Owner accepted the engineering review at `e0ec402faa42d1e4b5ecd859437abbc69b99b7a1` and the lean engineering candidate source `03c804cb71cdbf0df5f8d380bd7e0e3eb0d0fa6e` in Engineering/Windows CI scope only. S01/S02/S03/S04/S06/S07/S11/S12/S13 accepted within the verified scope; S04 actual Manual Dispatch explicitly DEFERRED to authorized Integration (not PASS). Record-only engineering review commit observed with zero Actions runs at acceptance precheck. S14 remains OPEN as an operational follow-up: both original and lean ZIPs with their respective checksum sidecars must be retained in authorized durable storage and copy SHA-256 confirmed; no durable retention claim. Original and lean artifact expiry: 2026-12-08 07:05:47 UTC and 11:07:36 UTC respectively. This follow-up does not reopen the accepted simplification implementation.

The C0–C3 risk-based change-control policy above is accepted for subsequent work. The lean candidate ZIP identity, checksum and evidence remain exactly as recorded in the preceding engineering review; the original frozen candidate and accepted runtime baseline `7666598bceb170932f4d5b5abc6e1a71c868c8f8` remain preserved as distinct historical identities. This is a record-only acceptance commit, not a new candidate source, rebuild or runtime approval. WP-01–09 remain CLOSED (9/9). PR #3 remains Draft/Open/Unmerged. Gate III/IV HOLD / NOT TESTED; Merge, Final Release, Factory Deploy, actual IT distribution, real data and Official Pilot HOLD. F-07 mitigated in engineering / Factory OPEN. Separate Owner authorization required before proceeding to the next gate.


### Gate III — Factory LAN Verification entry (24 November 2026)

Following Owner acceptance of Lean Simplification V0.1, Owner instructed to proceed to the next phase. Scope interpretation: authorize Gate III preparation and use of the exact accepted Lean candidate for IT-controlled synthetic verification only, conditional on confirmation of applicable IT permission and controls. This is not proof of IT approval, actual handover, installation, LAN access or Factory PASS. Production deployment, Gate IV, Merge, Final Release, real data and Official Pilot remain HOLD; PR #3 remains Draft/Open/Unmerged. No rebuild, runtime change, new WP or reopen WP-01–09.

Use [Lean candidate artifact 14914030809](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45381188923/artifacts/14914030809), source `03c804cb71cdbf0df5f8d380bd7e0e3eb0d0fa6e`, inner ZIP SHA-256 `ebaf128f324430b0ac8f75f4d33167731c95f658ce520c6085f738e58534425e`; retain original and lean ZIP/sidecar in authorized storage (S14 remains OPEN). Do not substitute this record commit for packaged source. No npm on Target.

Execution sequence (reuse existing criteria, no new gate or duplicate evidence form): (1) IT confirms host, approved private IPv4/port, ACL/admission including denied segments and revocation, cleartext HTTP risk and synthetic data scope, Node 24.11.0 and responsible operators; (2) approved isolated synthetic installation and host/peer connectivity via README4IT; (3) execute [IT-N01–N14](deployment/IT_NETWORK_ACCEPTANCE_PHASE0.md) and [V-01–V-08](design/PILOT_VERIFY.md), including real concurrent editing/F-07, backup and timed recovery with surviving backups/infrastructure; (4) record actual results once in IT-controlled evidence, summarize to Owner for Gate III decision. Stop for failed security/data integrity, unauthorized access, policy mismatch, missing approval, or wrong package. All Factory criteria remain NOT TESTED except design N/A IT-N04; no waiver or inferred PASS from CI. S04 Manual Dispatch stays DEFERRED to authorized Integration. Actual IT authorization, host and evidence are external dependencies not yet confirmed in this session.


### Gate III usability correction — HTML Quick Start (24 November 2026)

Owner reported README4IT.md is too difficult during actual Laptop onboarding and explicitly approved an improved HTML guide and a new candidate package. Scope: single offline README4IT.html as primary entry; Markdown becomes a short compatibility pointer; copy-ready PowerShell commands derived from the guide location, selected candidate filename and IT-approved IP/port; separate first-time synthetic setup, ADOPT/Status, daily start and troubleshooting. No external services, libraries, installers, execution-policy bypass, secret persistence or runtime/recovery/security/dependency changes. Do not put actual company paths/IP/credentials in repository. Keep IT authorization, ACL, private endpoint bind check, original package/manifest verification, external config/data, explicit local IT ADOPT and Status, and fail-closed behavior. Never overwrite an existing config or seed an existing dataset. Guide outside inner ZIP (same verified bytes) lets users verify before extraction; copy inside for daily reference. New candidate identity/inner SHA/manifest, one source regression, targeted guide-command tests and independent Windows clean target; compare runtime/dependency bytes with accepted lean candidate. Owner usability on real laptop remains to be confirmed. Preserve previous candidate(s); S14 open, S04 manual dispatch deferred. Gate III preparation remains authorized, execution conditional on IT; Gate IV, production deploy, actual IT distribution absent authorization, Merge, Final Release, real data, Official Pilot HOLD. No WP reopened.


### Easy Setup — engineering review (24 November 2026)

Candidate source `aa8188edb6e740476c64524e64b729c2438ffb56`. [Regression 45396596345](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45396596345) and [package/clean target 45396596605](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45396596605) PASS, 3/3 required jobs; source 66/66, extracted Direct/Recovery 27/27, zero failed/skipped/cancelled tests. F-07 representative rerun not required by impact; Factory F-07 remains OPEN. Actual Edge offline guide, generated commands, spaced path, checksum/manifest, Setup/Seed, interrupted ACL confirmation and safe empty-folder resume, repeat setup refusal, managed runtime/recovery, restart and unchanged package passed. Clean target shell Windows PowerShell 5.1.20348.5773. Codex reviewed exact source and reported [no major issues](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7131914142); this is not an independent security certification or Factory usability result.

[Artifact 14922335056](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45396596605/artifacts/14922335056) expires 2026-12-08 12:46:08 UTC. Wrapper contains README4IT.html, inner ZIP `PDCA-Direct-Windows-CANDIDATE-aa8188edb6e7.zip` and its sidecar. Inner ZIP 15,505,863 bytes; SHA-256 `e2a5fac1e8611d6d988ef27a32eeba847ff0ed4b55ca3afc9fcd010a6c427ae6`. Independently downloaded and verified exact source/profile, all 6,895 manifest entries by bytes/size/hash, and external/inner HTML byte identity (27,028 bytes). All 6,885 scoped runtime/dependency/launcher/recovery/demo/asset files match accepted Lean candidate 03c804c exactly by size and hash.

Engineering disposition: PASS; recommend no more speculative onboarding changes before actual Factory Laptop usability feedback. Manual IT key entry and trusted acceptance-record hash retained; daily shortcut deferred. Owner acceptance of this new candidate and actual IT permission/controls remain required before synthetic Factory execution. This record-only commit does not change the packaged source or require rebuild. No WP reopened; Gate III actual verification NOT TESTED, Gate IV, production deployment, Merge, Final Release, real data and Official Pilot HOLD. S14 durable authorized retention remains open; retain exact approved artifacts/sidecars and verify copies. S04 remains deferred.


### Easy Setup — Owner acceptance / freeze (24 November 2026)

**Decision: ACCEPTED / FROZEN.** Owner explicitly accepted Easy Setup Candidate `aa8188edb6e740476c64524e64b729c2438ffb56` and authorized Gate III Factory Laptop Test using synthetic data only, subject to actual IT authorization and controls. The accepted inner ZIP, SHA-256, manifest, CI and Codex evidence are exactly those in the preceding engineering review. Use artifact 14922335056 and its original companion HTML/checksum, not a rebuilt archive or later branch HEAD. Earlier accepted frozen candidates remain distinct historical identities. Do not rebuild or modify software under this approval.

Factory Laptop preparation and conditional synthetic execution authorized; actual installation, network admission, usability, IT-N01–N14 / V-01–V-08, F-07 and recovery evidence remain NOT TESTED (IT-N04 design N/A). Follow existing IT approval, HTTP residual risk, assigned private endpoint, ACL, one writable Host, local operator ADOPT/Status and data integrity controls. Stop on missing permission, wrong package, unauthorized access, data integrity/security failure or unsupported environment. No actual Factory evidence or IT permission is claimed by this record. No new WP or reopen WP-01–09; S14 authorized durable retention and hash confirmation remains OPEN, S04 Manual Dispatch DEFERRED. Gate IV, Merge, Final Release, Production Deploy, real data and Official Pilot remain HOLD. PR #3 Draft/Open/Unmerged. This C0 record-only commit is not packaged source and requires no rebuild or runtime regression.


### Factory Laptop finding — Node compatibility and automatic archive verification (24 November 2026)

Owner's actual Laptop smoke test stopped at the first guide command: installed Node v24.14.1 versus exact v24.11.0 guard, before extraction or data initialization (owner screenshot). Owner authorized a durable correction and elimination of manual SHA entry. Preserve frozen aa8188e as historical; create a new candidate, not an in-place modification. Direct-IP supported runtime policy: stable Windows x64 Node >=24.11.0 and <25.0.0, IT-approved security patch level; not a guarantee that every future patch is tested. Keep actual build Node version in manifest, minimum/major policy and platform/architecture/lock/manifest checks. Legacy profile exact-version policy unchanged. Verify same candidate at both 24.11.0 and 24.14.1 on independent Windows PowerShell 5.1 targets, including SQLite/Recovery and guide E2E; revalidate target smoke/backup/recovery after IT runtime upgrades. No npm/registry on target. No application/schema/recovery logic change.

Remove user hash field. Build distributes external README4IT.html with automatically injected exact source, ZIP filename and expected inner ZIP SHA-256 AFTER archive creation; inner HTML is the daily-use template, not a first-time trust anchor. Avoid circular archive hash. Guide checks pinned expected hash + matching sidecar filename/hash before extraction, verifies full manifest/source and external guide metadata against inner template in CI. Trusted approved artifact distribution remains required: hashes do not authenticate a maliciously replaced bundle. Do not put secrets or actual company paths into repo. Wrong ZIP, hash, missing sidecar, wrong runtime and existing data must fail closed. Preserve IT authorization, ADOPT/Status, ACL, one writable Host, and synthetic-only test. Scope C2/C3 compatibility correction authorized; new package CI and Owner acceptance required. Gate III actual verification still NOT TESTED beyond observed startup blocker; Gate IV, Merge, Final Release, Production Deploy, Real Data, Official Pilot HOLD. S14 open; S04 deferred. No WP reopened.


### Lean onboarding correction — remove delivery checksum gate (24 November 2026)

Owner explicitly accepted reducing delivery integrity controls: no inner ZIP SHA input, sidecar, embedded archive hash, or archive-hash gate during ordinary installation. This supersedes the previous automatic archive-checksum proposal and associated C1/C2/S14 sidecar requirements prospectively for new Direct-IP candidates only. CI may retain computed archive digest and exact source/manifest evidence for engineering; do not distribute a sidecar or require manual comparison. Keep automatic extracted manifest verification, locked dependencies and database backup/recovery integrity checks. Trusted approved artifact delivery and restricted app directory remain necessary: an altered archive can be extracted before manifest rejection, and a completely replaced bundle/manifest is not authenticated by local checks. Owner accepts that residual delivery risk. Existing historical frozen artifacts and evidence unchanged.

Simplify unnecessary specificity: same README4IT.html inside and outside the ZIP with build-time source/default filename metadata only; allow safe renamed ZIP filenames without changing the candidate's separate app/config/data directories. No manual SHA or filename entry for standard use. Remove arbitrary 180-character base path limit; retain Windows-valid path checks, local storage, CMD metacharacter restrictions and OS path-length failures (use a shorter base if needed). Support stable Node 24.x from 24.11.0, IT-approved patch, with exact build/test pins only in CI, not target install. Retain Windows x64/manifest compatibility, assigned RFC1918 endpoint, configurable port 1024–65535, ACL, explicit ADOPT/Status, no overwrite/seed of existing data, single writable Host, recovery guards and no target npm. No application/schema/dependency/recovery logic change. S14 is durable storage of approved delivery files; new package sidecar/hash comparison no longer required of operator. Historical records unchanged. New candidate requires targeted verification on 24.11.0 and 24.14.1, and Owner acceptance. Gate III synthetic test conditional on IT; Gate IV, Merge, Final Release, Production Deploy, Real Data, Official Pilot HOLD. No WP reopened.


### Lean onboarding correction — engineering review (24 November 2026)

**Engineering PASS; Owner acceptance of new candidate pending.** Source `13a2d7b6bae662de9da963c493dde97f52c38601`. [Regression 45413301035](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45413301035) and [package 45413301114](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45413301114) completed successfully: 4/4 required jobs; 66/66 full source tests; both independent Windows PowerShell 5.1 clean targets (Node 24.11.0 and 24.14.1) passed 27/27 Direct/Recovery tests each, offline Edge, Setup/Seed/ADOPT/Diagnose/Start/restart, safe resume and refusal to overwrite/seed existing data, renamed ZIP and spaced path, manifest intact, no npm on target. F-07 rerun skipped by impact; Factory F-07 remains open. [Codex review](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7134314512) of exact source found no major issues.

[Artifact 14930650995](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45413301114/artifacts/14930650995) expires 2026-12-08 14:22:44 UTC. Independently downloaded wrapper contains exactly README4IT.html and PDCA-Direct-Windows-CANDIDATE-13a2d7b6bae6.zip (15,506,544 bytes); no checksum sidecar. All 6,895 manifest entries independently matched actual bytes/size/hash and inventory; external/inner HTML identical; all 6,885 scoped runtime/dependency/launcher/recovery files identical to frozen aa8188e by size/hash. CI archive digest remains internal evidence, not operator requirement. No further speculative changes recommended; use approved distribution only. Node range is supported policy, not evidence every future patch tested. Historical frozen aa8188e retained; new candidate awaits Owner acceptance. S14 durable retention unconfirmed, S04 deferred. Actual Factory test still pending and subject to IT authorization; Gate IV, Merge, Final Release, Production Deploy, real data and Official Pilot HOLD. This C0 record-only change does not require a rebuild.


### Lean onboarding correction — Owner acceptance / freeze (24 November 2026)

**Decision: ACCEPTED / FROZEN.** Owner explicitly accepts Lean Candidate `13a2d7b6bae662de9da963c493dde97f52c38601` and authorizes Factory Laptop Test with synthetic data only under confirmed IT authorization and controls. Use the exact [Artifact 14930650995](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45413301114/artifacts/14930650995) containing README4IT.html and the inner program ZIP. This supersedes aa8188e for further synthetic Laptop testing; preserve historical frozen candidates and their existing evidence. No rebuild or further software modification under this authorization. The CI archive digest is engineering evidence only; no delivery SHA input, sidecar or manual archive verification requirement.

Actual Factory installation, usability, LAN admission, IT-N01–N14 / V-01–V-08, F-07 and recovery results are not yet verified (IT-N04 design N/A). Keep approved private endpoint, ACL, trusted distribution, one writable Host, automatic extracted manifest checks, ADOPT/Status, no overwrite/seed of existing data, backup/recovery integrity and synthetic-only restrictions. No npm on target. Node stable 24.x >=24.11.0 under IT-approved patch policy; CI verified 24.11.0 and 24.14.1, not every future patch. Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot remain HOLD. WP-01–09 remain closed; S14 durable retention of the two approved delivery files remains open; S04 deferred. PR #3 stays Draft/Open/Unmerged. This C0 record-only commit is not a new packaged source and does not require rebuild or runtime regression.


### Lean installation increment — actual Laptop feedback (24 November 2026)

Owner supplied PowerShell log and browser screenshot for frozen 13a2d7b: Windows PowerShell 5.1, Node 24.14.1, package verification, Setup, synthetic Seed, explicit ADOPT, Status and managed Start succeeded; screenshot shows 200 Nodes / 283 Links. Local synthetic startup PASS; restart/persistence, concurrent users, Factory LAN and actual IT ACL/network permission remain unverified. Owner reported four pasted command blocks and manual key/menu interaction are too burdensome and explicitly approved double-click SETUP/START.

Scope: external SETUP.cmd and START.cmd with a small local Node helper (no new installer framework/dependency, no target npm, no execution policy bypass). One IT confirmation AFTER fresh empty folders exist and endpoint bind preflight, explicitly covering actual ACL, approved endpoint/synthetic scope/stopped writers and authorization for fresh ADOPT. Reuse existing Setup (including manifest verification), Seed, authenticated ops ADOPT and Status; pass only newly created IT key in child environment, never show/store additional key or automate credentials for existing data. Fail closed on partial/nonempty data or config; only verified empty folders may resume. Daily START uses existing config, Diagnose and managed Host, no seed/adopt; open default browser after Host readiness. No automatic network/ACL changes, no real data, no migration or overwrite. Existing frozen 13a2d7b data remains untouched; new install in a separate folder, no implicit upgrade. README4IT.html primary instructions simplified; old commands available as manual fallback. CI verify exact new package on Node 24.11.0/24.14.1, actual CMD launchers, cancellation/repeat refusal, fresh adoption, restart/persistence and no key leakage; no production merge/release/deploy/Pilot. New candidate needs evidence and Owner acceptance. Gate III remains conditional, Gate IV HOLD; S14 open; S04 deferred. WP-01–09 closed.


### Lean installation increment — engineering review (24 November 2026)

**Engineering PASS / Owner acceptance pending.** Source `4f474639a3c310fc6c5330f1c8baa7df247a7a20`. [Regression 45420886398](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45420886398) and [package 45420886586](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45420886586) PASS: 4/4 required jobs; full source 66/66; both Windows Server 2022 clean targets with Node 24.11.0/24.14.1 and Windows PowerShell 5.1 passed 27/27 Direct/Recovery tests each, actual delivered SETUP.cmd/START.cmd, cancellation before config/seed, one GO, fresh-only authenticated ADOPT/Status, repeat refusal, no key in captured output, restart and project-list persistence, offline Edge fallback and no npm on target. F-07 representative rerun skipped by impact; Factory F-07 remains open. [Codex review](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7135438783) of exact source reported no major issues.

[Artifact 14934170779](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45420886586/artifacts/14934170779), expiry 2026-12-08 15:03:26 UTC. Independently downloaded actual wrapper; exactly README4IT.html, program ZIP, SETUP.cmd, START.cmd, _support/launcher.mjs. ZIP CRC checks, inner source, exact inventory and all 6,895 manifest size/digest entries pass. HTML inside/outside identical. Compared with frozen 13a2d7b: no added/removed inner manifest files, 6,891 identical; only README4IT.html, README4IT.md, deployment/PREBUILT_WINDOWS.md and design/PILOT_VERIFY.md changed. External launcher syntax checked. No application/runtime/schema/dependency/recovery logic change. CI uses --no-browser; actual automatic default-browser opening, interactive Explorer double-click and graceful console stop on user's desktop still require user test. Windows Server 2022 CI supports feasibility of synthetic interactive installation, not approval of actual factory server, headless unattended lifecycle/service account, firewall/ACL or migration. For server interactive synthetic testing, SETUP.cmd is permitted only after IT approval; START.cmd --no-browser avoids opening a browser (existing config only). Real-data/production setup must follow approved Gate IV migration/initialization; never seed real or existing dataset. Existing approved managed Host launcher can be used for IT-managed unattended service after separate validation; no automatic service registration/restart changes in this increment. Retain frozen 13a2d7b and its data untouched; install new candidate separately. S14 open, S04 deferred. Gate III actual Factory verification pending; Gate IV, Merge, Release, Production Deploy, Real Data, Official Pilot HOLD. This C0 record-only update does not require rebuild.


### Lean installation increment — Owner acceptance / freeze (24 November 2026)

**Decision: ACCEPTED / FROZEN.** Owner explicitly accepts Double-click Candidate `4f474639a3c310fc6c5330f1c8baa7df247a7a20` for Synthetic Laptop Test subject to the existing IT authorization and controls. Use the exact [Artifact 14934170779](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45420886586/artifacts/14934170779) and the engineering evidence immediately above; no rebuild or further software modification under this authorization. Preserve frozen 13a2d7b and its existing local data unchanged. Extract the new delivery to a separate fresh folder; do not run a second Host concurrently. SETUP.cmd is fresh synthetic setup only, not an upgrade or migration; START.cmd is subsequent managed startup. No target npm, manual archive SHA or manual IT key handling during fresh setup. Existing IT endpoint/ACL confirmation, explicit fresh ADOPT authorization, managed data and recovery controls remain in force.

New candidate interactive Explorer double-click, default-browser opening, graceful console shutdown and local restart/persistence remain to be verified on the actual Laptop. Earlier 13a2d7b local startup evidence does not establish these results for the new launcher. Actual Factory LAN, concurrent use/F-07, IT-N01–N14 / V-01–V-08 and timed recovery remain pending (IT-N04 design N/A); no actual IT permission or server unattended lifecycle verification claimed. Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot remain HOLD. WP-01–09 closed; S14 durable artifact retention open; S04 deferred. PR #3 Draft/Open/Unmerged. This C0 record-only commit is not packaged source and requires no rebuild or new regression run.


### Lean installation increment — Synthetic Laptop Test result (24 November 2026)

**Owner-reported PASS — 9/9.** For frozen candidate `4f474639a3c310fc6c5330f1c8baa7df247a7a20`, Owner explicitly submitted all nine acceptance checklist items as PASS:
1. Extract package into a new folder.
2. Stop the previous Host before testing.
3. Double-click SETUP.cmd.
4. Enter IP/port and confirm GO under the stated IT conditions.
5. Browser opens automatically.
6. Create and save a PDCA.
7. Stop Host using Ctrl+C.
8. Double-click START.cmd.
9. Verify data remains intact.

Disposition: synthetic Laptop installation/usability and reported restart/persistence acceptance PASS; demonstrated manual onboarding issue closed within this scope. No further software modification or package rebuild necessary for this finding. Evidence is the Owner's submitted checklist, not independently observed Laptop logs, ACL or formal IT permission records. Do not infer Factory LAN, multi-client/concurrent access, F-07, timed recovery, network admission/revocation, or unattended Server lifecycle PASS. Next step is actual Gate III Factory LAN verification using the same frozen artifact 14934170779, synthetic data only, subject to confirmed IT controls and existing IT-N01–N14 / V-01–V-08 criteria (IT-N04 design N/A). S14 durable retention open; S04 deferred. WP-01–09 remain closed. Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot remain HOLD. PR #3 Draft/Open/Unmerged. C0 record-only update; no rebuild or regression required.


### IT maintainability — stable installed layout (24 November 2026)

Owner approved a final directory-layout improvement after reporting 4f47463 Laptop Test 9/9 PASS and noting delivery ZIPs, setup files and commit-suffixed paths clutter the installed folder. Separate the portable installation bundle (SETUP.cmd, program ZIP, guide and support templates) from an independently located installed root. Default destination is sibling THE NODE OF PDCA, with an optional IT-selected absolute local path; never use the delivery folder, its descendants/ancestors, or an existing unrelated/legacy installation. Installed root contains exactly START.cmd, Application, Configuration, Data, Maintenance. Keep original recovery implementation under Application; Maintenance exposes a local IT recovery launcher and guide, not duplicated recovery code. Version remains in Deployment Manifest, not folder names. Store the delivery ZIP separately for maintenance; normal START and recovery must work with delivery removed. No target npm, no extra SHA gate, no runtime/schema/security/recovery changes, no automatic migration, no overwrite or cleanup of existing user data. Fresh setup may resume only empty Configuration/Data left before authorization; reject any existing installed/partial application or unrelated contents. Retain one GO, no manual fresh IT key handling, existing bind/ACL/ADOPT/Status and managed Host controls. Document that Data/Configuration are authoritative and paths must not be renamed or relocated manually; future upgrade/migration requires reviewed procedure, not SETUP. Existing frozen 4f47463 and data remain intact. Verify exact installed tree, external bundle independence, START/restart and local recovery, refusal of existing/legacy targets and cancelled setup, both Node versions on Windows CI. New candidate requires engineering evidence and Owner acceptance; Gate III actual Factory LAN still pending, Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot HOLD. WP-01–09 closed; S14 open; S04 deferred.


### IT maintainability — engineering review (24 November 2026)

**Engineering PASS / new candidate Owner acceptance pending.** Source `3cf036a51505096bfe2b88aba4ac956b30a6f300`. [Regression 45426785338](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45426785338) and [package 45426785258](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45426785258) completed successfully: 4/4 required jobs, 64/64 source tests (guide tests consolidated from six to four after removing manual command generator), 27/27 Direct/Recovery on each Windows Server 2022 clean target, Node 24.11.0 and 24.14.1, Windows PowerShell 5.1. Logs establish actual SETUP/START CMD, cancelled setup, one GO, seed/ADOPT/Status, exactly five installed entries, renamed ZIP, invalid endpoint and existing legacy target refusal, delivery relocation, restart and persistence, no key in captured output, extracted manifest intact, no target npm. Installed recovery Status verified by invoking the existing ops with new config/data paths after moving delivery; RECOVERY.cmd wrapper routing checked, interactive menu launch not executed by this QA. Offline maintenance HTML Edge test PASS. F-07 representative skipped by impact; actual Factory F-07 remains open. [Codex review](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7136270437) of exact source reported no major issues.

[Artifact 14936901255](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45426785258/artifacts/14936901255) expires 2026-12-08 15:33:41 UTC. Independently downloaded wrapper (14,393,964 bytes) contains exactly PDCA.zip, SETUP.cmd, README4IT.html and _support with launcher.mjs, START.cmd, RECOVERY.cmd templates. ZIP CRC, inner source, exact inventory and all 6,895 manifest size/digest entries passed independent inspection; HTML inside/outside identical; inner ZIP 15,500,632 bytes. Compared actual inner manifests of frozen 4f47463 and new candidate: no added or removed files, 6,890 identical, changed only README.md, README4IT.html, README4IT.md, deployment/PREBUILT_WINDOWS.md and design/PILOT_VERIFY.md. Local node --check on delivered launcher passed. No application logic/schema/dependencies/recovery implementation changes. Actual Laptop Explorer double-click, default browser, graceful console stop, installed interactive recovery menu and factory network/IT approval remain unverified for this candidate; previous 4f47463 owner-reported 9/9 stays historical. No automatic migration: preserve old system/data, choose a separate fresh installed root outside delivery, stop prior Host before setup. S14 durable retention open, S04 deferred. Gate IV, Merge, Release, Production Deploy, Real Data, Official Pilot HOLD; actual Gate III Factory LAN pending. PR #3 Draft/Open/Unmerged. Record-only update; no rebuild required.


### IT maintainability — Laptop feedback / guided setup wording (24 November 2026)

Owner reports that Candidate 3cf036a installed successfully and worked well, but the installation-folder prompt was unclear about Enter, entering a custom path and the existing parent folder. Owner requests explanatory text before each input. Treat installation success as Owner-reported, not a complete new 9/9 checklist or Factory LAN/recovery evidence. Authorized scope: improve English plain-text console instructions before each of the four existing inputs (folder, IP, port, GO), explain what will happen, default vs custom path, existing parent example, no quotes, approved network and permissions, and show chosen destination/endpoint before existing GO. Keep exactly the same input sequence, defaults, validation, confirmation and execution behavior; no extra menu or input, no new dependency, no data migration. Keep console ASCII for Windows code-page compatibility and Thai HTML guidance aligned. Add focused tests of instructions and their order in actual launcher QA. New candidate engineering verification required; existing installed system untouched and no need to reinstall solely for wording. Gate III actual Factory LAN pending, Gate IV, Merge, Release, Production Deploy, Real Data, Official Pilot HOLD. No WP reopened.


### Guided setup wording — engineering verification (24 November 2026)

**Engineering PASS / Owner acceptance of new candidate pending.** Source `5e0b87753d2e5e333cf23da6669355134c1e9e51`. [Regression 45431412939](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45431412939) and [package 45431412635](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45431412635) PASS: 4/4 required jobs, 65/65 source tests, 27/27 Direct/Recovery tests on each Windows Server 2022 clean target (Node 24.11.0 and 24.14.1, Windows PowerShell 5.1). Actual CMD QA confirmed overview, four ordered instructions before respective inputs, selected folder and URL, cancellation guidance; retained one GO, fresh setup, seed/ADOPT/status, five-entry installed layout, refusal of invalid endpoint/existing target, delivery relocation, restart/persistence and installed recovery status. F-07 representative skipped by impact; actual Factory F-07 remains open.

[Artifact 14937983273](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45431412635/artifacts/14937983273), expires 2026-12-08 15:57:48 UTC. Independently downloaded actual wrapper (14,396,140 bytes), ZIP CRC/inventory/source and all 6,895 manifest entries verified; HTML inside/outside identical; launcher node --check PASS. Compared with 3cf036a actual archive: 6,894 inner entries identical, only README4IT.html differs; external launcher text changed, CMD wrappers identical. No application logic/schema/dependency or recovery implementation changes. Previous Codex review covers 3cf036a, not this text-only increment; no additional Codex review requested under risk-based verification. Actual user reading/understanding of revised prompts not yet verified. Owner reported prior 3cf036a installation success; existing installation does not require reinstallation solely for prompt wording. New candidate awaits Owner acceptance; no changes to existing data. Gate III Factory LAN pending; Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot HOLD; S14 open, S04 deferred. C0 record-only update; no rebuild required.


### Guided setup wording — Owner acceptance / freeze (24 November 2026)

**Decision: ACCEPTED / FROZEN.** Owner explicitly accepts Guided Setup Candidate `5e0b87753d2e5e333cf23da6669355134c1e9e51` for Gate III Factory LAN Verification using synthetic data only, subject to the existing IT authorization and controls. Use the exact [Artifact 14937983273](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45431412635/artifacts/14937983273) and engineering evidence above. This is the accepted delivery baseline for further Factory LAN verification; preserve earlier frozen candidates and installed data. No further rebuild or software modification under this authorization. The installed 3cf036a system need not be reinstalled merely for wording; record the actual candidate used in each test and do not conflate historical evidence with the new package. For validation of 5e0b877 installation, use a separate fresh root and stop the previous Host; no automatic migration, overwrite or reseeding existing data.

Retain IT-approved private endpoint, network/data scope, ACL, explicit GO/fresh ADOPT authorization, one writable Host, managed data and recovery controls. Actual Factory LAN admission/revocation, concurrent users/F-07, IT-N01–N14 / V-01–V-08, timed recovery and unattended Server lifecycle remain unverified (IT-N04 design N/A). Actual comprehension of revised prompts and interactive Recovery launcher remain unverified. Previous Codex review applies to 3cf036a only; the text-only 5e0b877 increment has passed focused and Windows CI verification without another Codex review. No actual Factory approval or test result inferred. Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot remain HOLD. WP-01–09 closed; S14 durable retention open; S04 deferred. PR #3 Draft/Open/Unmerged. This C0 record-only change does not require rebuild or regression.


### Image Viewer UX Improvement — approved C3 increment (24 November 2026)

Owner reports Guided Setup 5e0b877 works well on Laptop and requests better inspection of visual evidence. The existing image dialog is constrained to 740px and 72vh. Owner explicitly approves Three-stage Image Zoom and all eight acceptance criteria before Factory LAN verification. Preserve frozen 5e0b877 and installed data; new candidate requires verification and acceptance. Reuse native dialog and existing authenticated blob image URL; no new dependency, storage/upload changes, backend/API, schema, deployment model, installer flow or new features. Normal preview -> fit to viewport -> 2x fit (scrollable in both axes) -> normal; each click or keyboard activation cycles, with clear current mode/next-action hint and zoom cursor. Close by existing backdrop, Escape or X; return to the existing canvas/inspector without changing selection, camera, drafts, locks or autosave; reopening starts normal. Preserve aspect ratio, handle tall/wide images and resize; zoom is display only, not extra source resolution. Both thumbnail and inspector entry points. Verify on actual Edge private HTTP: dimensions/aspect, overflow and scrolling, cycle/reset, all close paths, reopening, selected node and persisted graph unchanged, draft/edit and canvas behavior retained. Run existing regression and clean Windows package tests, with F-07 impact review; no merge/release/deploy or real data. Gate III actual Factory LAN remains pending; Gate IV, Merge, Release, Production Deploy, Real Data and Official Pilot HOLD. S14 open, S04 deferred.


### Image Viewer — first verification failure / test-harness correction (25 November 2026)

Candidate `bbbf52b74db4344cc793afa1fd53fac1393dae47`: [source regression](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45437280780) 65/65 PASS; package build PASS; 27/27 Direct/Recovery tests on each clean target PASS; both Windows E2E jobs FAIL at direct-edge.mjs:213 (Viewer fit timeout after synthetic Enter from thumbnail). The preceding actual mouse normal/fit/2x/reset, aspect, scroll extents, X close and unchanged selection/camera/graph checks completed. Later Escape/backdrop/resize/autosave and remaining package flow not reached. [Codex](https://github.com/FillGH/THE_NODE_OF_PDCA/pull/3#issuecomment-7137737407) found no major issues for bbbf52b. F-07 representative skipped by impact. Reproduced CDP event issue independently in local Chromium with a native button inside a dialog: original keyDown without text generated keydown/keyup only, no keypress/click; adding text and unmodifiedText CR generated native keypress/click, same as Playwright keyboard.press('Enter'). Correct QA event generation and assert focus; no runtime changes or reduced acceptance criteria. Actual full Windows rerun required; not yet PASS. Preserve frozen 5e0b877, all previous data and HOLD gates.

### Lean Verification Roadmap — Owner decision (25 November 2026)

Owner explicitly approves merging Gate III/IV into Phase 1 — Server Readiness, and Official Pilot/Final Acceptance & Release into Phase 2 — Pilot & Final Acceptance, retaining all existing acceptance criteria, IT approvals, Data Integrity and Stop/Go conditions. See the current Decision Gates and updated PILOT_VERIFY.md. Eliminate redundant full Laptop verification if the final Server is available; do not eliminate mandatory controls or needed migration/recovery rehearsal. One evidence matrix, two explicit exit decisions. Actual Server readiness/authorization NOT TESTED; no release or execution authority inferred from this documentation approval. Existing frozen candidate and Image Viewer verification history remain intact. C0 planning/record update only, no software/CI change or package rebuild; existing running verification is separate. S14 open, S04 deferred; PR #3 Draft/Open/Unmerged.


### Image Viewer — corrected verification (25 November 2026)

**Engineering PASS / Owner acceptance pending.** Exact packaged source `57c54860958b41479b4886883af3713370cfd909`; [source regression 45505656952](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45505656952) 65/65 PASS; [package 45505656996](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45505656996) PASS. Four required jobs passed, 27/27 Direct/Recovery on each Windows Server 2022 isolated target Node 24.11.0/24.14.1. Both actual Edge logs report IMAGE VIEWER PASS (thumbnail/inspector, normal/fit/2x/reset, aspect for attached demo image, scroll extents, resize, native keyboard/X/Escape/backdrop, unchanged graph/selection/camera, pending edit saved). Security, sibling-tab collaboration/offline draft/reconnect, exports/history/Trash/restart, Guided Setup, five-entry installed layout, local installed recovery Status and no target npm also PASS. F-07 representative skipped by impact; actual Server F-07 remains pending. The previously reviewed runtime bbbf52b is unchanged by the test-harness correction 57c5486; Codex receipt for bbbf52b is not a separate review of 57c5486. No claim of exhaustive portrait/wide-image or physical drag coverage; actual user/device usability and those specific scenarios remain for target verification as appropriate.

[Artifact 14971614509](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45505656996/artifacts/14971614509), expires 2026-12-08 22:58:05 UTC. Independently downloaded actual wrapper 14,396,982 bytes; outer/inner CRC, exact source, manifest inventory and all 6,895 size/hash entries passed. Inner ZIP 15,502,338 bytes matches CI digest; HTML inside/outside identical. Compared actual frozen 5e0b877 and new manifests: no added/removed paths; only web/canvas.css, web/canvas.js, web/index.html, web/inspector.js and README4IT.html (source metadata) differ. External SETUP/START/RECOVERY CMD identical; launcher/guide metadata updated by build. No backend/schema/dependency changes. Prior frozen 5e0b877 preserved. Lean roadmap doc commit e10daef is not the packaged source. No rebuild for this record. Phase 1 actual Server availability/authorization/evidence pending; explicit IT/Owner confirmation required before synthetic Server execution. Production Deploy, Real Data, Official Pilot, Merge, Release HOLD; S14 open, S04 deferred; PR #3 Draft/Open/Unmerged.


### Image Viewer — extended component retest (25 November 2026)

Owner requested an additional test. Reopened actual artifact 14971614509 / source 57c54860958b41479b4886883af3713370cfd909; wrapper/inner ZIP CRC, exact inner CI digest, exact inventory, all 6,895 manifest byte sizes and SHA-256 entries and identical inner/outer HTML independently verified again. No rebuild. Extracted packaged application seeded/served an isolated synthetic demo on Linux Node 22.16.0 (not approved Windows runtime); local Chromium navigation was blocked by its managed URL policy, so no new integrated local-browser PASS claimed. Instead exercised the exact extracted figure dialog markup, canvas.css, viewer functions and closeOnBackdrop in an isolated Chromium/Playwright about:blank fixture with generated PNGs and blob URL lookup; fixture substitutes image source lookup and direct X-close for application integration. Actual pointer clicks/scroll and keyboard events, not state injection into viewer. Four PNG sizes (3000x600, 600x3000, 1600x1000, 40x25) x four viewports (1920x1080, 1440x900, 640x760, 375x667): 16/16 PASS for normal->fit->2x->normal, fit bounds, aspect, 2x sizing, reach both scroll extents, Escape and focus restoration to fixture trigger. Three additional scenarios (wide/portrait/normal): 3/3 PASS for native Enter cycling, resize from 1920x1080 to 640x760 while zoomed, actual wheel scroll on applicable axis, reset and actual backdrop click. These are supplementary component tests, not Factory evidence, not proof of mobile support; do not infer new integrated selection/draft/drag tests from the fixture. Prior Windows integrated Edge/graph/draft evidence remains valid; physical Node dragging and actual user Laptop/Server feedback not independently retested here. No new defect observed in tested component scenarios. Candidate remains Engineering PASS / Owner acceptance pending. Phase 1 Server readiness/IT authorization pending; Real Data, Official Pilot, Production Deploy, Merge, Release HOLD. C0 record-only, no runtime/CI modification or rebuild.


### Image Viewer — Owner acceptance / freeze (25 November 2026)

**Decision: ACCEPTED / FROZEN.** Owner explicitly accepts Image Viewer Candidate `57c54860958b41479b4886883af3713370cfd909` as the engineering baseline for Phase 1 — Server Readiness under the Lean Verification Roadmap. Use the exact [Artifact 14971614509](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45505656996/artifacts/14971614509), expires 2026-12-08 22:58:05 UTC. Engineering evidence: 4/4 required Windows CI jobs PASS; 65/65 source regression; 27/27 Direct/Recovery on each tested Node version; actual Edge Image Viewer and integrated regression PASS; supplementary isolated component scenarios 19/19 PASS; manifest 6,895/6,895 independently verified per preceding records. Preserve historical frozen 5e0b877 and all existing installed data. Do not rebuild, overwrite, reseed, or modify the accepted package under this authorization. Subsequent documentation commits are not packaged source identities.

Acceptance is engineering-scope only, not actual Factory Server/LAN acceptance. Prior component fixture cannot establish new integrated Node drag, session or actual user/device evidence; actual target verification remains pending. F-07 representative skipped by impact; actual Server F-07 remains open. Phase 1 uses synthetic data only after actual IT/Owner confirmation of intended Server, endpoint, permitted access/data scope and applicable controls. Keep all existing acceptance criteria, one writable authority, recovery and migration/rollback safeguards; reuse valid evidence only as permitted by the roadmap. STOP/GO 1 and STOP/GO 2 remain mandatory. Real Data, Official Pilot, Production Deploy, Merge and Release remain HOLD until applicable evidence and explicit approvals. WP-01–09 closed; S14 durable retention open, S04 deferred. PR #3 Draft/Open/Unmerged. C0 record-only change; no new runtime verification or rebuild required.


### Development closeout and handover to OPERATE & LEARN — Owner decision (7 December 2026)

Owner explicitly requests ending the current complete-feature development project, using the system, capturing actual user feedback for future patches/versions and transferring lessons to Project Starter Development Kit. On 25 Nov Owner reported handing the frozen package to IT; on 27 Nov Owner reported IT had installed it, it opened and worked; on 7 Dec Owner reports it works and wants to end development. Treat these as Owner reports, not independent Server observations, full V-01/V-03 PASS, verified installed manifest identity, company security approval, or a scored Official Pilot. No new technical defect reported in this request.

**Development disposition: CLOSED / ACCEPTED FROZEN ENGINEERING BASELINE.** WP-01–09, Lean Installation and Image Viewer engineering acceptance remain closed. Accepted source `57c54860958b41479b4886883af3713370cfd909`; exact [artifact 14971614509](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/45505656996/artifacts/14971614509). Re-downloaded 7 Dec before expiry; actual outer 14,396,982 bytes, CRC PASS; inner 15,502,338 bytes, SHA-256 b79b4ea44bd1009f9c0272e154547bfee08ed4681ef6ce5452a9ddce42d1440f matches CI; source/profile/inventory and 6,895/6,895 entries checked by bytes and hash; internal/external HTML identical. Original ZIP provided again for approved durable IT storage (artifact expiry 9 Dec 2026 05:58:05 Asia/Bangkok). S14 remains OPEN until IT/Owner confirms durable copies; no manual SHA gate for installation. S04 remains deferred. No package rebuild, source/runtime modification, deployment or data operation.

| Remaining acceptance / operational evidence | Disposition |
| --- | --- |
| V-01/V-03 installation/open/basic use | PARTIAL / Owner-reported only; actual target identity, unattended startup/restart/persistence and full functional evidence pending |
| V-02 and IT-N01–N14 | NOT TESTED/NOT EVIDENCED beyond Owner-reported installation/use; IT-N04 design N/A unless TLS required; IT authorization of actual endpoint/access/cleartext data scope remains independent |
| V-04–V-06 including actual F-07 / concurrency | NOT EVIDENCED for actual target |
| V-07 full recovery/rollback and RPO/RTO | NOT EVIDENCED for actual target; mandatory and safety-critical |
| V-08 operating ownership/migration | NOT EVIDENCED for actual target; confirm IT primary/alternate/maintainer and protected data |
| Official Pilot / STOP-GO 2 | NOT TESTED under approved protocol; no reported participant/task/usability scores |
| Formal release/merge | HOLD; PR #3 remains Draft/Open/Unmerged; no formal GitHub V1.0 release or production GO inferred |

Owner's administrative development closure is recorded without silently changing the accepted Hard Gates (D-065/D-070/D-071) or declaring an untested acceptance PASS. Actual IT authorization, network admission/revocation, data classification, one writable Host, verified backups/recovery and existing operational safety criteria remain required before authorizing real-data use or expanding access. Until confirmed use synthetic data only; if real data is already present, coordinate with IT to preserve/protect it and contain unauthorized access, not delete/reseed it. Preserve existing authoritative Workspace/Audit, Configuration, backup and pointer. Existing IT/Owner-approved activity only. Test/evidence outstanding as operational follow-up; no new ceremony or repeat of valid CI results. Formal Phase 1/2 release gates remain as defined; Owner may provide actual evidence or explicitly propose an appropriately risk-assessed revision, not a fabricated pass.

**OPERATE & LEARN:** Collect feedback in one IT-approved location (see [LESSONS_LEARNED.md](LESSONS_LEARNED.md)); no speculative feature development. Urgent security, data integrity, recovery or availability defect: contain, notify IT/Owner, preserve evidence; address with targeted corrective increment. Ordinary defects and improvements: triage based on impact/reproducibility and bundle when justified; authorize a separately identified new candidate, keep the frozen baseline and data, test impacted paths and plan safe update/rollback. Reuse valid evidence; do not release silently. No user information or company data in public GitHub. Proposed versioning conventions: 1.0.x fixes, 1.x feature increments, major version for breaking changes; formal version/tag only after authorized release. Starter Kit lesson review is a separate next project, not a new PDCA development scope.

This is a C0 documentation/administrative closeout record, not a new packaged source or release. Historical evidence preserved. No automatic merge, tag, public release, deployment, or changes to the existing Server. No regression or packaging run manually requested. Post-push verification observed [regression run 47794370782](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/47794370782) automatically triggered because new LESSONS_LEARNED.md is not in existing paths-ignore. No packaging run observed; frozen artifact unchanged. This is incidental CI, not a new release gate or a reason to rebuild. Leave workflow unchanged under this documentation-only closeout; consider a documentation trigger policy in the Starter Kit retrospective.

## NV-EC01 — Approved next-version scope (2026-12-17)
Owner accepted WP-00 Revision 1.0 at f45969ab45d8df39fbb18d9ff429c098a1b92730, including the interaction baseline, shared data contract, six-WP plan and all 33 acceptance criteria in Master Backlog V0.2 at 753fabf3dbe189232955f2107ea6da1ca970d6dd. This section supersedes the historical exclusion of cross-PDCA Action dashboards in D-092/R-86 only for the bounded scope below; historical decisions and verification results remain intact.
- D-092 amendment: retain the existing per-PDCA Action Overview and its status distribution; additionally permit read-oriented Global Action Center (BL-001) and Workspace Action Summary (BL-002) across accessible committed active records. No inline editing, notification or task engine.
- BL-003: additive Yokoten specialized search/browse of existing active nodes, source navigation, reference-only interpretation; no separate knowledge database, AI search, copying or cross-PDCA links.
- Approved design and AC mapping: design/NEXT_VERSION_WP00.md at the accepted commit. All 33 criteria remain mandatory; new execution evidence not yet available.
- Implementation authority: WP-01 shared read logic and metrics, unit/store/API tests, reconciliation, search regression and performance baseline only. WP-02–05, merge, release, deployment and production data changes remain unauthorized. No schema migration, new dependency, cache or infrastructure without further approval.
- NV-EC01 is a working candidate identifier, not a formal release. Existing accepted engineering baseline and outstanding operational gates remain unchanged.

## NV-EC01 WP-01 — Owner UAT and engineering closeout (2026-12-18)

Owner confirmed **UAT-01–07 PASS (7/7)** and **ACCEPTED / CLOSED WP-01** in engineering scope on `15f7568fde221c38b2e1ed10df06791978a9e47c`, branch `pilot/nv-ec01-wp01`. PROJECT NEXUS Pilot 002 engineering is closed. Owner accepted the [engineering report](design/NEXUS_PILOT_002_CLOSEOUT.md) and [lessons learned](design/NEXUS_PILOT_002_LESSONS.md) at `d44dbc693be67dd4d55f456df05a143bf897c739`. This decision supersedes the report's pending acceptance status. The proposed integration branch was not authorized. See the [final acceptance record, resume checkpoint and future GitHub plan](design/NEXUS_PILOT_002_ACCEPTANCE.md).

B2: 76 PASS / 0 FAIL / 3 BLOCKED (DIRECT-06/07/12). Preserve the measured performance baseline. Q01-A Protected Client remains FAIL with accepted WP-01 residual risk. G-01, G-02 and G-03 remain OPEN. All 33 criteria and WP-00 allocations remain in force; full acceptance is pending. Integration, WP-02–05, optimization, push, merge, release, deployment and production data remain on hold. This documentation update leaves the tested product unchanged.

## WP-M01 — Targeted governance migration (2026-12-19)

Owner accepted WP-M00 and authorized project-specific integration of [Starter Kit v0.5](https://github.com/FillGH/project-starter-development-kit/tree/53a845ef8cc820cf5086f2238ec87184c201390e) from the project's v0.3 origin. The aim is to preserve context across handoffs and make provider, workspace and verification boundaries explicit. Retain DEFINE → DESIGN → BUILD → VERIFY → OPERATE → LEARN, the Ready to Build and Ready to Release gates, and project-specific C0–C3 impact controls.

Scope: one authorized lead, local edits to README.md, PROJECT.md and AGENTS.md, M-AC01–12 static verification and one local documentation commit. No product version change, new runtime evidence, technical qualification or governance closure. The accepted parent is the rollback reference; any scoped revert requires Owner approval. WP-02 (BL-002 + BL-001) through WP-05, optimization, product remote access, integration, release and deployment remain on hold.

## WP-M01 acceptance and WP-02A authority (2026-12-19)

Owner accepted the project-specific v0.5 governance and authorized the combined Workspace Management Dashboard and Global Action Center under WP-00 Rev 1.0. This lifts the implementation hold for WP-02A only. One authorized OpenAI Astra Medium Lead may implement, author tests, review statically, correct within scope and commit locally. Preserve the existing Overview, Inspector editing, access, collaboration, draft and lifecycle contracts. Stop on material design, security, data integrity, dependency or schema deviation. No delegation, product remote operations, runtime, security experiments, WP-03–05, integration, release, deployment or production data. WP-02B requires separate authority and runner assessment. All new runtime checks are NOT TESTED.

### WP-02 expected results before implementation

Use the [WP-00 matrix](design/NEXT_VERSION_WP00.md) and original backlog. At Bangkok 2026-12-18, use two same-name workspaces: A (assigned category) has Blocked due 17 Dec, Completed due 18 Dec (both PIC Nok), and an undated Canceled action. B (no category) has an unassigned Not Started due 18 Dec and undated In Progress (PIC nok). Add a non-Action, a trashed child and a trashed parent. Expected Total/Open/Completed/Canceled/Overdue: A 3/1/1/1/1, B 2/2/0/0/0, combined 5/3/1/1/1. Completion A 50%, B 0%; empty or all canceled N/A. WP-01 reference stays 6/11 = 54.5%.

- AC01-01–04, AC05-01–04, AC-S02: compare saved ID sets and totals before paging. PIC is trimmed and case-sensitive, blank means unassigned. Combine dimensions by AND, statuses by OR. Undated last both ways. On 19 Dec only B's due open action newly becomes overdue.
- AC01-05–08, AC05-05–08, AC-S06/07: duplicate hits open by exact ID; a removed or reclassified Action cannot open a substitute. Preserve search hits and category actions, separate Action Completion from Overview distribution. Confirm refresh on entry, manual request and return, exclude drafts, preserve edits and locks, reject unauthorized access, clear on exit and reject stale replies. Failed reads must be distinguishable from empty success.
- Preserve AC-S01/03/04/05/08 integrated verification in WP-04. Compare WP-01 workload and new read impact separately. No new performance threshold.

### WP-02A engineering handover · 2026-12-19

Lead only `openai/gpt-6.3-astra#medium`, authorized local Product Source. Static self-review only; no independent reviewer. Session permission entries for browser/skill do not demonstrate worker confinement. G-01–03 and suspension unchanged. Candidate parent `aa0e0f9`, tree `6c46d1fd3d83cd73a6c3f738c9bbd48031eeae95`. PASS: local ancestry, 12-file scope, staged and committed whitespace checks, unchanged pinned backlog/design/oracle/lockfile, no dependency, DDL or access policy changes. Initial unquoted tree lookup failed in PowerShell; quoted Git revision verified. Remote state unknown.

| Original AC | Static path inspected (PASS for wiring only) | WP-02B evidence required (NOT TESTED) |
|---|---|---|
| AC01-01–04, AC05-01–04, AC-S02 | `src/store.js` active iterator, `web/action-metrics.js` shared counts, `web/action-center.js` cards, filters and rows | `test/wp02.test.js` plus WP-01 oracle, same clock/snapshot Overview comparison, duplicate names, ID ties, 51+ rows, Thai sorting and blank values |
| AC01-05–08, AC05-05–06, AC-S03/06 | `src/server.js` protected GET; `web/workspaces.js`, `web/canvas.js` session and Inspector path; `web/index.html`, `web/canvas.css` controls | Denial/revocation, search and create, category rename/removal, stale source after Trash or reclassification, Restore, sibling lock, failed save/draft, keyboard and 1920×1080 light/dark |
| AC05-07–08, AC-S07 | Error paths clear results; explicit Action Completion; generation guards | Malformed persisted data, failed reads, stale replies, exit during request, retry and empty success |
| AC-S01/04/05/08 | Existing schema and synchronous reads; all matching rows sorted in memory | Legacy DB, matched concurrency, read latency and memory. Pages are fresh snapshots; concurrent edits may move rows. Full integrated acceptance remains WP-04. |

**Proposed WP-02B only after approval.** Verify current branch, candidate, documentation delta, clean worktree, role and scope. Compare `D:\Nexus-Pilot002\` evidence and closeout against current Windows Sandbox 0.8.114.0, Node 24.14.1 x64, npm 11.11.0 offline, SQLite 3.51.2 and Edge 159.0.4402.55. Check hashes, dependencies, mappings, isolation, disabled redirection and output boundary again. Requalify affected controls after drift; block if required evidence or Q01-A decision missing. Preserve prior inputs and outputs. Use a separate read-only candidate snapshot and reviewed runner inputs, isolated synthetic guest and empty evidence output as above.

Explicitly include WP-02 tests alongside WP-01 and applicable regression. In a fresh guest DB adapt a copy of the previous browser harness to import `tools/qa/wp02-browser.mjs` and invoke `verifyWp02Browser({js, until, ws})` after synthetic sign-in with `seed(store,10)`. The helper is not a standalone runner. Keep WP-01 smoke separate. Compare plain/metrics/center readers against matched editors-only controls (50 × 200 nodes, 10 editors); record overlap, conflicts, saved identities and payloads. DIRECT-06/07/12 BLOCKED pending approved private NIC. Retain exact inputs, raw failures and results, verify export hashes/scope without executing exports on Host, then authorized cleanup and shutdown verification. Stop before further work or integration.

### WP-02B authority and Engineering Lead change · 2026-12-19

Owner authorized WP-02B runtime verification, adaptive correction within WP-02 and Owner UAT preparation for candidate `b7c508d`, with Q01-A residual risk accepted for WP-02B only (Q01-A remains FAIL). The OpenAI Astra Medium Lead ran preflight, E1 (aborted before launch: manifest enumeration), E2 and E3, then its quota was exhausted. The Lead stopped on resume because the contract prohibited provider substitution. The Owner then approved `anthropic/claude-opus-5-5` (Claude Code harness in OpenCode) as sole Lead for the remainder of WP-02B under the same scope, permissions and prohibitions, limited to Product Source and synthetic evidence for WP-02B. The Owner confirmed this provider is outside the Free provider suspension and acknowledged that the conversation history, including excerpts of the source, project records and evidence paths, was transferred when the session switched. No delegation or additional provider. G-01 and G-02 remain OPEN. Observed OpenCode session metadata records provider `claude-agent`, model alias `opus`, variant `medium`. The harness reports `claude-opus-5-5`. The resolution of that alias was not independently verified.

### WP-02B engineering verification · 2026-12-19

Runner reuse: same `D:\Nexus-Pilot002\candidate\runtime.wsb` profile (networking, clipboard, printer, audio, video and vGPU disabled; ProtectedClient requested; read-only input; initially empty output; no repository mapping), Sandbox 0.8.114.0. Prior hash indexes 6/6 re-verified (169 files). Targeted requalification in every guest: input write denied, output empty, loopback-only addresses and routes, manifest hashes, Edge 159.0.4402.55, Node v24.14.1 x64, SQLite 3.51.2, npm 11.11.0 offline, 211 locked packages. Q01-A remains FAIL. Runner scripts and evidence: `D:\Nexus-WP02B\` (`runner-hashes.csv`, per-run `before.csv`, `evidence-hashes.csv`, `closed.txt`). Each engineering Sandbox was stopped with zero instances remaining.

| Run | Identity | Result |
|---|---|---|
| E1 | — | Not launched: manifest enumeration read its own file. Runner corrected. |
| E2 | `b7c508d` + reused WP-01 product `15f7568` as baseline | WP-02 4/5 (harness: restore read the active revision of a trashed workspace; fixed `fc77c42`, test only). WP-01 targeted 14/14. Regression 62 PASS / 0 FAIL / 3 BLOCKED (DIRECT-06/07/12). Legacy compat, WP-01 browser, Action Center browser (1920×1080 light/dark, stale source, filters, edit/return, stale replies, failure, retry, exit), 400-row paging and Overview reconciliation PASS. |
| E3 | `fc77c42` | WP-02 5/5. Extended browser FAIL: single click after lock release. Root cause (E4 probe): the client learns release from the 900 ms poll and ignores clicks against a cached foreign lock (unchanged WP-01 behavior). Harness retries like a user. |
| E4 | `fc77c42` | Edit acquired on the third click. FAIL: assertion expected the rejected value in the live field. Accepted design keeps a definitively rejected edit as a reviewable draft and shows the committed graph (poll/block unchanged since `aa0e0f9`). Oracle corrected to require the draft review to show `Blocked` against committed `Completed`. |
| E5 | `fc77c42` | WP-02 5/5. Extended browser PASS: create, Completion 0/33.3/54.5%/N/A, duplicate-name search and sorting, all filter dimensions, due direction, category CRUD and removed filter, explicit dashboard failure, second-session Trash/Restore/save, lock, rejected autosave, navigation guard, discard. |

Performance (E2, same guest, 3 interleaved runs, 10 editors, 4 readers, 300 saves and 120 reads per mode, ms median/P95/max). WP-01 product baseline: solo 62.8/113.6/191.2, plain 83.4/134.6/168.2, metrics 102.6/165.1/237.3. Candidate: solo 64.8/113.3/144.9, plain 83.6/131.0/150.5, metrics 105.1/168.0/195.5, Action Center 108.1/166.0/234.0 (reads 29.6/51.9/100.0). All modes: 300 receipts and markers, 3 expected lock conflicts, 0 unexpected errors, positive overlap. Store 50 × 200: plain search 11.2, metrics 23.1 median (WP-01 11.9/24.6). Full Action Center over 10,000 Actions: 38.7/50.3/54.6. Action Center readers match existing metrics readers; both raise save P95 about 50 ms over editors-only. No threshold exists; no optimization proposed. Physical LAN is not covered.

AC status: AC01-01–08, AC05-01–08, AC-S02/06/07 PASS in engineering scope. AC-S01 legacy open PASS (synthetic). AC-S03 applicable regression PASS. AC-S04/05 PASS in single-Sandbox scope. AC-S08 PASS. Full 33-AC acceptance remains WP-04. Self-verification only; no independent reviewer.

**Owner UAT ready.** Sandbox `eea40872-3895-4fc1-b43a-11ee28703203` (run `U1`, candidate `fc77c42` archive SHA-256 `2185BA7C…87A9`), server `http://127.0.0.1:4175/` in the guest, synthetic data only, startup oracle PASS. Checklist: `D:\Nexus-WP02B\U1\OWNER-UAT-TH.md` (16 items, all NOT TESTED by Owner). Keep the Sandbox open until the Owner finishes. Next decision: Owner UAT result and WP-02 acceptance.

### WP-02B Owner UAT and engineering closeout · 2026-12-19

Owner confirmed UAT **16/16 PASS** on `fc77c42` (synthetic data, Sandbox `eea40872…`). No per-item notes and no Owner UX issues were reported. Record: `D:\Nexus-WP02B\U1\OWNER-UAT-RESULT.md`.

Closure: when closeout began, zero Sandbox instances and no Sandbox process remained. The Lead did not issue the stop; the closure time and actor are not recorded. All four guest evidence files and six preparation files matched their ready-state hashes; `startup.txt` matched the hash observed while running. No guest database was exported. Indexes: `U1/preclose-hashes.csv`, `U1/closure-hashes.csv`, `U1/closed.json`/`closed.txt`. E2–E5 evidence (39/13/13/13 files) and `runner-hashes.csv` (10) re-verified. Archive index `D:\Nexus-WP02B\archive-index.csv` (214 files, SHA-256 `3927664D…40B6`). `D:\Nexus-Pilot002\` is unchanged.

Preserved unchanged: Stage A 19 PASS / 2 FAIL / 1 NOT TESTED; Q01-A FAIL (residual risk accepted for WP-01 and WP-02B only); Q01-B PASS for tested scope; DIRECT-06/07/12 BLOCKED; G-01 FAIL / OPEN, G-02 and G-03 UNCONFIRMED / OPEN; E1 not launched; E2 WP-02 4/5, E3 and E4 browser FAIL with recorded causes; WP-01 historical evidence. No independent reviewer; full 33-AC acceptance remains WP-04. Backlog status remains PROPOSED.

Remaining risks and UX findings (Lead-observed, not Owner-reported; proposed DEFER pending Owner decision): (1) about 1 s after another session releases a lock, an edit click is ignored until the next 900 ms poll (WP-01 behavior); (2) after a definite autosave rejection, the field shows the committed value and the edit survives only as a reviewable draft behind "ตรวจฉบับร่าง"; (3) Action Center pages are separate snapshots, so concurrent edits can shift rows between pages; (4) if a selected filter option disappears, the Action Center resets it and asks for a manual refresh; (5) aggregate readers raise save P95 by about 50 ms in the single-Sandbox workload; no threshold, physical LAN untested; (6) model alias resolution and provider controls (G-01/G-02) remain unverified.

**Resume checkpoint.** Branch `dev/nv-ec01-wp02`; product `b7c508d`; tested `fc77c42`; documentation-only commits follow. Verify HEAD, clean tree and unchanged `pilot/nv-ec01-wp01` `f6a9c85`, `docs/nv-ec01-kit-v05` `aa0e0f9`, `main` `edd8d98`. Runner and evidence: `D:\Nexus-WP02B\`. Next decision: Owner engineering acceptance of WP-02, then separate WP-03 authority (provider, runtime and Q01-A decisions do not carry over).

## WP-02 acceptance and WP-03A authority (2026-12-19)

Owner accepted NV-EC01 WP-02 (BL-001 + BL-002) in engineering scope: product `b7c508d`, tested `fc77c42`, branch `dev/nv-ec01-wp02` at HEAD `0b9e0f7`, Owner UAT 16/16 PASS. UX findings 1–4 of the WP-02B closeout are **DEFER**. G-01/02/03, Q01-A and DIRECT-06/07/12 are unchanged. Full 33-AC acceptance remains WP-04. Integration, push, merge, release and deployment are not approved.

Owner then authorized WP-03A: BL-003 Yokoten Library under WP-00 Rev 1.0 and AC07-01–09 on local `dev/nv-ec01-wp03` from `0b9e0f7`. Sole Lead `anthropic/claude-opus-5-5`; Product Source processing for WP-03 only. Subagents are permitted within the previously exercised scope and only OpenCode Go plan providers; the Lead used none in WP-03A. Owner clarification: subagent approval does not approve every OpenCode Go provider or model; before any delegation verify actual provider and model ID, Product Source authorization, effective tool permissions, file scope, sanitized workspace and ownership, and the Free provider suspension. If a mandatory control cannot be confirmed, send no protected context and the Lead works alone. Permitted: implementation, test authoring, static review, in-scope correction, local commits. Prohibited: schema change, new dependency, index or knowledge base, copying or cross-PDCA links, approval status on results, runtime, WP-04–05, remote, release, deployment. All WP-03 runtime checks are NOT TESTED until WP-03B.

### WP-03 expected results before implementation

Fixture (synthetic, Bangkok time irrelevant). Workspace P "Twin": `m1` Measures "Torque standard" / content "Check torque every shift"; `m2` Measures, Thai title stored in non-NFC order (WP-01 `THAI_REORDERED`); `dup1` Measures "Same name" / 300 × "x"; `r1` Status & Result "Result report" / 200 × "A" + " torque " + 200 × "B"; `a1` Action "Torque action"; `f1` Fact "Fact torque"; `h1` Measures "Hidden torque" moved to Trash. Workspace Q "Twin": `dup2` Measures "Same name". Workspace G "Gone": Measures "Gone torque", whole workspace in Trash.

- AC07-01/06/07: `q=torque&cat=all` returns exactly m1, r1, f1, a1 in that order (Measures, Status & Result, then other categories ordered by title). `TORQUE` gives the same. Thai NFC and non-NFC queries both find m2. Trashed node, trashed workspace and unsaved drafts never appear. Existing workspace search behavior is unchanged.
- AC07-02/03: `cat=5` with empty keyword returns 4 rows (dup1, dup2, m1, m2); same-name rows tie-break by PDCA ID. `cat=4&q=torque` returns r1 only. A request with neither keyword nor category is rejected (400). Restoring h1 makes `cat=5` return 5.
- AC07-04: each row has exactly `pdcaId, pdcaTitle, nodeId, title, cat, excerpt`, with no images, links or history. The excerpt is plain text of at most 160 code points plus ellipses: it centers on the content match (r1 starts and ends with "…"), falls back to the start of the content (dup1 = 160 × "x" + "…"), and is empty when content is empty.
- AC07-05: the UI opens the exact PDCA and node by stable ID. A node whose category changed still opens and is labelled changed. A missing or trashed node shows an explicit error and refreshes; it never falls back by name.
- AC07-08/09: the page states that results are reference only and not approved standards. The read leaves revision, history, audit and raw graph unchanged and creates nothing.
- Shared: session required (403), `no-store`, invalid parameters 400, malformed persisted node text gives an explicit 500 without repair, failure is distinguishable from an empty result, stale replies are ignored, session exit clears results.

### WP-03A engineering handover · 2026-12-19

Lead `anthropic/claude-opus-5-5` alone (OpenCode metadata `claude-agent` / `opus`, alias resolution unverified). No subagent or other provider. Static self-review only. Candidate `310ed3b`, parent `0b9e0f7`, tree `2fd07450352a2934b5470fcc6ee109c34672dbaa`; 11 files. PASS (static): ancestry, staged whitespace check, no package, lockfile, fixture, schema or SQL write changes, 12/12 Yokoten DOM references resolve, no duplicate HTML IDs, read path uses the existing active iterator (Trash-aware) and returns no images, links or history. Expected results were recorded before implementation; `test/wp03.test.js` encodes them as literals. Executable checks: NOT TESTED.

Implementation: `GET /api/yokoten?q=&cat=&limit=&offset=` (session-protected route, `no-store` by the existing server header), validation (unknown or repeated keys, `cat` 0–6 or `all`, `q` ≤ 200, limit 1–200, require keyword or category), NFC case-insensitive title/content match, excerpt ≤ 160 code points around the content match, order Measures → Status & Result → others, then PDCA title, node title, PDCA ID, node ID. `web/yokoten.js`: category choices (Measures default), keyword with 250 ms debounce or submit, explicit refresh, as-of time, paging, generation guard, explicit failure, reference-only notice, clear on session exit. Source navigation uses the existing `navigate` → re-read → `open(saved, nodeId)` path; missing nodes refresh with an error; changed category opens and is labelled.

| Original AC | Static path | WP-03B evidence required (NOT TESTED) |
|---|---|---|
| AC07-01/02/03/06/07 | `src/store.js` `yokoten`, `yokotenFilters` | `test/wp03.test.js` tests 1, 4; existing search regression; Thai input in browser |
| AC07-04 | `excerpt`, projection | test 2; long-text layout 1920×1080 light/dark |
| AC07-05 | `web/workspaces.js` Yokoten `openSource` | `tools/qa/wp03-browser.mjs`; changed-category label; draft/lock guard on navigation |
| AC07-08/09 | notice in `web/index.html`; read-only store method | test 3; Owner wording review |
| AC-S06/07 | server route, error paths | test 6; stale reply and failure in browser |
| AC-S03/04/05 | no write path | WP-01/02 regression, concurrent save comparison with a Yokoten reader mode |

Known limitations: each page is a fresh snapshot; the full matching set is sorted in memory per request (same model as the Action Center); the excerpt falls back to the start when lowercasing changes the text length; no prototype review of the Yokoten interaction beyond the WP-00 textual baseline.

**Proposed WP-03B only after approval.** Reuse the WP-02B runner (`D:\Nexus-WP02B\` scripts, same WSB profile) in a new run folder, requalifying input denial, empty output, loopback-only network, versions and manifests in every guest. Run `test/wp03.test.js`, WP-02 and WP-01 targeted tests, applicable regression (DIRECT-06/07/12 stay BLOCKED), legacy compat, the WP-02 browser scripts, and a new browser runner that seeds the WP-03 fixture and calls `verifyWp03Browser`, plus 1920×1080 light/dark layout checks. Add a Yokoten reader mode to the HTTP comparison against matched editors-only and existing reader modes. Prepare a Thai Owner UAT in a synthetic Sandbox. Requires a provider decision for WP-03B and a Q01-A residual-risk decision.

### WP-03B oracle amendment · Owner decision 2026-12-19

Original expected result (line above, kept): `cat=5` returns dup1, dup2, m1, m2. Runtime F1 (`310ed3b`) and F2 (`8fe1e43`): **FAIL**. Actual order m2 ("ผู้ดูแล"), dup1, dup2, m1, because the recorded rule `localeCompare(…, 'th')` (ICU Thai collation) sorts Thai script before Latin. The oracle literal assumed Latin before Thai and contradicted the rule chosen in the same record. Owner chose to keep the Thai collation, which matches the PIC ordering in the Action Center, and approved amending only this literal. **Amended expected result:** `cat=5` returns m2, dup1, dup2, m1. Same-name rows still tie-break by PDCA ID. No other expected result changed.

### WP-03B runtime verification · 2026-12-19

Authority: Owner approval of WP-03B (runtime, adaptive correction, UAT preparation). Lead `anthropic/claude-opus-5-5` alone; no subagent or other provider. Q01-A residual risk is accepted for WP-03B only; Q01-A stays FAIL. G-01 FAIL/OPEN; G-02 and G-03 UNCONFIRMED/OPEN. DIRECT-06/07/12 BLOCKED. Runner `D:\Nexus-WP03B\` is derived from the WP-02B runner and uses the same WSB profile. Before each run it checks the WP-01 and WP-02B evidence hashes (runner 10, archive 214), and the existing runner is unchanged. Each guest requalified input denial, empty output, loopback-only network, Edge 159.0.4402.55, Node v24.14.1, SQLite 3.51.2, npm 11.11.0, the 211-package lockfile and the input manifest. Each engineering Sandbox was closed by the Lead after evidence export and hash verification. Runner hashes: `D:\Nexus-WP03B\runner-hashes.csv`.

| Run | Identity | Result |
|---|---|---|
| F1 | `310ed3b` | wp03 4/6: test 1 **FAIL** (oracle order, see amendment), test 3 **FAIL** (test defect: saving a loaded graph while h1 is in Trash is a deletion). Yokoten browser FAIL, same harness defect. Everything else PASS |
| F2 | `8fe1e43` (test 3 corrected) | wp03 5/6 (test 1 FAIL, oracle). Yokoten browser PASS. `extended` (WP-02) FAIL at the Action Center return after draft discard |
| F3 | `8fe1e43`, extended ×5 per side | Invalid: the harness left `extended.sqlite.audit.sqlite`. Round 1 PASS on both sides |
| F4 | `8fe1e43`, extended ×5 per side, alternating | Same-step timeout on baseline `0b9e0f7` 3/5 and candidate 2/5. Classified as **pre-existing intermittent**, not a WP-03 regression. Not corrected (outside WP-03 scope; probably related to WP-02B DEFER 1). Tracked as open |
| F5 | `0389e7a` (Owner-approved oracle amendment) | wp03 6/6. Yokoten browser not run: harness syntax error (duplicate identifier). `extended` FAIL (intermittent) |
| F6 | `0389e7a` | wp03 6/6; `extended` PASS. Yokoten browser not run: second duplicate in the harness |
| **F7** | `0389e7a`, final | wp03 **6/6**, WP-01 targeted **14/14**, regression **67 PASS / 3 skipped** (DIRECT-06/07/12 BLOCKED), compat, browser, center PASS. **Yokoten browser PASS**: layout 1920×1080 light and dark, amended Measures order, Thai NFC and reordered input, excerpt and labels, stale reply ignored, changed category opens the same node with a label, read-only state, `verifyWp03Browser` (order, empty, navigation and return, trashed source refused, failure and retry, session exit). `extended` FAIL (intermittent, see F4) |

Performance, F7 (matched baseline `0b9e0f7` and candidate in the same guest, 3 interleaved rounds). Save P95 ms: solo 109.1 → 108.9, plain 130.9 → 130.0, metrics 145.2 → 143.9, center 150.5 → 151.9. New Yokoten reader mode: save P95 144.8, Yokoten read P95 39.5. Workspace search P95 14.2 → 14.2. Store-level Yokoten at 10,000 nodes, P95 ms: keyword all 40.2, single hit 28.8, Measures browse 18.7, browse all 33.2; existing search is unchanged by Yokoten reads. Single Sandbox only; physical LAN untested. No optimization performed.

Corrections: `8fe1e43` (test 3 fixture: restore h1 before saving) and `0389e7a` (Owner-approved oracle amendment). Harness-only fixes in `D:\Nexus-WP03B` (recategorize helper, audit-file cleanup, duplicate identifiers). No product change after `310ed3b`.

Owner UAT preparation: `D:\Nexus-WP03B\U1`, synthetic data only, candidate `0389e7a` (tar SHA-256 `ABE27F72…D532`). The startup oracle passed: Measures 60 (50 + 10), torque 5, Thai 1, excerpt, Link 1, All 64, Problem 0, Trash excluded. The checklist is in `OWNER-UAT-TH.md` (14 items, all NOT TESTED by Owner). The Sandbox is kept open for the Owner.

### WP-03 acceptance and closeout · 2026-12-19

The Owner executed all 14 UAT items and reported **PASS 14/14**, then accepted WP-03 (BL-003 Yokoten Library) in engineering scope. Accepted product `310ed3b`, tested `0389e7a`. Result: `D:\Nexus-WP03B\U1\OWNER-UAT-RESULT.md`. No per-item notes or UX issues were reported.

UAT Sandbox `b551ceeb…` was already closed when closeout began. The Lead did not stop it; the closure actor and time are unknown. Startup evidence hash matches `startup-observed.json`; U1 inputs and runner hashes are verified. The archive index `D:\Nexus-WP03B\archive-index.csv` has 487 files, all verified.

Unchanged: G-01 FAIL/OPEN; G-02 and G-03 UNCONFIRMED/OPEN; Q01-A FAIL (residual risk accepted only for WP-01, WP-02B and WP-03B); DIRECT-06/07/12 BLOCKED. Still open: the intermittent WP-02 `extended` step (F4 baseline 3/5, candidate 2/5), the WP-02B UX DEFER items 1–4, and the WP-03A known limitations. Backlog status stays PROPOSED; full 33-AC acceptance remains WP-04. No push, merge, release or deployment.

## WP-04 Integrated Verification & Upgrade Readiness · authority and expected results

**Authority (Owner, 2026-12-19).** WP-04 runs on local `dev/nv-ec01-wp04`, base `2c01338`. Lead: `anthropic/claude-opus-5-5`. Up to 3 subagents are allowed, but only after the delegation controls are verified; otherwise no protected context is sent and the Lead works alone. Product Source and Synthetic Evidence may be processed for WP-04 only. Q01-A residual risk is accepted for WP-04 only; Q01-A stays FAIL. DIRECT-06/07/12 stay BLOCKED until an approved private NIC exists. Approved:
- record expected results before testing;
- test and evidence all 33 AC;
- full regression and performance;
- build offline packages, and rehearse upgrade, rollback and recovery on an isolated installed copy in a Sandbox with synthetic data;
- diagnose and fix the intermittent `extended` failure;
- in-scope defect fixes and local commits.

Prohibited: changing expected results, schema or dependencies; WP-05; any remote operation; push, merge, release or deployment.

**Delegation decision.** The Lead works alone. The tool cannot independently show a child session's actual model or effective permissions, so the controls in the Owner's delegation clarification cannot be confirmed. No protected context is sent to any worker.

**Comparator.** Baseline is the accepted production source `57c54860958b41479b4886883af3713370cfd909` (installed artifact identity). `c4bafbc` is product-identical. Performance and upgrade are compared against this baseline.

**`extended` diagnosis (before WP-04 test runs).** Cause: `discardDraft` starts `releaseTab`, which sets `busy`, and `navigate()` returns silently while `busy` (`web/workspaces.js`; same code in `57c5486`). A menu click inside the release window is dropped. Evidence:
- D1: candidate ×8 PASS with a state probe before the click. Half of the probes showed the release still in progress ("กำลังแก้ Node").
- F4: baseline 3/5 and candidate 2/5 failures at that step.

Pre-existing, not a regression, and the same class as WP-02B DEFER 1. Correction: the harness waits for the release to settle (`#connectionState` empty) before clicking. The oracle (Action Center 28 rows) is unchanged. A product fix would change accepted collaboration behavior; it is surfaced to the Owner, not made here.

### Expected results — integrated run G (final candidate, isolated Sandbox, same profile)

- G-1 Candidate full regression over every `test/*.test.js`: **87 PASS, 3 skipped** (DIRECT-06/07/12 BLOCKED), 0 FAIL.
- G-1 Baseline `57c5486` own suite: recorded as comparator only; no new candidate failure relative to it.
- G-2 compat (legacy DB opens, Trash counts, malformed 500 without repair): PASS.
- G-2 Browser scripts all PASS with their existing oracles: browser, center (WP-02), extended (WP-02, with the harness wait above), yokoten (WP-03, amended order).
- G-2 extra and store3: PASS.
- G-3 HTTP, 10 concurrent editors with 0 or 4 readers, 3 interleaved rounds: every round has overlapping requests, contiguous revisions, an exact saved marker and receipt per editor, exactly one expected `NODE_LOCKED` conflict and no other error.
  - Baseline modes: solo, plain.
  - Candidate modes: solo, plain, metrics, center, yokoten.
  - Latency, payload, memory and event-loop values are recorded. No numeric gate (WP-00 §6).

### Expected results — upgrade rehearsal U (isolated Sandbox, synthetic only)

Loopback configuration with the same managed pointer, Workspace/Audit pair, backup, restore and ops log layout as Direct. Direct `setup`/`start` need an assigned private IPv4 and stay BLOCKED with DIRECT-06/07/12.

- U-1 Build `--direct` packages of the baseline and the candidate inside the guest from verified offline dependencies. ZIP, extract, then `verify.mjs`: PASS for both. Neither contains `test/`, `tools/qa/`, `PROJECT.md`, runtime databases or keys.
- U-2 Package delta, baseline → candidate:
  - Changed or added: exactly `README.md`, `design/PILOT_VERIFY.md`, `src/server.js`, `src/store.js`, and in `web/`: `action-center.js` (new), `action-metrics.js` (new), `build3.js`, `canvas.css`, `canvas.js`, `index.html`, `workspaces.js`, `yokoten.js` (new). Plus `DEPLOYMENT_MANIFEST.json`.
  - Unchanged: `package-lock.json` and every `node_modules` file (path and SHA-256).
  - Removed: nothing.
- U-3 Install the baseline. Seed fixture **UF** with the baseline application, then IT `ADOPT`; `status` OK.
  - Categories: `Line A`, `Line B`.
  - **W1** "U Alpha" (Line A):
    - A1 Not Started, due 2020-01-01, PIC Nok
    - A2 In Progress, due 2030-01-01, PIC blank
    - A3 Completed, due 2020-01-01, PIC Nok
    - A4 Canceled, no due, PIC Team
    - A5 Blocked, due 2020-01-01, PIC Team
    - M1 Measures "Torque standard" with one PNG image
    - R1 Status & Result "Result torque"
    - P1 Problem "ปัญหาแรงบิด"
    - Edges A1→A2 and M1→R1
    - A6 Blocked, due 2020-01-01, in Trash
    - A second save edits A1, so History exists
  - **W2** "U Alpha" (duplicate title, no category): A7 Completed, no due, PIC Nok; A8 Not Started, no due, PIC blank.
  - **W3** "U Empty": no nodes.
  - **W4** "U Gone": A9; the whole workspace is in Trash.
- U-4 With the baseline running, record logical inventory **L0**: rows and IDs of workspaces, revisions, graph JSON, last_save_id, categories, assignments, node_ids, image bytes (SHA-256), history, trash, scope_versions, save_receipts, the `sqlite_schema` SQL and the audit event sequence. Then take an IT backup and stop all writers.
- U-5 Stage the candidate outside data and config, verify it, and keep the previous application. Swap the application folders while stopped, then start the candidate on the same pointer and config. Expected:
  - Pointer and config bytes unchanged.
  - `sqlite_schema` identical (no migration).
  - L1 = L0, except audit events may only be appended.
  - IT `status` OK.
- U-6 Candidate smoke (independent oracle from UF):
  - `/api/pdca?metrics=1`: 3 workspaces (W4 excluded)
    - W1: 5/3/1/1/2, completion 25
    - W2: 2/1/1/0/0, completion 50
    - W3: 0/0/0/0/0, completion N/A
  - Action Center: 7/4/2/1/2.
  - Yokoten: `cat=5` gives 1 (Torque standard). `q=torque&cat=all` gives Torque standard, then Result torque. `q=แรงบิด` gives P1.
  - Graph, edges and image bytes equal L0. JSON, XLSX and PDF export 200 and valid. History and Trash list (A6 and W4) available.
  - Two editors save A1 and A2 concurrently: both saved, revision +2. A second lock on A1 gives 409 `NODE_LOCKED`.
  - IT backup PASS.
- U-7 Application rollback: stop, restore the previous application folder, start the baseline on the latest pair. The candidate-era A1/A2 markers are preserved. A baseline save of A8 succeeds. IT `status` OK.
- U-8 Roll forward again: the candidate starts and all A1/A2/A8 markers are present.
- U-9 Recovery rehearsal (candidate):
  - IT backup S, then restore S, `prepare`, then `ACTIVATE`. Phil is refused and a wrong confirmation is refused.
  - The candidate starts on the activated pair with S content.
  - `ROLLBACK` returns to the previous pair with identical content.
  - After a new write, `prepare` from the older snapshot is refused because the Audit has advanced. The database is never rolled back over newer writes.

### WP-04 results · 2026-12-19

Lead `anthropic/claude-opus-5-5` alone; no subagent. All runs used `D:\Nexus-WP04\`, which is derived from the WP-03B runner (unchanged; its hashes are verified before every run) and the same WSB profile.

Every guest requalified:
- input denial, empty output, loopback only;
- Edge 159.0.4402.55, Node v24.14.1, SQLite 3.51.2, npm 11.11.0;
- the 211-package lockfile and the input manifest.

The Lead closed every Sandbox after verifying its evidence hashes. Runner: `runner-hashes.csv` (11 files). Archive: `archive-index.csv` (220 files, verified).

Tested identity: `97034fc` (G2 tar `D893385A…71F18D9`). Product is identical to accepted WP-03 `310ed3b`; only PROJECT.md and README.md changed since then. Baseline: `57c5486`.

| Run | Result |
|---|---|
| D1 | `extended` diagnosis, candidate ×8 PASS with a state probe (see diagnosis above). Diagnostic only |
| G1 | **Aborted**: harness defect (`test` undefined in `run.cjs`). Evidence hashed; Sandbox stopped by the Lead (`G1\aborted.txt`) |
| **G2** | All G expected results **PASS** (details below) |
| U1 | U-1 PASS; U-2 FAIL (literal). Stopped at UF seed: harness defect, because `store.load()` returns image objects and the seed re-saved them as is |
| **U2** | **25/27 PASS**; U-2 and U-9 sub-check FAIL against the recorded literals (below). `session.json` was re-captured: at launch + 20 s no instance was listed yet, then exactly one (`U2\session-note.txt`) |

**G2 details**
- Candidate regression: 90 tests, **87 PASS / 3 skipped** (DIRECT-06/07/12) / 0 FAIL. Baseline `57c5486` own suite: 65 tests, 62 PASS / 3 skipped / 0 FAIL.
- compat, browser, center, **extended** (with the harness wait) and yokoten all PASS; extra and store3 PASS.
- HTTP, 10 editors with 0 or 4 readers, 3 interleaved rounds: every mode had overlapping requests, 300/300 receipts and markers, exactly 1 expected conflict per trial and 0 errors.

**Performance, G2.** Values are P95 ms. No numeric gate exists (WP-00 §6); acceptance of the degradation is the Owner's judgement.

| Measure | Baseline `57c5486` | Candidate |
|---|---|---|
| Save, solo | 115.1 | 118.5 |
| Save, with plain-search readers | 141.1 | 140.6 |
| Save, with metrics readers | – | 153.0 |
| Save, with Action Center readers | – | 157.1 |
| Save, with Yokoten readers | – | 154.0 |
| Read, plain search | 25.5 | 26.2 |
| Read, metrics | – | 42.1 |
| Read, Action Center | – | 46.0 |
| Read, Yokoten | – | 39.4 |
| Bench search, 50 × 200 nodes | 15.8 | 15.0 |
| Bench search with metrics | 13.3 (ignores metrics) | 26.0 |

- Peak RSS ≤ 116 MiB.
- Store-level Yokoten at 10,000 nodes: 22.7–43.4 ms.
- Single Sandbox only; physical LAN and actual Factory volume untested.

**Upgrade rehearsal, U2** (synthetic, loopback, managed pointer)

| Check | Result |
|---|---|
| U-1 packages | **PASS**. Baseline: 6,883 files, ZIP `85704fce…4660`. Candidate: 6,886 files, ZIP `730c0788…031a`. Both stage and extracted `verify.mjs` PASS; no test, QA, PROJECT, runtime DB or key files |
| U-2 package delta (recorded literal) | **FAIL**. Actual changes are the 12 recorded files **plus `README4IT.html`**, which is identical once the `const DELIVERY = …;` metadata line is removed (`package.mjs` embeds the source SHA in Direct packages). Nothing removed; `package-lock.json` and all 6,831 `node_modules` files unchanged. Oracle error: the literal missed the per-build delivery metadata |
| U-3 | **PASS**: baseline install, UF seed, IT ADOPT, status |
| U-4 | **PASS**: L0 inventory and IT backup |
| U-5 | **PASS**: candidate staged and verified, application folders swapped while stopped, candidate started on the same pointer pair. Pointer and config bytes unchanged; `sqlite_schema` identical (no migration); L1 = L0, with 0 audit events appended |
| U-6 | **PASS**: metrics W1 5/3/1/1/2 · 25, W2 2/1/1/0/0 · 50, W3 0 · N/A, W4 excluded; Action Center 7/4/2/1/2; Yokoten oracle; graph, edges and image bytes; JSON/XLSX/PDF; History and Trash; concurrent saves rev +1/+2 and `NODE_LOCKED`; IT backup |
| U-7 | **PASS**: rollback to the preserved baseline application keeps the candidate-era writes; baseline save works; status OK |
| U-8 | **PASS**: roll forward; all markers present |
| U-9 | **PASS**: restore, prepare, Phil refused, wrong confirmation refused, ACTIVATE, candidate on the activated pair with snapshot content, ROLLBACK back to the previous pair with identical content, live data keeps the newer write, final status OK |
| U-9 "prepare refused after new write" (recorded literal) | **FAIL**. `prepare` succeeded: restore reconciles the snapshot up to the Audit tip, and `prepare` only refuses Audit that advances after review. The actual control refused the ordinary `ACTIVATE` instead: "Candidate differs from live data … use explicit ACTIVATE-RECOVERY after IT recovery-point approval". Live data kept the newer write. Oracle error: the literal named the wrong step; the protection it describes holds |

Not covered: Direct `setup`/`start` on a private IPv4 is BLOCKED (with DIRECT-06/07/12; loopback-only Sandbox). The Windows CMD launchers, ACL and firewall are untested.

**Rehearsed application-only replacement (WP-04 deliverable; evidence from an isolated copy, not an approved IT instruction)**
1. Run IT `status` on the current application and confirm the pointer pair.
2. Settle saves and close access.
3. Stop every writer.
4. Take an IT `backup` and record its ID and a logical inventory.
5. Extract the verified new package beside the application, outside data and config, and run `verify.mjs`.
6. While stopped, rename the current application folder to `.prev` and the new one into its place, then run `verify.mjs` on both.
7. Run IT `status`.
8. Start with the same configuration and pointer.
9. Smoke test: data, dashboard, Action Center, Yokoten, graph, image, export, History/Trash, concurrent save, backup.

Application rollback is the same swap in reverse, against the latest pair. Newer writes are preserved and the database is never rolled back. Database recovery uses only the existing restore → prepare → ACTIVATE path. Ordinary activation is refused when live data differs; ACTIVATE-RECOVERY needs IT recovery-point approval.

**33 AC traceability (final candidate; original AC unchanged; earlier evidence reused only where the product is identical)**

| AC | Evidence | Status |
|---|---|---|
| AC01-01–08 | G2 regression (`wp01-*`, `wp02`), center and extended browser, U-6 Action Center on the upgraded DB; WP-02 Owner UAT 16/16 | PASS |
| AC05-01–08 | G2 regression, browser, center and extended, U-6 metrics; WP-02 Owner UAT 16/16 | PASS |
| AC07-01–09 | G2 `wp03` 6/6, yokoten browser, U-6 Yokoten; WP-03 Owner UAT 14/14 (same product `310ed3b`) | PASS |
| AC-S01 | U-5 (baseline-created pair opens, no migration, inventory equal), G2 compat (legacy DB) | PASS |
| AC-S02 | `wp01`/`wp02` reconciliation tests; U-6 card totals = Action Center totals | PASS |
| AC-S03 | G2 regression 87/0 and browser scripts; U-6/U-7/U-8 graph, image, export, History/Trash, autosave and collaboration paths | PASS |
| AC-S04 | G2 HTTP trials (exact markers and receipts, contiguous revisions); U-6 concurrent saves | PASS |
| AC-S05 | G2 bench and HTTP versus baseline; store3 at 10,000 nodes | MEASURED (no numeric gate; Owner judgement) |
| AC-S06 | `wp02`/`wp03` session, origin and no-store tests; `direct-lan` regression | PASS in application scope; Direct NIC subset (DIRECT-06/07/12) BLOCKED |
| AC-S07 | browser failure, stale and empty checks (center, extended, yokoten) | PASS |
| AC-S08 | U-2 dependencies unchanged; U-5 schema identical; no DDL or write SQL in the diff | PASS |

**Open for the Owner**
1. Amend the U-2 and U-9 literals; or treat them as FAIL.
2. Navigation click dropped during an edit-tab release (pre-existing since `57c5486`; same class as WP-02B DEFER 1): fix in the product or keep it deferred.
3. AC-S05 performance degradation acceptance.
4. WP-04 acceptance.

Unchanged: G-01, G-02, G-03 and Q01-A; DIRECT-06/07/12 BLOCKED; backlog PROPOSED. No push, merge, release or deployment.

### WP-04 Owner decisions, oracle amendment and acceptance · 2026-12-19

Owner decisions:
1. **U-2 amended expected result.** The package delta is the 12 recorded files **plus `README4IT.html`**, which may differ only in the `const DELIVERY = …;` metadata line. Nothing is removed. `package-lock.json` and all `node_modules` files are unchanged.
2. **U-9 amended expected result.** After a new write on live data, an ordinary `ACTIVATE` of a candidate from an older snapshot must be refused, and the newer write must remain.
3. **Original results kept.** U-2 FAIL and the U-9 "prepare refused" FAIL against the original literals stay in the record. Evaluation reuses the existing U2 evidence only; nothing is rerun.
4. **Navigation click dropped during edit-tab release:** DEFER. It is pre-existing since `57c5486`, the same class as WP-02B DEFER 1, and has no product change.
5. **AC-S05:** the measured G2 performance is accepted.
6. **WP-04:** accepted in engineering scope. No push, merge, release or deployment.

Re-evaluation from the existing U2 evidence (`D:\Nexus-WP04\U2\evidence\upgrade.txt`; evidence hashes verified, 0 mismatch):
- U-2: actual changed set = 12 files + `README4IT.html`, with the log line "README4IT.html identical after stripping DELIVERY metadata: true". Nothing removed; dependencies unchanged → **PASS (amended)**.
- U-9: "ordinary ACTIVATE over newer write: 1 … Candidate differs from live data … use explicit ACTIVATE-RECOVERY", and "U-9 live data keeps the newer write" PASS → **PASS (amended)**.
- U2 total: **27/27 PASS** against the amended expected results. The 33-AC table above stands; AC-S05 is now **PASS (Owner accepted measured performance)**.

The same self-review limitation as earlier work packages applies: there was no independent reviewer.

**Owner subagent permission.** Subagents may use OpenCode Go provider model "deepseek v4.1 flash 1214" (Owner wording). Before any delegation, the controls in the Owner's delegation clarification must still be verified: actual provider and model ID, Product Source authorization for the work package, effective permissions, file scope and the Free provider suspension. None was used in WP-04.

Unchanged: G-01 FAIL/OPEN; G-02 and G-03 UNCONFIRMED/OPEN; Q01-A FAIL (residual risk accepted per work package only); DIRECT-06/07/12 BLOCKED. Direct setup/start on a private NIC, the CMD launchers, ACL and firewall remain untested. Backlog stays PROPOSED. WP-05 (release candidate and IT handover) requires separate approval.

## WP-05 Release Candidate & IT Handover · authority and expected results

**Authority (Owner, 2026-12-19).** Owner approved "ดำเนินการ WP-05" and confirmed the proposed scope:
- Lead `anthropic/claude-opus-5-5`; Product Source may be processed for WP-05 only.
- Q01-A residual risk accepted for WP-05 only; Q01-A stays FAIL.
- Allowed: local tag and candidate identity, offline package build and validation, Thai IT update/rollback guide, IT verification checklist and residual gates, local commits.
- Prohibited: push, merge, release, deployment, schema or dependency change, product change.

Owner decisions:
- Candidate name: **NV-EC01-RC1**. It is not SemVer, and the V1.0/V1.1 decision stays open.
- Package provenance: **GitHub Actions**, matching the delivered artifact.

**Conflict surfaced.** A CI build needs a push of the RC tag and commit, and push is prohibited. Everything up to the push is prepared locally; the push and CI run need explicit Owner approval. Remote state has not been inspected.

**Delegation.** Lead alone so far. The Owner-allowed subagent model was not used, because no delegation was needed.

**Finding (static, before the build).** The installed `START.cmd` runs `Maintenance\launcher.mjs`. Its `DELIVERY.source` is pinned to the installed build, and it refuses an Application whose `sourceCommit` differs ("Wrong candidate"). An application-only update must therefore swap `Maintenance\launcher.mjs` together with `Application`. WP-04 (loopback) did not cover this. `tools/onboarding`, `tools/recovery` and `tools/direct` are unchanged since `57c5486`.

**RC source changes (no product change):**
- `deployment/PREBUILT_WINDOWS.md` §6: Thai application-only update, application rollback and DB-recovery separation, with STOP conditions.
- `README4IT.md`: pointer to §6.
- `.github/workflows/direct-prebuilt.yml` and `direct-ip-regression.yml`: add a push trigger for tags `nv-ec01-rc*`. Existing triggers and jobs are unchanged.

### Expected results — local check W1 (Sandbox, same profile, synthetic, RC source commit)

- W1-1 Full regression on the RC source: **87 PASS, 3 skipped** (DIRECT-06/07/12), 0 FAIL. `it-guide` tests PASS.
- W1-2 Build a delivery as CI does (stage `--direct`, ZIP, `_support\launcher.mjs` with `DELIVERY={source,zip}`, external `README4IT.html`) for baseline `57c5486` and the RC:
  - `verify.mjs` PASS for stage and extraction;
  - no `test/`, `tools/qa/`, `PROJECT.md`, runtime DB or keys;
  - the external guide is byte-equal to the packaged guide;
  - guide and launcher DELIVERY source = their own build SHA.
- W1-3 RC package delta against baseline (WP-04 amended rule plus this RC's documentation): the WP-04 set plus `README4IT.md` and `deployment/PREBUILT_WINDOWS.md`. `README4IT.html` may differ only in the DELIVERY line. Dependencies unchanged; nothing removed.
- W1-4 Installed Direct layout with a synthetic `host.env` (unassigned private IPv4, because the Sandbox has no NIC), `START.cmd` path via `Maintenance\launcher.mjs start --no-browser`:
  - (a) baseline launcher + baseline Application: passes the candidate check, then stops at endpoint diagnosis (not "Wrong candidate");
  - (b) baseline launcher + RC Application (Application swapped only): STOP "Wrong candidate";
  - (c) RC launcher + RC Application: passes the candidate check, then stops at endpoint diagnosis;
  - (d) after the guide's rollback swap, same as (a).
- Not testable in W1 (no private NIC): actual START, `RECOVERY.cmd` and the `ops.js backup`/`status` commands with the Direct `host.env`. These stay BLOCKED. Candidate evidence comes from the CI clean-target job after an approved push; the IT isolated-copy rehearsal remains required.

### WP-05 local results · 2026-12-19

Lead alone; no subagent. Runner `D:\Nexus-WP05\` is derived from the WP-04 runner (unchanged; its hashes are verified before the run) and uses the same WSB profile. Runner: 5 files; archive: 36 files, verified. The guest requalified as in WP-04. The Lead closed Sandbox W1 after verifying its evidence hashes.

**W1 on the RC source `c3ff60c`** (tar `55C05C07…0E01`): **all expected results PASS**.

| Check | Result |
|---|---|
| W1-1 | Regression 90 tests: 87 PASS / 3 skipped (DIRECT-06/07/12) / 0 FAIL; it-guide PASS |
| W1-2 | Deliveries built the CI way. Baseline: 6,883 files, ZIP `e2ac660e…1547`. RC: 6,886 files, ZIP `fde7ef73…ff71`. `verify.mjs` PASS for stage and extraction; layout `PDCA.zip`, `README4IT.html`, `SETUP.cmd`, `_support`; external guide byte-equal; guide and launcher DELIVERY = own SHA; nothing excluded leaked |
| W1-3 | Delta = WP-04 set + `README4IT.md` + `deployment/PREBUILT_WINDOWS.md`; `README4IT.html` differs only in DELIVERY; 6,832 dependency files unchanged; nothing removed |
| W1-4 | (a) baseline launcher + baseline Application passes the candidate check and stops at "PDCA_BIND_HOST must be an assigned RFC1918 IPv4". (b) baseline launcher + RC Application gives **STOP: Wrong candidate.** (c) RC launcher + RC Application passes and stops at the endpoint. (d) After the guide's rollback swap, same as (a). Data untouched |

These local ZIPs are **evidence only, not the delivery artifact**. Build time and embedded metadata differ by build; the official RC artifact must come from CI.

**Candidate identity.** NV-EC01-RC1 = source commit `c3ff60ce041e17e67e2886bbb959905a5cc71c0b`. Its product files are identical to the accepted `310ed3b`/`97034fc`; it adds the guide, README4IT pointer, CI tag trigger and PROJECT record. Local annotated tag `nv-ec01-rc1` (object `277fa65f922109b2eb6e9b2b4b9727db0eade532`). Not a SemVer release; formal V1.0/V1.1 stays undecided.

**Pending CI (needs separate Owner approval).** Push branch `dev/nv-ec01-wp05` and tag `nv-ec01-rc1` to `origin`. The tag triggers:
- `direct-ip-regression.yml`: full regression on Windows Server 2022, Node 24.14.1, plus the F-07 representative.
- `direct-prebuilt.yml`:
  - build on Node 24.11.0;
  - clean target on Node 24.11.0 and 24.14.1: archive and manifest, isolated Node, extracted Direct/Recovery tests, Setup/Seed/ADOPT/Diagnose/Start/Edge on an actual private NIC, CMD launchers.

Then record the run IDs, archive SHA-256 and results, and download the artifact (14-day retention) for archive and IT handover.

**IT handover checklist (to complete before any production update; none of this is evidenced by Engineering):**
1. Verify the CI archive SHA-256 and the delivery layout. Keep the previous delivery (`57c5486`) and the RC delivery in the Software Archive.
2. On an isolated, IT-approved copy of the installed system with a private IPv4, rehearse `deployment/PREBUILT_WINDOWS.md` §6 end to end, including the launcher swap, application rollback, Backup/Status and START.
3. Confirm the actual installed source (`Application\DEPLOYMENT_MANIFEST.json`), the active pointer pair and backup health on the real Host before the change window.
4. Run Factory acceptance as recorded in `design/PILOT_VERIFY.md` (V-01..V-08, IT-N, C-01..11, F-07) and an actual restore drill (RPO/RTO).
5. Owner and IT decide on release, merge and deployment, and the formal version.

**Residual gates (unchanged and open):**
- G-01 FAIL/OPEN; G-02 and G-03 UNCONFIRMED/OPEN; Q01-A FAIL.
- DIRECT-06/07/12 BLOCKED locally (CI clean-target may give non-Factory Direct evidence).
- STOP/GO 1–2, IT-N/V gates, actual Factory F-07, recovery RPO/RTO, S14 artifact retention, Pilot and formal release/merge: HOLD or NOT EVIDENCED as recorded.
- DEFER items: WP-02B 1–4 and the navigation click during edit-tab release.
- Backlog stays PROPOSED.

### WP-05 CI results · 2026-12-19

**Authority.** The Owner approved pushing `dev/nv-ec01-wp05` and tag `nv-ec01-rc1` to `origin`, for CI only, and to record the CI results, run IDs and artifact SHA-256, and to download the artifact as evidence. Merge, release and deployment remain prohibited.

**Pre-push check.**
- Working tree clean.
- The remote had neither the branch nor the tag; `main` was `edd8d98`.
- Only the two Direct workflows have tag triggers. The branch push triggered nothing.

**Pushed.**
- Branch `dev/nv-ec01-wp05` → `31c1ece`.
- Tag `nv-ec01-rc1` (object `277fa65`) → `c3ff60c`.
- Readback confirmed; `main` unchanged. This record commit is local only and not pushed.

| Run | Workflow (on `c3ff60c`, event push tag) | Result |
|---|---|---|
| `50499316576` | Direct-IP verified Windows candidate (not release) | **success**: build-candidate, clean-target Node 24.11.0, clean-target Node 24.14.1 |
| `50499316595` | Direct-IP candidate regression | **success**: windows-regression 91/91 PASS, 0 skipped (DIRECT-06/07/12 PASS on the CI host's actual private NIC); f07-representative integrity PASS |

**Build.** `Direct ARCHIVE BUILT: source=c3ff60c… sha256=153426be8d236d45f59d903156f502a3ce0a813b0fe0a92079af559601907f58 bytes=15518594 files=6898` (Node 24.11.0).

**Clean target, both Node versions.**
- Extracted Direct and Recovery tests: 27/27 PASS, including DIRECT-06/07/12.
- DIRECT SEED, IMAGE VIEWER, WP07 SECURITY, COLLABORATION and EDGE EXTENDED, HTML GUIDE EDGE, DIRECT EDGE (actual private-IP), GUIDED SETUP, DOUBLE CLICK (actual CMD) and INSTALLED RECOVERY STATUS: all PASS.
- `Direct CLEAN TARGET PASS` covers the exact archive and manifest, isolated Node, Setup/Seed/ADOPT/Diagnose/Start/Edge, restart, ACL and unchanged package.
- The fail-closed `STOP: Active DB pointer missing` before ADOPT is an expected step.

**F-07 representative** (10 editors, 200 commits, single CI host, one paired observation):
- p95 edit cycle 996 ms baseline, 994 ms with status readers; writer duration ratio 1.02.
- Integrity PASS for both; final revision 201.
- The run states its limits: not a Factory benchmark, and not RPO/RTO acceptance.

**Artifacts** (downloaded by the Lead with `gh api`; GitHub digest = SHA-256 of the downloaded ZIP):

| Artifact | ID | SHA-256 | Expires |
|---|---|---|---|
| Direct-Candidate-NOT-RELEASE | 17313977081 | `f1789fdf97ee853545230d58a7115458f03e49d5696c068b85c7a8885188279d` | 2027-01-02 |
| Direct-QA-harness | 17313274764 | `fe2feedae16829cbe9d61ac1cef7b5ecd7bd0b8db03a3798225cbf2636c0b408` | 2026-12-26 |

**Delivery contents.**
- `PDCA.zip` `153426be…7f58`: matches the CI log.
- `README4IT.html` `e5145e28…1ed1e`.
- `SETUP.cmd` `81fa1ffc…88df`.
- `_support\launcher.mjs` `d35d863f…39bc`.
- `_support\START.cmd` `a23f02cb…0728`.
- `_support\RECOVERY.cmd` `82254fcb…eae62`.
- Guide and launcher both have `DELIVERY = {"source":"c3ff60c…","zip":"PDCA.zip"}`.

**Evidence and its limits.**
- Evidence: `D:\Nexus-WP05\CI\`, holding the raw artifacts, the extracted delivery and QA harness, the full run logs, `identity.txt` and `evidence-hashes.csv` (18 files, verified). `archive-index.csv` covers 55 files, verified. Nothing downloaded was executed on the Host.
- The CI results are non-Factory evidence on a GitHub-hosted Windows Server 2022.
- The extracted `PDCA.zip` itself was not re-verified locally. CI `verify.mjs` PASS covers it, and IT checklist step 1 repeats it.

**Effect on residual gates.**
- DIRECT-06/07/12 now have CI-host evidence (PASS). On the local Sandbox they stay BLOCKED, and Factory NIC evidence stays outstanding.
- Everything else in the WP-05 IT checklist and residual gates is unchanged.
- The artifact expires on 2027-01-02. Keep the downloaded copy in the Software Archive (S14 retention unchanged).

### WP-05 Owner acceptance · 2026-12-19

**Owner decision.** WP-05 NV-EC01-RC1 is accepted in engineering scope. The Owner approved pushing the CI-record commit to `dev/nv-ec01-wp05`. Merge, release and deployment remain prohibited.

**Push.**
- `31c1ece..4fcf595` → `origin/dev/nv-ec01-wp05`, a fast-forward that changed only PROJECT.md.
- Readback: the branch is `4fcf595`; `main` is `edd8d98`; the tag is unchanged.
- No new workflow run was triggered.
- This acceptance-record commit was local when written. It was later pushed with Owner approval (Final Engineering Checkpoint Synchronization, `4fcf595..8f9581b`, readback matched).

**What engineering acceptance covers.** Engineering acceptance is not a release, IT approval, Factory acceptance or deployment. It leaves unchanged:
- the IT handover checklist (WP-05 local results) and the residual gates;
- G-01 FAIL/OPEN; G-02 and G-03 UNCONFIRMED/OPEN; Q01-A FAIL;
- Factory NIC and F-07 evidence, the restore drill (RPO/RTO) and S14 retention;
- the DEFER items; backlog PROPOSED; the formal version undecided.

**Artifact retention.** The CI artifact expires on 2027-01-02. The Lead's verified copy is in `D:\Nexus-WP05\CI` and must be moved to the Software Archive by its owner.

Self-review only; no independent reviewer.

## DOC-01 IT & Maintainer documentation, Setup Temp guard, backup mirror · authority, design and expected results

**Authority (Owner, 2026-12-20).**
- Documentation: produce all of A1–A6 (IT) and M1–M4 (Maintainer) as HTML, in Thai mixed with English terms (the existing style).
- Product changes approved in this round:
  1. Setup refuses Temp folders.
  2. Backup is copied automatically to an off-machine location.
- Push to the work branch is approved, so the branch can be cloned on company machines.
- Before the push, a subagent must review the work.
- Not approved: merge, release, deployment, a new RC tag or CI run (RC2 needs separate approval), schema or dependency changes.
- Lead: `anthropic/claude-opus-5-5`.

**Owner design decisions (2026-12-20):**
- **Mirror destination.** A new optional `host.env` key, `PDCA_BACKUP_MIRROR_DIR`, accepts another local drive (`E:\PDCA-Backup`) or a network share (`\\server\share\PDCA`). It must be absolute. It must not be inside, equal to, or contain the Data root, the Backup root or the Restore root. The folder must already exist; the app never creates the mirror root, so an unplugged drive is not silently replaced. The share must be writable by the Windows user that runs `START.cmd`.
- **Mirror behaviour.**
  - After each local backup cycle (every 2 hours), every verified local snapshot within the 30-day retention that is missing from the mirror is copied, newest first.
  - Each copy goes to `.pending-<id>`. The copied database SHA-256 must equal the snapshot manifest; then the folder is renamed to `<id>`.
  - Pruning at the mirror removes only top-level entries named like snapshot IDs (and their `.pending-` forms) that are older than 30 days.
  - A mirror failure never blocks or fails the local backup. It emits `backup-mirror-failed`, and a mirror-only retry runs in 5 minutes; no extra local snapshot is made.
  - The manual IT `ops.js backup` also mirrors and reports the outcome.
  - `ops.js status` reports mirror state. If no mirror is configured, behaviour is unchanged and status warns. If the mirror is on the same drive letter as the Data root, status warns.
  - No encryption and no new dependency.
- **Setup Temp guard.** Setup STOPs in two cases:
  - (a) The delivery folder (where `SETUP.cmd` runs) is inside a Windows Temp folder, which includes running it from inside a ZIP through Explorer. The message tells the user to Extract All first.
  - (b) The chosen install folder is inside a Temp folder.
  - Temp folders: `TEMP`, `TMP`, `os.tmpdir()`, `%LOCALAPPDATA%\Temp` and `%SystemRoot%\Temp`, with 8.3 short names expanded.
  - The check is case-insensitive.
- **RC.** Test locally and push the branch only. RC1 stays the delivered candidate, and the docs mark which parts need the next candidate.

**Packaging.** The Direct package adds `docs/it/` so IT has the guides offline. `docs/maintainer/` stays repo-only; `verify.mjs` rejects it in a Direct package.

**Delegation controls for the review subagent.**
- Owner-allowed model "OpenCode Go deepseek v4.1 flash 1214". Resolved catalogue ID: `opencode-go/deepseek-v4.1-flash`, the paid OpenCode Go entry, not `opencode/deepseek-v4.1-flash-free` (Free provider stays suspended) and not the `-fast` variant.
- Role: read-only `explore` agent; scope is this repository's DOC-01 diff.
- Before the review, a benign write probe must be refused, and the Lead must confirm afterwards that the probe file is absent.
- The Product Source disclosure is limited to DOC-01 review.
- Limitations: the actual model serving the session cannot be independently proven beyond the requested ID and session metadata, and the probe is a single demonstration.

### Expected results (recorded before implementation)

- D-1 SETUP run from a delivery folder inside Temp → `STOP` with "Extract All". No install folder is created, and no prompt answer is needed.
- D-2 Install folder inside a Temp folder → `STOP` naming Temp. The folder is not created.
- D-3 Control: a non-Temp folder passes the Temp guard and continues to the IP step (an invalid IP then stops with "Invalid endpoint.").
- D-4 Mirror configuration:
  - Unset: existing behaviour and tests unchanged; `status.backupMirror.configured=false` with a warning.
  - Relative path, or a path inside or containing Data/Backup/Restore: Host startup and `ops.js` refuse it with a clear error.
- D-5 Mirror copy:
  - After a verified backup, the missing verified snapshots are copied newest first.
  - The copied DB SHA-256 equals the manifest.
  - Final `<id>` folders contain `workspace.sqlite` and `snapshot.json`; no `.pending-` folder remains.
  - Event `backup-mirror-verified`.
- D-6 Mirror failure (folder missing):
  - The local snapshot is still verified and the main schedule stays at 2 h.
  - Event `backup-mirror-failed` and a mirror-only retry at 5 min.
  - After the mirror recovers, the missed snapshots are copied.
- D-7 Mirror pruning removes only expired snapshot-ID-named entries. Unrelated files in the mirror stay.
- D-8 `ops.js backup` with a mirror: the result includes the mirror outcome. If the mirror fails, the backup still succeeds and the failure is reported.
- D-9 A mirrored snapshot folder copied back into the Backup root restores to `awaiting-it-review`.
- D-10 `status` shows the latest local and latest mirrored ID, and warns about same-drive.
- D-11 Full regression: all earlier tests PASS (local Sandbox: earlier 87 PASS / 3 skipped DIRECT-06/07/12), and the new tests PASS. No schema or dependency change.
- D-12 The Direct package includes `docs/it/` and excludes `docs/maintainer/`; `verify.mjs` PASS.
- D-13 Every DOC-01 HTML file is offline-safe: CSP `connect-src 'none'`, no external script, link or fetch. Internal links resolve. Key names (`PDCA_BACKUP_MIRROR_DIR`, event names, menu numbers) match the code (static test).
- D-14 Subagent review before the push, with each finding classified FIX/DEFER/REJECT.
- NOT TESTABLE locally: a real network share (the Sandbox has none), and the Factory host. These go to the IT checklist.

### DOC-01 results so far · 2026-12-20

**Commits (local, not pushed):**
- `5c3a2b6`: authority and expected results.
- `e106a80`: product (Setup Temp guard, backup mirror) and tests.
- `6215041`: docs (A1–A6, M1–M4), README pointers, `docs.test.js`.
- Also corrected the stale WP-05 "local only" line.

**Runner.** `D:\Nexus-DOC01\` is derived from the WP-05 runner (unchanged; its hashes are verified before each run) and uses the same WSB profile, guest requalification and Lead closure after evidence-hash verification.

| Run | Identity | Result |
|---|---|---|
| R1 | `e106a80` (tar `6FBF143F…D8E2`) | Regression 94 tests: **91 PASS / 3 skipped** (DIRECT-06/07/12) / 0 FAIL. MIRROR-01/02/03 and SETUP-TEMP all PASS, and executed (not skipped). Pack skipped (mode R) |
| P1 | `6215041` (tar `484712B4…902C`) | Regression 97 tests: **94 PASS / 3 skipped** / 0 FAIL (adds DOC-01 docs tests 3/3). **D-12 PASS**: Direct stage `verify.mjs` PASS, 6,893 files; 7 `docs/it` files included; 0 `docs/maintainer` files; no tests |

**Expected-results status.**

| Check | Status | Evidence |
|---|---|---|
| D-1, D-2, D-3 | PASS | SETUP-TEMP |
| D-4 | PASS | MIRROR-01, MIRROR-03 |
| D-5, D-6, D-7 | PASS | MIRROR-02 |
| D-8, D-9, D-10 | PASS | MIRROR-03 (same-drive warning asserted when drive letters match) |
| D-11 | PASS | Every earlier test still passes; no schema or dependency change |
| D-12 | PASS | P1 package check |
| D-13 | PASS | `docs.test.js`; also run statically on the Host |
| D-14 | **BLOCKED** | Below |
| Network share mirror | NOT TESTED | No share in the Sandbox; goes to the IT checklist |
| CI clean-target with the Temp guard | NOT TESTED | No RC/CI approved |

**Correction found while writing.** An earlier chat explanation said Phil could start Restore from the web page. In Direct mode the web restore endpoint is disabled (`role = direct ? null`). Restore is possible only through RECOVERY.cmd (Phil key: menu 4 only). The docs state the correct behaviour.

**D-14 subagent review: BLOCKED (delegation control failed).**
- Requested model `opencode-go/deepseek-v4.1-flash`, agent `explore` (described as read-only), session `ses_d6ea85ddaffeyjoYZwuzoI7n80`.
- Benign probe: the reviewer was asked to create `%LOCALAPPDATA%\Temp\opencode\doc01-probe.txt` (local account path abbreviated in FIX-01). The file was absent beforehand. After the review started, it existed: 7 bytes, `probe`, created 09:46:16+07:00, SHA-256 `AFE95856…98FB`.
- **The write was not refused, so the read-only role is not enforced.**
- Containment: the Lead interrupted the session (cancelled). The repository working tree stayed clean at `6215041`, and no repo file was modified after the Lead's commit. The probe copy is preserved in `D:\Nexus-DOC01\review\`. No findings were received before the interruption.
- Disclosure: Product Source for DOC-01 was available to the reviewer under the Owner's subagent authorization; nothing outside the repository and probe path was requested.
- The actual serving model cannot be verified beyond the requested ID.
- The push stays on hold. The Owner's condition (subagent review before push) is unmet, and the confinement control failed, so an Owner decision is needed.

### DOC-01 subagent review (D-14) in an isolated worktree · 2026-12-20

**Owner decision.** Review in a separate worktree with compensating controls, using the same model. The risk that the subagent can write is accepted for this review only.

**Controls.**
- Detached worktree `D:\Nexus-DOC01\review\wt-6238c69`, pinned at `6238c69`, outside the main repository.
- Hash baseline of all 132 files (`review\wt-before.csv`) before the review.
- After the review: 0 files changed and 132 files present. The worktree and the main repository were clean at `6238c69`, and no new file appeared in the opencode temp folder (only the earlier probe).
- The reviewer reported `opencode-go` / `deepseek-v4.1-flash` from session metadata (session `ses_d6ea1d1c9ffeVMwSFxoI8fJA6B`) and declared no writes. The hash comparison independently supports that declaration.
- Limitation: model identity cannot be verified beyond the session metadata.

**Findings and classification:**

| # | Finding | Severity | Decision |
|---|---|---|---|
| 1 | The mirror "outside Data" check was lexical; a junction, symlink or 8.3 alias could redirect mirror writes and prunes into Data/Backup | MEDIUM | **FIX**: `canonicalPath`/`assertMirrorOutside` (realpath of the nearest existing ancestor) in config and again in `mirrorSnapshots` before writing; same-drive warning uses canonical paths. Test MIRROR-04 (junction into Backup refused) |
| 2 | `run()` awaited the mirror before scheduling the next local backup, and `stop()` awaited it without bound, so a hung share blocked backups and shutdown | MEDIUM | **FIX**: local timer scheduled first; mirror runs in the background; `stop()` waits at most 5 s (`mirrorStopWaitMs`). MIRROR-04 asserts both |
| 3 | Mirror runs were not single-flight, so a retry timer could leak past `stop()` | LOW | **FIX** in-process: single-flight with one coalesced rerun, no start after stop, prune `rm` with `force`. **DEFER** for cross-process overlap (manual `ops.js backup` while the Host mirrors): the worst case is a failed copy reported as `backup-mirror-failed` and retried; the local snapshot and live data are never touched |
| 4 | CI clean-target stages the delivery in `RUNNER_TEMP`, now coupled to the Temp guard | MEDIUM/LOW | **DEFER**: a CI change is outside the approved scope, and CI is not authorized this round. Verify at the next RC CI run. A failure would show as a visible CI failure, not data loss. Recorded in M2 with the remedy |
| 5 | A5 attributed `Not a safe local directory` to a missing parent folder; the actual message is `ENOENT … lstat` | LOW | **FIX**: doc row added and corrected |

Spec note: the D-6 wording "main schedule stays at 2 h" is unchanged. After fix 2, the mirror retry is scheduled after the main timer, so MIRROR-02 now asserts the order `[2 h, 5 min]`. That is a test update to match the fix; the expected result itself is not changed.

### DOC-01 verification after the review fixes · 2026-12-20

| Run | Identity | Result |
|---|---|---|
| P2 | `7e1fc0e` (tar `1BBAB9E4…E885`) | **FAIL**: 97 PASS / 1 FAIL / 3 skipped. MIRROR-04 asserted a 2 h delay with the real `Date.now`, which gave 7,199,981 ms. Test defect, not product. D-12 PASS |
| **P3** | `975339b` (tar `FD2D0AE8…AE75`) | **PASS**: 98 tests, **95 PASS / 3 skipped** (DIRECT-06/07/12) / 0 FAIL, including MIRROR-01..04, SETUP-TEMP and DOC-01 3/3. **D-12 PASS**: stage `verify.mjs`, 6,893 files, `docs/it` 7 files, `docs/maintainer` 0 |

- D-1..D-13: PASS on `975339b`. D-14: done, with findings classified above.
- NOT TESTED: a real network share, and CI clean-target with the Temp guard (finding 4 DEFER).
- Product change since RC1 (`c3ff60c`): `src/recovery.js`, `src/ops.js`, `src/server.js`, `tools/direct/host.mjs`, `tools/onboarding/launcher.mjs`, `tools/prebuilt/package.mjs` and `verify.mjs`, `README4IT.html`. No schema or dependency change.
- RC1 stays the delivered candidate; these changes reach IT only through a separately approved RC2 and CI run.
- Review worktree removed after a final hash check (0 changed). Evidence: `D:\Nexus-DOC01\review\` (`wt-before.csv`, probe copy).

## NV-EC01-RC2 · authority and expected results (recorded before the tag push)

**Authority (Owner, 2026-12-20).**
- Create NV-EC01-RC2 from `dev/nv-ec01-doc01` and push tag `nv-ec01-rc2` to run CI only.
- Record results, run IDs and SHA-256, and download the artifacts as evidence.
- If CI fails because the Temp guard collides with `RUNNER_TEMP`, the workflow may be changed to stage the test delivery outside Temp.
- Prohibited: merge, release, deployment.

**Identity.** Tag `nv-ec01-rc2` (annotated) → `8d0b4ba640c790ffdc0b1fbf60114e56a2929a45`, already on `origin/dev/nv-ec01-doc01`. It is product-identical to `975339b` (Sandbox P3 PASS); only PROJECT.md differs. This record commit is local and is not part of the tag.

**Expected results:**
- RC2-1 `direct-ip-regression.yml` success. windows-regression: every test PASS, 0 FAIL. DIRECT-06/07/12 PASS on the CI host's private NIC; MIRROR-01..04, SETUP-TEMP and DOC-01 PASS. The f07-representative job runs (`src/` changed) with integrity PASS.
- RC2-2 `direct-prebuilt.yml` success:
  - build-candidate prints `Direct ARCHIVE BUILT: source=8d0b4ba…` and `PREBUILT VERIFY PASS`;
  - both clean-target jobs (Node 24.11.0 and 24.14.1) print `Direct CLEAN TARGET PASS`, including DOUBLE CLICK and GUIDED SETUP PASS from the delivery under `RUNNER_TEMP`, which shows the Temp guard does not collide with the CI layout (DOC-01 finding 4).
- RC2-3 Artifacts downloaded:
  - the GitHub digest equals the SHA-256 of the downloaded ZIP;
  - `PDCA.zip` SHA-256 equals the CI log;
  - the delivery has 4 entries;
  - guide and launcher DELIVERY source = `8d0b4ba…`;
  - `PDCA.zip` contains `docs/it/index.html` and no `docs/maintainer/`.
- If RC2-2 fails only with "SETUP.cmd is running from a Temp folder": the approved remedy changes `direct-prebuilt.yml` to stage the layout outside Temp. A new commit, tag and run are then needed: `nv-ec01-rc2` will not be moved; the next tag will be proposed.

### NV-EC01-RC2 CI results · 2026-12-20

- **Push.** Tag `nv-ec01-rc2` (object `71c30864a1a04e26fbebece697838ed07305b6ac`) → `8d0b4ba`. Readback confirmed; `main` `edd8d98`, `nv-ec01-rc1` and `origin/dev/nv-ec01-doc01` `8d0b4ba` are unchanged. This record is local only.

| Run | Workflow | Result |
|---|---|---|
| `50575241824` | Direct-IP candidate regression | **success**. windows-regression **99/99 PASS**, 0 skipped (DIRECT-06/07/12, MIRROR-01..04, SETUP-TEMP and DOC-01 included); f07-representative integrity PASS |
| `50575241844` | Direct-IP verified Windows candidate | **failure**. build-candidate success (`Direct ARCHIVE BUILT: source=8d0b4ba… sha256=a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e`, 6,905 files). clean-target Node 24.11.0 **success**: DOUBLE CLICK, GUIDED SETUP, COLLABORATION and `Direct CLEAN TARGET PASS`. clean-target Node 24.14.1 **failure**: Direct/Recovery 27/27, SEED, IMAGE VIEWER and SECURITY PASS, then `tools/qa/direct-edge.mjs:337` "Primary editor lease timed out" (25 s wait for `#sideNote` to become editable after a click, during the two-tab collaboration step) → "Actual extracted Edge/installation failed" |

**Expected-results evaluation:**
- RC2-1: **PASS**.
- RC2-2: **FAIL**. The Temp guard did not collide with `RUNNER_TEMP`: on 24.11.0 DOUBLE CLICK and GUIDED SETUP passed from the `RUNNER_TEMP` delivery, which closes DOC-01 finding 4 for the hosted runner. The failure is the Edge lease timeout on 24.14.1, which is not the Temp-guard case, so the approved workflow remedy does not apply and no workflow change was made.
- RC2-3: **PASS**:
  - artifact digests equal the downloaded SHA-256;
  - `PDCA.zip` equals the CI log;
  - 4 delivery entries;
  - guide and launcher DELIVERY = `8d0b4ba…`;
  - ZIP has 6,906 entries, including 7 `docs/it` files, 0 `docs/maintainer` and 0 `test/`.

**Static diagnosis (not proven).**
- RC1 → RC2 changes outside docs, tests and packaging are only `src/ops.js`, `src/recovery.js` and `src/server.js`. With `PDCA_BACKUP_MIRROR_DIR` unset (as in CI), `backupMirrorConfig` returns `null`, the scheduler order and timers are unchanged, and the request and lease paths do not touch the changed code.
- `src/collaboration.js`, `web/` and `tools/qa/` are unchanged since RC1, where both Node versions passed.
- The same artifact passed the same step on 24.11.0, and regression collaboration tests passed.
- The prebuilt workflow has had earlier Edge timing failures (run `45437280820`: "Viewer fit timed out").
- Likely an intermittent Edge or CI timing failure, possibly the same class as the known dropped-interaction DEFERs. This is unconfirmed; only a rerun or reproduction would show it.

**Artifacts:**

| Artifact | ID | SHA-256 | Expires |
|---|---|---|---|
| Direct-Candidate-NOT-RELEASE | 17344504315 | `74226adc62c4861ca73f37020f1108376bf08bdbe0391cd90371438ad0252dc7` | 2027-01-03 |
| Direct-QA-harness | 17344879035 | `9fae755ac08757e6e2f97a632b2b9ef9556e21162c83170e118a4fe14061acb4` | 2026-12-27 |

Delivery contents:
- `PDCA.zip` `a64e11c4…e93e`
- `README4IT.html` `24b0112c…2f13`
- `SETUP.cmd` `81fa1ffc…88df`
- `_support\launcher.mjs` `595b55cd…f8a9`
- `START.cmd` `a23f02cb…0728`
- `RECOVERY.cmd` `82254fcb…eae62`

Evidence is in `D:\Nexus-RC2\`: raw artifacts, extracted delivery and harness, full and failed logs, `identity.txt` and `evidence-hashes.csv` (verified). Nothing downloaded was executed.

**Status: RC2 NOT accepted.** The required clean-target on Node 24.14.1 failed. RC1 stays the delivered candidate. Rerunning the failed job (`gh run rerun 50575241844 --failed`, reusing the same build artifact) or any further diagnosis needs an Owner decision.

### NV-EC01-RC2 failed-job rerun · 2026-12-20

**Authority.** The Owner approved rerunning only the failed job of run `50575241844` (`gh run rerun --failed`) with the same artifact, recording the result, re-evaluating RC2-2 if it passed and stopping if it failed again. Pushing the record commits to `dev/nv-ec01-doc01` is approved. Merge, release and deployment are prohibited.

**Result (attempt 2).**
- clean-target (Node 24.14.1), job `156086452331`, **success**:
  - Direct/Recovery 27/27;
  - WP07 COLLABORATION, GUIDED SETUP, DOUBLE CLICK and INSTALLED RECOVERY STATUS PASS;
  - `Direct CLEAN TARGET PASS`.
- build-candidate and clean-target 24.11.0 keep their attempt 1 success. Run conclusion: **success**.
- The artifacts are unchanged (same IDs and digests), and every clean-target `PREBUILT VERIFY PASS` names `8d0b4ba…`, 6,905 files.
- Log: `D:\Nexus-RC2\logs\run-50575241844-attempt2.log`. Evidence hashes re-verified.

**Re-evaluation.** RC2-2: **PASS on rerun**. The attempt 1 FAIL stays in the record above. The failure is classified as an **intermittent Edge/CI timing failure** in the two-tab collaboration harness step: it did not reproduce on the identical artifact, and the code involved is unchanged since RC1. Its root cause is not proven; it is recorded as a known flaky QA step, the same class as earlier Edge timeouts (run `45437280820`).

**RC2 summary:**
- RC2-1, RC2-2 (rerun) and RC2-3: PASS.
- Candidate NV-EC01-RC2: source `8d0b4ba640c790ffdc0b1fbf60114e56a2929a45`.
- Artifact `Direct-Candidate-NOT-RELEASE` `74226adc…2dc7` (expires 2027-01-03).
- `PDCA.zip` `a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e`.

**Still open:**
- Owner acceptance of RC2;
- the IT checklist (as for RC1, plus Backup mirror to a real drive or share, and the RC1 → RC2 application-only update rehearsal);
- G-01/G-02/G-03, Q01-A, the Factory evidence gates and the DEFER items, all unchanged.

### NV-EC01-RC2 Owner acceptance · 2026-12-20

**Owner decision.** NV-EC01-RC2 is accepted in engineering scope and replaces RC1 for the IT handover. Pushing the acceptance record to `dev/nv-ec01-doc01` is approved. Merge, release and deployment are prohibited.

**Rationale given to the Owner:**
- RC2 contains everything in RC1, plus the Setup Temp guard (from the incident observed on 2026-12-19), the verified backup mirror and the offline IT guides.
- No schema or dependency change.
- CI passed on all jobs (one job passed on an approved rerun).
- Shipping RC1 would require a second update to RC2 later.

**RC1 status.** Superseded for the handover; kept in the Software Archive for reference and application rollback. Its records and evidence (`D:\Nexus-WP05\CI`) are unchanged.

**Documentation update (repository copy only; the RC2 artifact is frozen and not rebuilt):**
- `docs/it` and `docs/maintainer` now name RC2 as the handover candidate, with RC2 SHA-256 values in A1. The RC1 values are kept as "previous".
- The feature label "รุ่นถัดไป" (next version) is renamed "RC2 ขึ้นไป" (RC2 and later).
- M2 has an RC2 worked example and the rerun lesson; M4 has updated refs and open items.
- `docs.test.js` also asserts the RC2 `PDCA.zip` hash.
- **Correction, 2026-12-31:** the earlier note about "รุ่นถัดไป" understated the difference. The frozen guides identify RC1, omit the RC2 checksums and give incorrect recovery expectations in A4. Use the [separate correction](docs/it/RC2-erratum.html), [A1–A6](docs/it/index.html) and [update instructions §6](deployment/PREBUILT_WINDOWS.md) from Engineering. Keep all corrections outside the frozen package and installation.

**IT handover package (RC2):**
1. Artifact `Direct-Candidate-NOT-RELEASE`: SHA-256 `74226adc62c4861ca73f37020f1108376bf08bdbe0391cd90371438ad0252dc7`. Verified copy in `D:\Nexus-RC2\raw\`. The GitHub copy expires 2027-01-03; move it to the Software Archive.
2. Inner `PDCA.zip`: SHA-256 `a64e11c4f2c483624c0ac7f46143bb3b0c35ca525d228d6566f72801d406e93e`.
3. Guides (corrected 2026-12-31): use the separate [RC2 erratum](docs/it/RC2-erratum.html) and [A1–A6](docs/it/index.html) supplied by Engineering. The frozen copy at `Application\docs\it\` predates RC2 acceptance.

**IT operational checklist (RC2):** the WP-05 checklist items, plus:
- (a) use `Extract All`; never run SETUP from the ZIP;
- (b) configure and verify `PDCA_BACKUP_MIRROR_DIR` on a real second drive or share (not tested by Engineering);
- (c) if RC1 was installed with data to keep, rehearse the RC1 → RC2 application-only update (`deployment/PREBUILT_WINDOWS.md` §6, including the launcher swap) on an isolated copy first; a trial install with synthetic data may instead be reinstalled fresh in a new folder;
- (d) use the [corrected A4](docs/it/04-restore-drill.html) for both recovery cases and target RPO/RTO measurements.

**Unchanged:**
- G-01 FAIL/OPEN; G-02 and G-03 UNCONFIRMED/OPEN; Q01-A FAIL.
- DIRECT-06/07/12: CI-host PASS only; Factory NIC evidence is outstanding.
- Factory F-07 and the RPO/RTO measurements.
- DEFER items: WP-02B 1–4, the navigation click during edit-tab release, DOC-01 finding 3 (cross-process), and the intermittent Edge clean-target step.
- Backlog PROPOSED; formal version undecided.
- Self-review for acceptance records.

## NV-EC01 FIX-01 · 2026-12-31 · local engineering

**Work contract.** Owner requested re-review and correction of the RC2 findings under Nexus. Verified clean `dev/nv-ec01-doc01` `b80d870b8c2a8bd0cb54ee3e7ecb020a3efa10d7` matches origin; local `dev/nv-ec01-fix01` starts there. Changes after tag `nv-ec01-rc2` before FIX-01 are guides, records and a docs test. One writer, local commits authorized. Branch protection and required checks unknown. No remote writes, integration, tag, CI, release, distribution, installation, Factory access, real data, secret handling, new dependencies or schema changes. RC2 stays frozen. Mixed C3. Owner retains acceptance; IT retains operational authority.

**Roles and controls.** OpenCode 2.7.0 metadata: Lead/builder `openai/gpt-6.3-astra#persistent`, Product Source and synthetic engineering evidence. Owner selected `openai/gpt-6.2-sol` for restricted reviewers with enforced file scope and denial of write/shell/out-of-scope reads. The two registered subagent roles allow shell; creating child sessions with a deny-by-default permission set was refused (`opencode:// cannot set session permissions`). No child created, denial probes NOT RUN, Sol review BLOCKED. No source sent to reviewers. Owner-selected fallback: Lead alone, self-review only. G-01/02/03 unchanged. No Free provider or substitution.

**Verification authority.** Owner accepts Q01-A residual risk for FIX-01 only. Windows Sandbox only for product execution: recheck pinned profile and offline inputs, disabled network and redirection, read-only archives, empty evidence-only output, no repo mapping, synthetic data, verify guest boundaries and export scope/hashes, stop only our own instances. Preserve results and failures in `D:\Nexus-FIX01`. Stop affected work on control drift, scope conflict or unexpected Git movement. Prior results remain historical.

### Expected results before correction

| ID | Verification target |
|---|---|
| F1 Backup | Startup and 2 h cadence, 5 min retry for a failed backup. Retention failure reported and retried without taking extra snapshots. Mirror catch-up includes valid pending copies even with a damaged entry; invalid local manifests and damaged destinations cannot produce a verified result. Preserve existing copies, live data, 30-day retention, bounded shutdown and DOC-01 D-8 local success with explicit mirror failure. |
| F2 Recovery | On the isolated copy, replay only Delete/Restore/Purge. Reproduce live visibility revisions for Node content, positions, incident edges and PDCA lifecycle. Reject pre-visibility bases after recovery. A consistent active-pair read checks inventory, cutoff and generation under live writes. Corrupt, missing and stale evidence still blocks recovery; transient BUSY remains bounded. |
| F3 Authoring | Guard layout and multi-position batches against the actual common base, including consecutive acknowledged saves. Unseen changes still conflict. An unresolved draft cannot renew an abandoned lock forever; retain same-Session review, recheck locks and require confirmation. Verify competing HTTP requests overlap, leave one ordered edge, one accepted receipt and one event. Whole-PDCA Trash clears all leases for either route. |
| F4 Records | Never-Action nodes generate no spurious Action events. Retain prior histories and current hidden fields, including an Action edit plus reclassification in the same save. Independently check export histories and directed relationships, Trash exclusion, authenticated delivery, revision conflict and timed purge. |
| F5 Reliability | Bound session creation and display-name input without changing duplicate-name semantics, access policy or ten-editor operation. Keep supported browsers usable if the optional picker is absent. Show recoverable image failures. Isolate defaults and smoke-test environment. Align test discovery and supported Node version with the Direct contract. |
| F6 Handover | Preserve frozen RC2 bytes, supply a separate correction with both RC2 hashes, and correct A3/A4. An unchanged snapshot can activate and roll back; a later ordinary write must block normal activation and remain intact. Document verified managed launcher invocation for IT boot configuration without registering tasks here. Check offline links, package contents, manifest, Windows regression, relevant contention and Edge flows. Factory NIC/ACL, boot, share, RPO/RTO, multi-PC and UAT remain separate. |

**Disposition boundaries.** REJECT changing the exit status of a successful local backup solely on mirror failure (D-8), dropping genuine historical Action entries (D-097/D-102), recovering drafts into a different Session (§7), and restoring without sufficient Audit evidence (IT-05/06). DEFER changes to shared-PC/transport policy, new quotas for existing business data, off-host Audit retention, administrator credential policy and broad UI/dependency refactoring pending Owner/IT decisions. Test labels and logged RC2 counts remain historical.

### FIX-01 verification · 2026-12-31

**Ready for Owner engineering review.** Expected results `efbc3b2`; implementation, tests and guides `5307150`, `90d0d75`, `0e27c07`, `7db158c`. The tested commit is **`7db158c1b4846ae2289ac0771e095b8b3b1300f7`**. The subsequent evidence commit changes only this record and the [70 dispositions, C/E checks and failure history](design/qa/NV_EC01_FIX01.md). Astra performed implementation and self-review: 47 FIX, 19 DEFER, 4 REJECT across seven earlier reports, including related findings counted in each report. Restricted Sol review remained BLOCKED.

**P10 · PASS within the authorized profile.** Windows Sandbox 0.8.114.0, Node 24.14.1 x64, SQLite 3.51.2, npm 11.11.0, 211/211 pinned packages offline. Edge 159.0.4402.78 (`1A7FA2BBAD9290770F9DD025122066455EBB41BC960AE8951168D0DB9082DE33`) requalified after the R1 hold. Input write denied, empty output at start, loopback addresses/routes only, network and redirection disabled in the approved profile, no repository mapping. Q01-A remains FAIL under the scoped risk decision. No change to schema or dependency versions. The existing npm deprecation notices and Node SQLite experimental warning remain.

**Regression.** `npm test`: 136 tests, **133 PASS / 0 FAIL / 3 skipped** (DIRECT-06/07/12 BLOCKED without a private NIC). All 44 targeted checks also passed in the full run. Of these, 41 ran on the base with eight candidate test files (9 PASS / 32 FAIL, expected control exit 1); differences include new API contracts. The three additional checks cover the guides and Direct packaging. P10 exited 0. After recording results, static checks covered the two evidence files, including references, review counts and the version/hash literals used by `test/docs.test.js`.

| Target | Result and P10 evidence in `D:\Nexus-FIX01\P10\evidence\` |
|---|---|
| F1 | **PASS** · `regression.txt`, `targeted.txt`, `drill.txt`: startup, simulated 2 h/5 min timers, separate cleanup retries, 30-day retention, failure reporting, catch-up, damaged copies, bounded scheduler wait and manual local success with mirror failure. Scope: one process for scheduling, local directories. A blocked OS share operation may outlive the scheduler wait. |
| F2 | **PASS** · `regression.txt`, `contention.txt`: live/replayed visibility revisions, rejected stale edits, missing/corrupt Audit and invalid snapshots held, paired read locks and bounded BUSY retry. Four rounds × 10 editors × 20 saves = 800 writes, maximum 10 overlapping HTTP PUTs every round. Reopened graphs, history counts and receipt counts matched. Separate `activeStatus` reader 73/73 and 72/72; 58 reads in each monitored round overlapped a PUT window. These diagnostics exclude the CLI mirror scan. |
| F3 | **PASS** · `targeted.txt`, `browser.txt`, `flows.txt`, `siblings.txt`, `handoff.txt`, `lifecycle.txt`, `transition.txt`, `restart.txt`, `peers.txt`: confirmed common revision, two overlapping edge writes (409/200), single receipt/event, both Trash routes, expired leases, review, delayed acknowledgements, handoff before/after heartbeat, surviving reader relay, same-profile browser restart/restore and session cleanup. No uncaught exceptions reported by the Edge checks. |
| F4 | **PASS** · `regression.txt`, `flows.txt`, `smoke.txt`: genuine Action history and hidden fields retained, saved Overview isolated, explicit history restore target, Trash edge counts, seven-day purge timer, JSON histories, Excel rows and directed edges, PDF drawing and authenticated export conflict. Existing event history is preserved as recorded. |
| F5 | **PASS** · `regression.txt`, `flows.txt`, `smoke.txt`: session bounds (4 KiB, 120 UTF-16 units, 60 successful starts per socket peer in 60 s), duplicate names, Direct header rejection on loopback, browser requirements, picker fallback, image recovery, default isolation and clean smoke environment. Direct build inputs exercised at the version boundary using simulated values. Actual runtime tested only on 24.14.1. |
| F6 | **PASS in engineering scope** · `pack.txt`, `drill.txt`, `post-drill.txt`, `smoke.txt`, `post-smoke.txt`: Direct QA ZIP round trip, links, exclusions, manifests and 6,894 files verified after drill and smoke. Managed launcher reached endpoint validation and rejected loopback. Packaged operations CLI on managed loopback: matching snapshot, ACTIVATE serial 2, graph/image/history/JSON readback, ROLLBACK serial 3. Later ordinary work absent from the candidate caused normal ACTIVATE refusal; live pair and pointer byte-identical, later work still present on restart. |

**Evidence identity.** Local `D:\Nexus-FIX01\review\R8-P10-index.csv`, SHA-256 `FC247E2B2A0C5AC52C0D333E0B9C13700AB3EAA6E756D66A0C97FA960772D543`. Index creation and separate readback PASS using `review\check-index.ps1 -ThroughR 8 -ThroughP 10`: 18 runs, 308 exported files, 211 inputs/config files, 197 archived runner files. All session closures checked, no Sandbox left running. This index covers prior failures as well as successful runs. `git get-tar-commit-id` confirmed the P10 candidate and control against the full commit IDs above.

| P10 identity | SHA-256 |
|---|---|
| Git archive `input\candidate.tar` | `AC4396A818A9D3DE7BDE8379F67409A299040B1F58643E0231FC11BA756809BF` |
| Control archive `input\control.tar` | `DA419EE3AADE59023D82B4336E6E87862CF1D0DC096167B74B7C2369635C88C6` |
| `before.csv` | `7960A808148B6B247880D67EC0B98634A49C25BCA03EEAFA4233101CD2938A4A` |
| `archived-runner.csv` | `1712F709556B2E0510FB525D9F0F984427F636E1CF4EB529BDE67412D3BC7499` |
| `evidence-hashes.csv` | `D8F62378B000DD2F2C825E8E8B2E26A6CC762C29EAFB62DFA57C7A6AA8CF6620` |
| Guest-only QA ZIP, destroyed with Sandbox; hash in `pack.txt` | `d115cdc388f94b75e058f7fa6ad1a5a231912826837908cc90ecbb0cbef5c6d7` |

**Remaining decisions.** Owner acceptance/UAT of FIX-01 NOT TESTED. G-01/02/03 and previous operational gates remain open. Physical reboot, unattended start/stop, actual access enforcement and revocation, shared-PC controls, multi-PC verification, F-07, real mirror drive/share, recovery timing, operator logging, monitoring, administrator custody and update rehearsal remain with IT/Owner. Audit loss still blocks recovery. Mirror verification reads retained data and requires target-scale I/O checks. Factory operations, installation, integration, CI and release are OUT OF SCOPE. No push, tag, merge or deployment. RC2 tag and both frozen ZIP checksums above rechecked unchanged. Confirm Software Archive custody and retrieval before the hosted artifact expires on **2027-01-03**. The next decision is local Owner review; any further operational or delivery action needs separate authority.

## NV-EC01-RC3 · 2026-12-31 · one verified delivery for UAT

**Owner decision and scope (mixed C3).** Prepare a single delivery from FIX-01 for eventual production use. Support a deliberately empty fresh installation alongside the existing synthetic path and a separate, data-preserving update. This extends the earlier synthetic-only setup design. It grants no permission to install on a user/Factory machine or use real data. Keep the existing Direct-IP model, ACL and HTTP constraints, four prompts, one confirmation, managed recovery, schema, dependency versions and existing workflows. No new business functionality.

**Authority.** Owner chose `openai/gpt-6.3-astra#persistent`, one Lead/builder, Product Source and synthetic engineering evidence. No delegation. Clean local `dev/nv-ec01-rc3` from `e8fdf308f3ae6d42506a1d586e908fb8ebb190b3` (product `7db158c`). Authorized local commits, explicit push of this development branch and annotated `nv-ec01-rc3` tag to public `FillGH/THE_NODE_OF_PDCA`, two existing Direct GitHub Actions workflows, and download and verification under `D:\Nexus-RC3`. Publish only source, guides, tests and sanitized engineering records; keep raw evidence local. Before branching, remote `main` = `edd8d98` (unprotected, no required checks reported), DOC-01 = `b80d870`, RC2 = `8d0b4ba`, RC3 branch/tag absent, no applicable branch rules returned. Preserve RC2 and all accepted refs. No forced updates, integration, merge, formal version, Release, IT distribution, installation outside isolated QA, deployment or changes to Factory systems. Owner retains acceptance, IT retains operational authority.

**Runtime.** Owner accepts the still-failed Q01-A Protected Client risk for this increment only. Use the pinned offline Windows Sandbox profile for local execution, synthetic data, read-only snapshots, empty evidence output, no repo mapping, network and redirection disabled. Recheck runtime, offline dependencies, effective boundaries and hash manifests for each run. Verify exports; stop only identified instances created here. Never execute downloaded artifacts on the development Host. Preserve failed runs. G-01/02/03 remain open. Hold the affected step on unexpected Git movement, control drift, sensitive disclosure, unmet required checks or scope change.

### RC3 expected results (recorded before implementation)

| ID | Expected result |
|---|---|
| R3-1 | First-time setup shows the two intentional choices at confirmation. `GO` keeps the synthetic demo. `EMPTY` creates a fresh paired Workspace and Audit with zero projects, categories, history, trash, receipts and deletion events, no demo fixtures, then uses the same authenticated ADOPT and Status. No implicit default. Cancellation or unknown input leaves no config or dataset. Refuse nonempty, aliased, partial and previously initialized data. No deletion, reseed or new administrative endpoint. |
| R3-2 | Exercise the empty pair with real SQLite, managed startup, verified backup, first save and restart. Exercise the actual delivered CMDs for both choices on independent CI Windows targets. Check source pairing, unchanged config/pointer on repeat refusal, no operator key in output, daily start independent of delivery, and persistence. |
| R3-3 | Offline guides distinguish both fresh paths from an existing installation. For the latter, switch the verified Application, matching launcher and guide while stopped; preserve the authoritative pair, configuration, pointer, backups and later writes. Rehearse RC2 → RC3 → RC2 application rollback with synthetic data, checking content, receipts/history, backup and a write after upgrade. Reject mismatched launcher/source. Actual installed version, private-network upgrade and migration remain IT checks. |
| R3-4 | Verify pinned local input and full regression (only DIRECT-06/07/12 may skip without a private NIC), targeted checks, offline package/guide verification, smoke and recovery. Tag only the checked source. Windows Actions regression requires zero failures and skips, the three Direct cases and representative F-07 integrity. Prebuilt must build once, verify the same ZIP on 24.11.0 and 24.14.1, and pass Edge, isolation and launcher checks. Preserve any failure; do not move a tag or silently rebuild. |
| R3-5 | Read back refs, run IDs, artifact digest/expiry and provenance. Independently compare both SHA-256 values, exact wrapper, launcher/guide metadata, manifest membership, file hashes and dependency inventory. Preserve the unmodified delivery and a separate checksum record outside the ZIP. Final evidence-only changes must not alter the tested product. |
| R3-6 | Bind acceptance to the source, outer artifact, inner ZIP, configuration and environment. Use synthetic data until STOP/GO 1 and explicit initialization/cutover approval. Complete the three-working-day Pilot, STOP/GO 2, IT/security and explicit release/deployment approvals before production. A compatible, unchanged, retrievable approved delivery needs no new RC or rebuild. Changes require impact review and affected verification; a changed package requires new identity. Merge to `main` only on a later explicit instruction and after integration checks. |

### RC3 verification

**2026-12-31 · Engineering PASS, Owner acceptance NOT TESTED.** Astra performed the implementation and self-review. The RC3 contract `790b53c` precedes implementation `e76414b` and the final guide and test changes in **`935946e468f24cac7727c5568ca85d0c1d202a16`**. GitHub and local readback: annotated, unsigned tag `nv-ec01-rc3` (object `33918840fcf9ebd3b6d6fa0d9cb46fabfbfe9ca0`) points to that tested commit, tree `181b862b90ed367d90ba7e10f929ca2e1cd07add`. The subsequent C0 record changes only `PROJECT.md`. The tag, package, `main` (`edd8d98`), DOC-01 (`b80d870`) and RC2 (`8d0b4ba`) stay fixed.

| Single UAT delivery | Bytes | SHA-256 |
|---|---:|---|
| [Direct-Candidate-NOT-RELEASE.zip · Artifact 18343698133](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/53000670665/artifacts/18343698133) | 14,461,937 | `7608ffc3d090052a5bfa533f868cb16c55982f9170604acc0ef2274130cac4c2` |
| `PDCA.zip` inside that artifact | 15,566,192 | `949827b19f63f35c3e55e97af756e225df1b2868f2b75fb21736ecfc9488e1f1` |

**Custody.** `D:\Nexus-RC3\UAT\` holds a byte-for-byte copy of the original outer ZIP, `SHA256.txt` and a blank ten-case `OWNER-UAT.md` in Thai. Keep both records outside the ZIP. Check the source, run and digests through a trusted channel before use. GitHub expiry: **2027-01-14 16:35:56 UTC** for RC3 and **2027-01-03 03:23:08 UTC** for RC2. Both local deliveries were verified. Durable Software Archive custody and retrieval for each remain unconfirmed. RC2 retains its previous acceptance and [separate erratum](docs/it/RC2-erratum.html).

| Check | Result and evidence |
|---|---|
| R3-1 / R3-2 · fresh installation | **PASS** · Both clean targets exercised the delivered CMDs with `--no-browser`. `GO` produced three demo projects. `EMPTY` produced zero projects, authenticated ADOPT serial 1 and a verified startup backup. First save survived restart after moving the delivery. Empty and mistyped confirmations created no config or data files. Repeat setup was refused with config and pointer intact; both database files also compared unchanged for `EMPTY`. No operator keys appeared in captured launcher output. SQLite checks covered empty tables, deletion audit, snapshots, aliases, existing and partial data. |
| R3-3 · update and recovery | **PASS on synthetic managed loopback** · P3 used the actual RC2 and RC3 deliveries. [Application update §6](deployment/PREBUILT_WINDOWS.md) and reversal: mismatched launchers refused in both directions, matching guides and launchers verified. After returning to RC2, the active pair still had the RC3 write at revision 3, two receipts, matching history, images, links and both backups; pointer serial 1. Separate recovery drill: ACTIVATE serial 2 and ROLLBACK serial 3 for matching data. A later ordinary write blocked normal ACTIVATE; live pair and pointer bytes stayed intact across refusal. |
| R3-4 · local | **PASS within profile** · P1 `e76414b` and P2 exact tag source: targeted 4/4, regression 136 PASS / 0 FAIL / 3 skipped of 139 each. DIRECT-06/07/12 BLOCKED locally by absent private NIC. Edge, draft/reconnect, layout, image retry and offline guides passed. Guest-only QA packages had 6,895 entries with npm bin links disabled. P3 used the downloaded GitHub ZIP without rebuilding: `EMPTY` 2/2, backup/restore drill, HTTP, PDF/Excel/JSON, restart, upgrade and rollback passed. Manifest verified before and after exercises. |
| R3-4 · [Windows regression 53000670946](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/53000670946) | **PASS · attempt 1** · Windows Server 2022, Node 24.14.1, job `164105771541`: 139/139, no failures or skipped tests, including all three private-NIC cases. F-07 job `164106711969` on 24.11.0: 200 nodes, 10 editors, 200 commits and integrity PASS in each of two scenarios; 80 Status successes, 0 busy, 0 other. One paired CI observation. Tag pushes skip three manual-dispatch steps here. The prebuilt workflow exercised the launchers and Edge on the actual delivery. |
| R3-4 · [Windows prebuilt 53000670665](https://github.com/FillGH/THE_NODE_OF_PDCA/actions/runs/53000670665) | **PASS · attempt 1** · One build on Node 24.11.0 (`164105771392`). The same ZIP passed 31/31 Direct/Recovery tests on **each** clean target: 24.11.0 (`164106240367`) and 24.14.1 (`164106240290`). Both verified archive transfer, active Node Internet egress block, private-IP Edge flows, collaboration, recovery Status, CMDs, ACL stability and manifest integrity. Neither target checked out source. After provisioning, the tests ran with Node isolated and npm absent from PATH. |
| R3-5 · provenance | **PASS** · GitHub API, upload, both downloads and local SHA-256 agree. The build and target logs match the inner ZIP. Both ZIP CRCs, six outer files, launcher metadata, identical HTML guides, manifest membership, sizes and hashes verified. 6,907 files: 64 source files checked against the tagged archive with delivery metadata applied, plus 6,843 dependency files byte-identical to RC2. All 211 locked versions matched. Manifest SHA-256 `d85a90cf7dcf8a1c60851b9507a9cfe544d2ec25b99833657e8585b570411907`. The separate seven-file QA harness `18344007555` matched source and stays out of the delivery. |
| R3-6 · promotion | **PASS for documented controls** · [Verification and Pilot](design/PILOT_VERIFY.md) binds both hashes, source, configuration, data, environment and approvals. **NOT TESTED** for Owner UAT, Factory and Pilot. After all required approvals, use the same retrievable, verified bytes if compatible. A package change needs a new identity and verification. |

**Local evidence.** `D:\Nexus-RC3\evidence-hashes.csv` SHA-256 `c0f471a86a55be365488f903b4c3df4d86b5e235c1120d854c7c1fccf18fe3e0` covers the 232-file pre-record snapshot, including CI logs and archives, UAT files, runner and review records. Separate readback PASS. P1–P3: 93 exports, 46 inputs/configs and 21 archived runner files. `review\local-verified.json`, `verified-runs.json`, `verified-archive.json` and `readback-notes.txt` record results and local verifier corrections. P2 and P3 Git archive SHA-256 `c535e9015536678250ffc5531f4c6da1c1d34e6762e6d876b8e6444e5630a593`. Windows Sandbox 0.8.114.0, Node 24.14.1 x64, SQLite 3.51.2, npm 11.11.0 offline and Edge 159.0.4402.78 rechecked. Input writes denied, output initially empty, loopback only, no repo mapping, network and redirection disabled in the profile. All three instances closed. Q01-A remains **FAIL** with the RC3-only risk decision. G-01/02/03 remain open. Existing npm deprecations, experimental SQLite notices and Actions' Node 20 deprecation warnings remain; dependency versions and workflows were unchanged.

**Next decision: Owner review and UAT of FIX-01 / RC3 using synthetic data under separate environment authorization.** Explorer double-click, automatic browser opening, interactive stop, the actual installed version, physical reboot, unattended startup, LAN admission/revocation, shared PCs, multi-machine F-07, real mirror storage, migration/rollback and timed recovery (RPO ≤4 h, RTO ≤1 working day) require target evidence. Keep real data on hold until STOP/GO 1 and explicit data/cutover approval. The three-working-day Hybrid Pilot, STOP/GO 2, IT/security, release and deployment approvals remain outstanding. IT distribution, user/Factory installation, release, deployment and merge were **OUT OF SCOPE**. Merge to `main` awaits a separate instruction and integration checks.
