# V3.1 transfer experiment (fresh-context rerun)

Status: **frozen and reviewed** · Date: 2026-11-29 · This file supersedes the V3.0 pilot ranking for Gate D.

## 1. Why rerun

The V3.0 pilot used six outputs and a provisional capture set; it ranked Oil UI + Impeccable (4.7/4.6) above V3 (4.3/4.1) and old foundation (4.0/3.8). V3.1 added first-screen completion, mobile action closure, state-aware evidence and action-bar safety. The rerun tests whether those rules transfer, not whether V3 can be declared the winner.

## 2. Design

| Item | Value |
|---|---|
| Page | Agent Session Orchestrator daily dispatch desk |
| Fixture | `evidence/experiments-v31/fixture.json` — 3 needs (WAITING_SEND, UNKNOWN, FAILED), 12 confirmed bindings, 4 candidate groups, 1 conflict, 15:58 snapshot at 16:30 |
| Constraints | one self-contained HTML file; no network/npm/external assets; Chinese; functional text ≥11px; 1440×900 + 390×844; no fake success/send |
| Arm A | Oil UI + Impeccable methods (local pinned references) |
| Arm B | Mayf3 V3.1 authority docs + foundation/tokens |
| Arm C | old 0.1.0 foundation + production baseline |
| Runs | 5 independent fresh-context generations per arm = 15 |
| Model | ZCode general-purpose subagent, deepseek-v4.1-flash interface |
| Anonymous order | Python `random.Random(20261129)`; codes E01–E15; mapping kept in `evidence/experiments-v31/reports/mapping.json` |
| Freeze | `prepare_freeze.py` copies only `index.html`, records SHA-256, excludes metadata; reviewers see contact sheets only |
| Reviewers | 2 independent reviewers, same rubric, no group mapping; see `review-rubric.md` |

Prompts and constraints: `evidence/experiments-v31/{constraints.md,group-a.md,group-b.md,group-c.md}`. Raw outputs: `raw/arm-{a,b,c}/run-{1..5}`. Frozen: `frozen/E01..E15`. Screenshots: `shots/`, contact sheets: `contact-sheets/`.

## 3. Automated evidence (before review)

- 15/15 rendered at 1440×900 and 390×844; 0 page horizontal overflow; 0 console/page errors.
- 15/15 had exactly one visible primary-like action at both sizes.
- 1/15 had visible functional text below 11px (E14: 1 desktop, 1 mobile); the other 14 are clean.
- Every page contains the three fixture states, the conflict candidate and the 15:58 snapshot.
- No external HTTP assets; only the SVG namespace string appears.

These are rendering metrics, not aesthetic scores.

## 4. Blind review

Scores are in `evidence/experiments-v31/reports/review-1.json` and `review-2.json`. Group means and variance are computed in `reports/analysis.json`. The mapping is revealed only after both reviews are frozen.

## 5. Result

Two independent reviewers completed 9-criterion scores for all 15 outputs. Summed score range 9–45.

| Arm | Mean /45 | SD | Min–max | Rank |
|---|---:|---:|---:|---:|
| A — Oil UI + Impeccable | **42.4** | 1.74 | 39–45 | 1 |
| B — Mayf3 V3.1 | **40.6** | 2.29 | 36–44 | 2 |
| C — old foundation | **37.4** | 2.54 | 33–40 | 3 |

V3.1 beats the old foundation by **+3.2** points (8.6%) and remains **1.8 points behind** the third-party method. This is a **PARTIAL** transfer result, not a V3.1 win.

Criterion means (both reviewers, 5 runs/arm):

| Criterion | A | B | C |
|---|---:|---:|---:|
| First-screen closure | 5.0 | 5.0 | 5.0 |
| Main object / hierarchy | 5.0 | 4.4 | 3.6 |
| Mobile action reachability | 4.7 | 4.4 | 4.5 |
| Business semantics | 4.9 | **5.0** | 5.0 |
| Evidence / consequence | 4.9 | 4.7 | 4.7 |
| Association context | 4.8 | **5.0** | 4.7 |
| Chinese typography | 4.8 | 4.4 | 3.8 |
| Mobile reorganization | 3.7 | 3.7 | 3.6 |
| Distinctiveness / anti-template | 4.6 | 4.0 | 2.5 |

Best overall was E03 (Arm A, 45/45 by R1; 43 by R2): the rationale and the single action sit on one eyeline, with a guard sentence under the action. R2's best was E12 (Arm A, 45/45). Worst was E10 (Arm C, 33 and 34): a six-metric wall, horizontal-scroll queue and floating action pill covering boundary text.

**What to absorb into V3.1:**
- Put the primary action beside “why now”, then one guard sentence under it (E03).
- Repeat the selected item and state inside the mobile action bar, so the operator cannot act on the wrong item (E11).
- Use E14's bounded footer: secondary actions quiet, one filled primary, and a “only writes locally / never sends again” caption.

**What V3.1 must avoid:**
- A KPI/summary wall above the selected object.
- A 390px horizontal carousel or clipped two-up queue; both reviewers independently flagged it.
- A fixed footer that covers the why-now, boundary, or evidence text.
- Generic dashboard composition; C's distinctiveness 2.5 shows the cost of the old foundation.

No scores were changed after seeing the group labels. Review JSON, totals and variance: `evidence/experiments-v31/reports/review-1.json`, `review-2.json`, `analysis.json`.

## 6. Limitations

- Two reviewers are independent subagents, not human designers; both saw only anonymized contact sheets.
- V3.1 is second, not first; Gate D remains PARTIAL.
- Screenshots are first screens; below-fold interaction is checked separately but not scored by reviewers.
- Six raw runs lacked `meta.json`; the shared prompt/model/constraints and SHA are recorded in `reports/manifest.json`. This does not affect the anonymous visual review. The contingency run `raw/arm-a/run-2b` is not included; the predetermined run-2 is used.
- The fixture is synthetic and clearly labeled; no production action is represented.
