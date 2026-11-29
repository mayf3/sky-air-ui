# Design review — round 2 (after refinement)

Reviewers saw the refined screenshots only (final2), compared against their own round-1 findings. Scores are theirs and are not averaged into a single truth.

## ASO

### S1 — 8.0 / 10 (was 7.5)

- **Blocked-state contradiction: partial.** Association count no longer drops to zero; the independent Bilibili scan is explained. But the banner says existing sessions/bindings are unaffected while “进行中 3→1 / 需要你 4→2”; disappearing items are not explained. The explanation line is compressed into a narrow action-bar cell.
- **Evidence width: resolved.** Inspector widened, source/remote stacked; IDs no longer break. Text is readable but still at the lower bound (12–13px).
- **Mobile fields: partial.** Nav counts and age/owner restored; no orphan separators. Bridge status is still absent at 390.
- **Keep:** daily decision desk + evidence panel + in-progress work on one screen.
- **No hard blocker.** Top issues: blocked count semantics; mobile/connection status.

### S2 — 7.5 / 10 (was 7.0)

- **Mobile action: resolved.** Fixed bottom action bar; Bridge label restored.
- **Zero-state layout: partial.** Recent statuses restored, but the left column is blank and search/filters move to the middle; the spatial model changes.
- **Blocked propagation: partial.** Snapshot label and localized token wording added; no current time reference, and the primary scan action still lacks a relation to the disconnect.
- **Keep:** single-item case file, responsibility/risk metadata, J/K/A keyboard flow.
- **One safety-related blocker:** evidence age cannot be judged without a current time.

### S3 — 6.5 / 10 (was 5.5)

- **Blocked actions: resolved.** Confirm disabled, reject/archive remain available, queue read-only, batch dimmed.
- **Duplicate pair: resolved.** Selected pair removed from “other candidates”.
- **Key notice hierarchy: partial.** “Confirm ≠ send authorization” is closer to the actions but still 12px gray; on mobile it is below the fold and the actions are not in the first screen.
- **Keep:** local/remote/confidence/checklist/read-only boundary language.
- **Two blockers:** batch confirmation lacks scope/threshold visibility; mobile has no first-screen action.

Ranking unchanged: **S1 > S2 > S3**.

## CDW

### C1 — 7.5 / 10 (was 7.0)

- **900px clipping: resolved.** Approval reason and footer fully visible.
- **Evidence layer: partial.** Platform summary row added; Bilibili wording localized. “Last readback” is still 11px gray, “evidence” is an unstyled link, and the first screen still has no recent publish/readback summary.
- **Mobile platforms: not resolved in final2.** The summary row and matrix are below the first screen; approval is not visible.
- **Keep:** the only candidate that works as the main per-episode release screen.
- Remaining: evidence readability, mobile platform/approval view, “审批并排期/排程” wording.

### C2 — 6.6 / 10 (was 5.0)

- **Empty signals/repeated QA: partial.** QA column removed and shown once; platform blockers listed. About 20 “—” remain; Douyin has no state in this view.
- **Main object/asset: partial.** Cover, asset count, and QA band added; six asset details still require “content package”.
- **Final action/second blocker: partial.** Bilibili moved into platform blockers; approval still has no control/disabled state.
- **Keep:** usable release operations/audit board; mobile lanes no longer clip.

### C3 — 6.4 / 10 (was 6.5)

- **Main-screen completeness: not resolved.** Still decision queue + 4-platform summary; no approval control or per-platform readback.
- **Zero dead end: resolved.** “New package / View published” actions added.
- **Scope/blocked: partial.** Scope chips and “本期” group added; duplicate “跨期与全局” label; blocked differs only by the banner.
- **Keep:** best incident/blocked-handling screen; four-part decision explanation.
- Remaining: completeness as a main publish screen; scope label duplication.

Ranking changed: **C1 > C2 > C3** (round 1: C1 > C3 > C2), because C2 now answers episode/assets/QA/platform/task in one screen while C3 still lacks the publish matrix and approval.

## Cross-cutting finding

All twelve screenshots show approval as disabled or textual; none shows the approval phrase input. This is a **screenshot coverage gap**, not a product gap: the approval flow is implemented and Playwright-tested (`cdw-a` / `cdw-c`). A dedicated `approval=1` demo and screenshots were added after this review.

## What remains unproven

- Real-user task success and long-term preference.
- That a reviewer's score transfers to the owner's taste.
- That the refined screens are better for every state; only the reviewed states were re-shot.
