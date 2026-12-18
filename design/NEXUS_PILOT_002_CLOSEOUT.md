# PROJECT NEXUS Pilot 002 — Final engineering closeout

18 December 2026 · THE NODE OF PDCA · NV-EC01 WP-01 · `pilot/nv-ec01-wp01`

**Owner UAT PASS 7/7. Engineering closeout complete. Ready for an Owner decision on WP-01 acceptance.** Integration requires separate approval.

## Identity and acceptance record

Approved development baseline `db8e99733ddf06e7eed1d26bc9cbb0604ed35260`. B1 `eecdc9f` introduced shared committed Action metrics. `36552d6` rejected malformed saved Action content. `15f7568` withheld stale Overview totals between save acknowledgement and snapshot refresh.

Owner tested **`15f7568fde221c38b2e1ed10df06791978a9e47c`** using synthetic data in interactive Edge inside Windows Sandbox. Source archive SHA-256: `AF10728C4E813292394AFFBF19CD4C141D4074C57DED0F865EBB86076ADA4553`. The subsequent documentation commit records these results. No rebuild or product retest was needed.

The Owner confirmed all seven results in the 18 December closeout instruction. The rows identify the checklist scope; the Owner supplied a collective confirmation. Startup logs establish initial conditions only.

| Owner case | Scope | Owner result |
|---|---|---|
| UAT-01 | Duplicate workspace and node names, correct identity | PASS |
| UAT-02 | Overview totals and status distribution under filtering | PASS |
| UAT-03 | Committed summary and saved snapshot reconciliation | PASS |
| UAT-04 | Completion including 54.5%, 0% and N/A | PASS |
| UAT-05 | Bangkok midnight boundaries, separate clock fixture | PASS |
| UAT-06 | Draft exclusion, autosave and refreshed Overview | PASS |
| UAT-07 | Trash, restore and seven-day purge including expiry fixture | PASS |

Clock and purge evidence used a separate synthetic store. B2 browser evidence covered deliberately delayed state delivery. No independent recording of each Owner interaction was collected.

## Engineering evidence and remaining limits

- Candidate: 14 targeted and 62 applicable regression tests PASS, 0 FAIL. Baseline: 62 applicable regressions PASS. DIRECT-06/07/12 remain **BLOCKED** on both versions: private network interface required.
- B2 verified legacy reads across 11 logical tables, trash visibility, malformed content failure without repair, and integrated Edge behavior. The expanded metrics tests reproduced two failures on B1, one after the first correction and none on the tested candidate.
- Across baseline and candidate HTTP trials, 1,500 measured saves and 360 reads completed, with 1,500 verified receipts and markers, 15 deliberate lock conflicts correctly rejected and zero unexpected errors. Clients shared one Sandbox; physical LAN behavior remains unverified.
- [WP-00 allocation](NEXT_VERSION_WP00.md): WP-01 contributes evidence to AC01-02, AC01-07, AC05-02, AC05-03, AC-S02, AC-S05 and AC-S08. No full AC closure is inferred. All 33 criteria remain mandatory.
- Historical Stage A remains 19 PASS / 2 FAIL / 1 NOT TESTED. A02 PASS in Sandbox only; Q01-B PASS for tested clipboard cases only. **Q01-A Protected Client FAIL** remains an Owner-accepted residual risk limited to WP-01.
- **OPEN:** G-01 provider substitution (continuity FAIL), G-02 provider authorization UNCONFIRMED, G-03 worker technical enforcement UNCONFIRMED. Free provider use remains suspended for project information. No retrospective approval. UAT and closeout used only `openai/gpt-6.3-astra#medium` under separate Owner authorization.

## Preserved B2 engineering baseline

Candidate milliseconds. Store: 50 workspaces × 200 nodes, 20 measured idle samples. HTTP: three trials, 10 editors with zero or four readers, 300 saves per scenario and 120 reads per enabled mode.

| Operation | Median | P95 | Maximum |
|---|---:|---:|---:|
| Store plain search | 11.870 | 13.964 | 15.545 |
| Store metrics search | 24.611 | 28.125 | 28.713 |
| HTTP save, editors only | 70.979 | 127.796 | 177.187 |
| HTTP save, plain readers | 89.383 | 143.199 | 165.949 |
| HTTP save, metrics readers | 105.365 | 158.463 | 168.106 |
| HTTP metrics read | 23.911 | 42.932 | 45.627 |

Adding metrics to concurrent reads increased observed save P95 by 15.264 ms. No SLA or optimization approved.

## Local evidence custody

Under `D:\Nexus-Pilot002\`, the original `archive-index.csv`, `candidate/before.csv` and `candidate/evidence-hashes.csv` were verified against their files. See `candidate/store.csv`, `candidate/http-3runs.csv`, `candidate/traceability.csv`, `qualification/` and `GOVERNANCE-OPEN-20261218.md`. Earlier pending-UAT records retain their historical timestamps and disposition.

`UAT01/closeout/` contains the Owner confirmation, seven results, checklist, startup, boundary, interactive and identity records. Eleven files were hashed and verified before shutdown at 23:48:21 ICT (`UAT01/preclose-hashes.csv`). Sandbox `c2eb8a3e-c987-4e17-b71c-ff1608b87736` was stopped; the 23:48:30 ICT check showed zero instances. All four mapped evidence files matched the saved copies after shutdown. See `UAT01/closed.json`, `closed.txt` and `closure-hashes.csv`. No guest database was exported.

## Integration decision

At closeout, local `main` was 87 commits behind the tested candidate. Only three commits follow the WP-01 baseline. Confirm the intended target and its ancestry before integrating. No remote state was checked. WP-02–05, performance optimization, push, merge, release, deployment and real data remain unauthorized.

Suggested Owner instruction: “Accept NV-EC01 WP-01 at `15f7568fde221c38b2e1ed10df06791978a9e47c` in engineering scope. Authorize Lead-only local integration on a new isolated branch from `db8e99733ddf06e7eed1d26bc9cbb0604ed35260`, fast-forward only through the tested candidate and the reviewed documentation-only closeout. Stop on any unexpected diff or divergence. Report identities and file comparison. Leave main, remotes, governance and all existing holds unchanged.”
