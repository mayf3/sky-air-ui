# V3 system-transfer experiment — results

> **V3.1 addendum (2026-11-29):** this V3.0 pilot is superseded by `docs/experiment-v31.md`. The frozen 5-run/arm rerun scored A (Oil UI + Impeccable) 42.4/45, B (V3.1) 40.6/45, C (old) 37.4/45. V3.1 beats the old foundation but is still behind the third-party method; Gate D remains PARTIAL. Do not cite the V3.0 scores as current.


Status: draft · One pilot page, two runs per arm, anonymous review.

## Setup

- Product: Agent Session Orchestrator first screen.
- Fixture: the same `aso-fixtures.js` for all arms; normal/zero/blocked required.
- Arms:
  - **A — old foundation**: 0.1.0 seaside release + old design principles/skill.
  - **B — third-party**: Oil UI light path/direction/visual language + Impeccable craft floor.
  - **C — V3**: philosophy V3 + archetype A + layout grammar + `mf3-design` modules + V3 foundation.
- Same host model for all runs; two independent runs per arm; no arm saw the reviewed six candidates or another run.
- Outputs: `workbench/public/experiments/arm-{a,b,c}-run-{1,2}.html`.

## Automatic results (real browser, 1440/390)

| Run | Small text <11px (normal/zero/blocked) | Contrast failures (Oil UI) | Console/overflow | Filled buttons | Card-like containers | Page height 1440 |
|---|---|---|---|---|---|---|
| A1 | 104 / 28 / 87 | 0 | 0 / 0 | 1 | 0 | 1298 |
| A2 | 48 / 9 / 42 | 0 | 0 / 0 | 1 | 0 | 1464 |
| B1 | 0 / 0 / 0 | 0 | 0 / 0 | 2 | 0 | 1056 |
| B2 | 0 / 0 / 0 | 4 | 0 / 0 | 2 | 0 | 900 |
| C1 | 0 / 0 / 0 | 0 | 0 / 0 | 1 | 0 | 900 |
| C2 | 0 / 0 / 0 | 0 | 0 / 0 | 1 | 1 | 900 |

- File size: A 64/79 KB, B 71/62 KB, C 97/60 KB. Interaction listeners: 5–14 per file; A/B use native `<dialog>` in at least one run; C uses custom modals.
- **A is the only arm that systematically violates the legibility floor**; both A runs exceed 40 small-text instances in normal, and A1 reaches 104. C is the only arm with zero violations in both runs on all measured checks.
- B2 has four real contrast failures in its dark theme (failure stamp, risk metadata); B1 is clean.
- B has two filled buttons in both runs (competing emphasis); A/C have one.
- A outputs are 1284/1464px tall, C exactly one viewport (900) at 1440; B is 900–969. A provides more information, C/B are more focused.

## Blind review (frozen captures)

Final review: fresh agent, 24 anonymized screenshots, no source or arm names. Full notes and limits: `docs/experiment-review.md`.

| Rank | Output | Arm | Avg / 5 |
|---|---|---|---|
| 1 | Y6 | Third-party run 1 | **4.7** |
| 2 | Y1 | Third-party run 2 | **4.6** |
| 3 | Y2 | V3 run 2 | **4.3** |
| 4 | Y4 | V3 run 1 | **4.1** |
| 5 | Y5 | Old run 2 | **4.0** |
| 6 | Y3 | Old run 1 | **3.8** |

The reviewer reconstructed the three arms from visual language alone (Y1+Y6, Y2+Y4, Y3+Y5), so each system has a recognizable signature across two layouts.

## Observations

- **V3 is consistently better than the old foundation**: 4.3/4.1 vs 4.0/3.8; zero small-text/contrast failures vs 352/182 small-text; one filled button vs one; both old pages were called “portfolio/concept” pages.
- **V3 is not better than the third-party method in this pilot**: 4.7/4.6 vs 4.3/4.1. The third-party win comes from first-screen closure (failure + evidence + source/remote + one action), explicit ordering, and a mobile operation path — not decoration.
- The third-party arm still has 14 contrast failures in one run and two filled buttons in both; V3 is cleaner on enforced checks but weaker on first-screen/mobile closure. This is the exact gap V3.1 must close.
- The old foundation can produce strong typography and a coherent sea/paper identity, but its first screen is a showcase page, and both runs fail the legibility floor.
- Each arm produced two different layouts. The system does not force one template; the visual signature was stable for V3 even when the layout changed.
- Implementation cost was not timed. File size (60–97 KB) and interaction listeners (5–14) are only proxies; V3 run 1 is the largest.

## Gate D verdict

**PARTIAL.**

- V3 fixes the old system’s enforceable failures and beats it in both runs.
- V3 does not beat the third-party method in this pilot; its outputs lost on mobile action, first-screen closure, and an action bar covering content.
- The result was used to add V3.1 rules (mobile action visibility, bar spacing, association on first screen). A rerun is required before claiming the transfer gap is closed.

Not established: general superiority, real-user success, owner preference. Next: repeat on Creator Distribution, more runs, two reviewers, and measure time-to-first-action.