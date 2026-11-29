# System transfer experiment — V3

Status: draft · Results pending generation + blind review.

## Question

Does the V3 system make a *different* coding agent produce a better first screen than (A) the old Mayf3 foundation or (B) a third-party design skill, holding the model, brief, data, and constraints constant?

This is a small, controlled experiment. It is not a benchmark and does not establish general superiority.

## Design

- **Task**: Agent Session Orchestrator first screen, real business fixture, normal/zero/blocked states, local interactions.
- **Arms**:
  - **A — old foundation**: `mayf3-visual-system` 0.1.0 release skill + seaside CSS + design principles.
  - **B — third-party method**: Oil UI light path/direction/visual-language + Impeccable craft floor; no Mayf3 CSS.
  - **C — V3**: philosophy V3 + archetype A + layout grammar + `mf3-design` modules + V3 foundation CSS.
- **Runs**: two independent generations per arm, same prompt, same fixture; agents told not to read other runs or the six reviewed candidates.
- **Model**: same host model for all arms/runs (recorded in the run log; no per-arm model switching).
- **Timebox**: same brief; agents self-report what they did not implement.

## Measurements

### Automatic

- HTTP status, console errors, horizontal overflow (1440/390).
- Functional text `< 11px`, contrast failures, mobile input zoom.
- Filled-button count, card-like container count, heading count, page height.
- Zero-state empty-block heuristic, raw UUID/ISO in body text.
- Impeccable detector findings.
- Oil UI screenshot checker findings.

### Independent review

A fresh reviewer receives the six outputs anonymized and shuffled, plus the same product facts. It scores:

- main object clarity;
- primary action clarity;
- density;
- zero-state bloat;
- card/button competition;
- visual quality/brand;
- Chinese typography;
- task completion efficiency;
- implementation cost/rework (from the output's complexity/states);
- system consistency (tokens/components/theme);
- stability across the two runs.

Scores are recorded separately; no single composite truth. Owner acceptance is a separate gate and is **not** claimed by this experiment.

## Fairness controls

- Same brief, fixture, viewport, state list, and output contract.
- No arm sees the reviewed six candidates or another arm's output.
- Arm C may use V3 CSS; arms A/B may use their own CSS. This is the variable under test, not a confound.
- The fixture/helper JS (`aso-fixtures.js`, `app.js`) is shared data plumbing; visual decisions remain the arm's.
- The reviewer does not know which arm produced which output.

## Expected failure modes

- Arm A may produce a seaside-skinned generic dashboard (the known failure).
- Arm B may produce a tasteful but generic marketing-style or over-decorated page; Oil UI's open-source version is thin on workbench layouts.
- Arm C may still fail if the agent ignores the archetype/state rules; the test measures the system's reliability, not its documentation.

## Outputs

- `workbench/public/experiments/arm-{a,b,c}-run-{1,2}.html`
- `evidence/experiments/metrics.json`
- `evidence/experiments/shots/**`
- `evidence/experiments/review.md`

The final report states the observed differences, the cost, and whether V3 should be adopted, revised, or rejected for this class of work.
