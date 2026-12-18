# PROJECT NEXUS Pilot 002 — Lessons learned

18 December 2026 · NV-EC01 WP-01 · [Engineering closeout](NEXUS_PILOT_002_CLOSEOUT.md)

| Observation | Practice for the next approved work |
|---|---|
| Checkpoint handover changed provider even though the model family matched. | Check the exact provider, model, variant and permitted data classes before sharing any context. Stop if authorization is missing. Availability and zero price do not establish consent. |
| Worker history showed compliant file paths and no shell use, but technical restrictions could not be established. | Record observed actions separately from enforced permissions. If confinement is required and cannot be demonstrated, keep work Lead-only. G-01–03 remain open. |
| A missing `sideNote` check survived the initial passing suite. | Compare persisted read validation with the write contract. Reproduce failures against earlier snapshots while preserving the independent oracle. |
| Save acknowledgement could precede the committed snapshot. | Test the interval explicitly with delayed state delivery. Verify draft exclusion, the waiting state and recovery on refresh. |
| An initial save latency spike varied on repeat runs. | Keep raw trials; alternate version order, separate plain and metrics reads, and check receipts and persistence alongside latency. Distinguish client overlap from parallel database writes. |
| A disposable guest loses its state on shutdown. Some live logs remain open for writing. | Capture Owner confirmation separately from startup evidence, verify readable snapshots before stopping the guest, then compare final files after shutdown. |
| Local main included substantially less history than the approved development baseline. | Identify both ends of the intended change range before approval. Keep the tested SHA distinct from later documentation commits. |

These observations carry no new implementation, provider or integration authority.
