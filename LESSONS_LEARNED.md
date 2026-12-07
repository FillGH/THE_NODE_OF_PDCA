# THE NODE OF PDCA — Development Closeout & Lessons Learned
Date: 2026-12-07 | Accepted engineering baseline: `57c54860958b41479b4886883af3713370cfd909`

## 1. What was delivered

Internal desktop PDCA node/link web application with shared persistence, evidence images and Three-stage Image Zoom, Action Overview, History/Trash, export, collaboration and managed recovery. Direct private-IP Windows prebuilt package, no reverse proxy or target npm. Guided SETUP.cmd and installed START.cmd; separate Application, Configuration, Data and Maintenance. Owner reports IT handover 25 Nov and successful basic Server installation/use 27 Nov; Owner closed development 7 Dec to collect real-use feedback for subsequent increments. Exact Server identity, formal security/recovery, scored Pilot and release are not independently established. See [PROJECT.md](PROJECT.md) for the binding status. No business savings, adoption rate or cycle-time improvement has been measured.

## 2. Reusable lessons for Project Starter Development Kit (proposals, not yet kit changes)

| Observation / concrete evidence | Lesson / proposed kit improvement | Boundary |
| --- | --- | --- |
| UI v0.10 mock-data design accepted before integrated BUILD; later owner identified Image Zoom need after using application | Freeze feedback-sensitive interaction early; allow narrowly scoped usability increments after real use | Mockup is not integrated proof; do not require prototype for trivial backend work |
| WP-01–09 completed and engineering candidate accepted; many later rounds were installer/guide complexity rather than product feature development | Define target deployment and handoff early with actual IT/user constraints; test installation as a product workflow | Not every project needs nine WPs or enterprise CI |
| Manual SHA and overly detailed command-oriented README caused avoidable operator burden; owner removed manual archive hash gate; trusted delivery, automatic manifest and recovery checks kept | Apply ECRS to controls: identify risk, eliminate duplicate/operator-only ceremony, retain meaningful automatic verification | Not a universal ban on signatures/checksums; use stronger authenticity controls when threat model requires |
| Prebuilt offline ZIP, guided four inputs, one GO and stable five-entry installed root; owner reported installation success | Treat install/start/maintain as UX; separate delivery from installed root; no unnecessary tooling on target | Platform/IT context dependent; do not assume one installer fits all |
| Lean change-control C0–C3 differentiated record, docs, packaging and runtime changes | Use minimum sufficient verification by impact; docs-only updates do not force rebuild | Revalidate affected material risks and target behavior |
| Image Viewer first E2E failed at synthetic Enter; corrected test event without lowering criteria; actual Windows E2E then passed | Distinguish product defect from test harness defect; reproduce before fix; assert observable behavior | Never turn failed or untested gates into PASS |
| Frozen candidate 57c5486: 65/65 regression, 4/4 required Windows jobs, 27/27 per tested Node, 19/19 supplementary component scenarios, 6,895/6,895 manifest entries | Build once, verify, promote same artifact; retain exact source-to-artifact mapping and record verification scope | Component fixtures and CI do not prove Factory security, recovery or user adoption |
| Gate III/IV combined into Server Readiness; Official Pilot/Final Acceptance into a second phase | Combine sequential evidence activities when same target/evidence; preserve separate Stop/Go decisions | Do not merge permissions, defer mandatory tests silently or conflate administrative closure with release |
| GitHub artifact retention was time-limited; frozen archive downloaded repeatedly; S14 durable IT storage still unconfirmed | Plan durable artifact retention at first freeze; record owner/storage location and verify copy | Do not publish company internal artifacts publicly; storage confirmation is external evidence |
| Owner reported successful Server use and elected to stop development before full formal acceptance evidence recorded | Add lifecycle state DEVELOPMENT CLOSED / OPERATE & LEARN distinct from RELEASED / verified operational acceptance; keep residual actions/evidence visible | A working app is not proof of authorization, data recovery, concurrency or scored Pilot. Hard gates require evidence |
| Active data, configuration, backup and application separated; managed recovery/witness prevents stale pair startup | For stateful apps, define data authority, update/migration, backup restore, rollback and one writer | Avoid imposing database controls on stateless projects; keep implementation proportionate |

## 3. Lean candidate improvements to discuss in Starter Kit next
- Add compact lifecycle exit rules and explicit scope of acceptance, not more mandatory templates: Define / Design / Build / Verify / Operate / Learn.
- Add a target-context handover check (operator UX, runtime, dependencies, environment, evidence, rollback, data preservation).
- Add risk-based change/verification matrix, frozen identity, artifact retention, and evidence reuse rules; no automatic rebuild for record changes.
- Add a single evidence matrix and a combined-phase option while retaining material safety/approval gates.
- Add development closure plus an operational backlog and a short retrospective. Prefer actual lessons supported by Float Monitor and PDCA together; do not turn one project-specific experience into a universal requirement.

## 4. Feedback intake (one existing IT-approved location; no new app)
Record only minimum information needed: date, baseline, issue type (defect/usability/feature), expected vs observed behavior, reproduction steps, impact, anonymized evidence, disposition (fix/defer/reject) and verification. Do not include internal data, credentials, IPs, actual screenshots or personal information in the public repository. No PIC or SLA invented. Owner/IT assign responsibility where appropriate.

| Class | Handling |
| --- | --- |
| Security, data loss/corruption, broken backup/restore or serious outage | Contain and notify IT/Owner promptly; preserve data/evidence; investigate and authorize focused fix/recovery; not ordinary backlog |
| Reproducible functional defect | Assess impact and prioritize targeted correction; regression and safe update/rollback |
| Usability friction or enhancement | Collect evidence in actual use; group/prioritize for later version; avoid speculative rebuild |

Proposed convention after formal V1.0 release: patch for compatible fixes, minor for compatible features, major for breaking changes. Each increment has separate identity and acceptance evidence; never overwrite the frozen original or seed existing data. Follow current authorization and operational gate status in PROJECT.md.

## 5. Outstanding operational follow-ups (not new development work)
IT/Owner confirm actual installed baseline and approved access/data scope; verified startup/restart and data persistence; concurrent workload/F-07; backup and isolated recovery meeting agreed RPO/RTO and rollback; named operating coverage; durable retention. Existing mandatory gate and Pilot requirements remain pending unless supported by evidence; no formal V1.0 release inferred from the owner report. Use one existing evidence matrix; do not create duplicate administrative steps. Existing installed data is preserved.
