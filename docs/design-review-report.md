# Design review report — V3 candidates

Status: draft · Reviews are independent and blind; the reviewer saw only screenshots and product facts.

## Method

- Two fresh reviewer agents, one per product, no source code or design notes.
- Each received the original baseline plus three anonymized candidates (normal, zero, blocked at 1440; normal at 390).
- Round 1 scored each candidate 1–10 against “the best teams in this category”, listed max 3 issues and 2 strengths, and ranked the three.
- After one refinement round, the same reviewers were asked to verify each top issue and re-score.

## Round 1 (before refinement)

| Product | Candidate | Direction | Object | Action | Total | Main issue |
|---|---|---|---|---|---|---|
| ASO | S1 | Task-first ledger | 4/5 | 4/5 | **7.5** | blocked-state contradictions, narrow evidence area, mobile missing fields |
| ASO | S2 | Inbox-first | 5/5 | 4/5 | **7.0** | mobile action unreachable, zero-state layout flips, blocked state not propagated |
| ASO | S3 | Association-first | 2/5 | 2/5 | **5.5** | three confirm entry points, duplicated pair, blocked actions inconsistent |
| CDW | C1 | Asset-first | 4/5 | 3/5 | **7.0** | 900px blocked clipping, weak evidence type, mobile hides platforms/approval |
| CDW | C2 | Pipeline-first | 3/5 | 3/5 | **5.0** | empty signal matrix; episode/assets/approval degraded; second blocker missing |
| CDW | C3 | Decision-first | 3/5 | 5/5 | **6.5** | zero state dead end; cross-episode/global scope mixed; no full publish matrix |

Reviewer ranking: ASO **S1 > S2 > S3**; CDW **C1 > C3 > C2**.

## Refinement (one round)

ASO:

- S1: association count no longer drops to zero when the bridge disconnects; remote-dependent actions are disabled with a reason while independent Bilibili scan stays available; inspector widened to 420px and context stacked; mobile keeps age, status, nav counts, bridge status; zero state deduplicated.
- S2: action bar fixed to the viewport on mobile; zero-state recent rows carry status; blocked state shows “snapshot” and disables remote-dependent actions; bridge status visible in the list summary.
- S3: confirm disabled when frozen but “暂不关联/归档” remain available; batch shows read-only; the selected pair is removed from “other candidates”; a visible “confirm ≠ send authorization” notice; zero state hides the queue and shows confirmed bindings; scope language fixed.

CDW:

- C1: fixed-height workspace so the approval reason is always visible at 900px; platform strip added before assets; evidence text 12px; terminology unified; zero state keeps authorizer note and actions.
- C2: QA removed from per-platform cells and shown once as a QA band; episode cover + asset count in the lane header; platform blockers listed in the detail; gate dots colored; mobile lanes stack with labels.
- C3: zero state offers “新建内容包 / 查看已发布包”; decisions grouped by “本期 / 跨期与全局”; mobile shows episode context; high-risk decisions get a red edge; zero recent list labeled as history including failure/unknown.

## Round 2 (after refinement)

See `docs/design-review-round2.md` for the reviewer responses and final scores. Round 1 remains in the record; scores are not averaged into a single truth.

## What this does and does not prove

- Proves: independent reviewers can identify concrete gaps and confirm visible fixes.
- Does not prove: real-user task success, long-term satisfaction, or that one direction is universally better.
- Scores are reviewer-specific; compare them only within this report, not across models.
