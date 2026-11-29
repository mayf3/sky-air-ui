# V3 deliverables and gate status

Status: draft for owner acceptance. None of this is a published release or a consumer production upgrade.

## Gate status

| Gate | Status | Evidence | Caveat |
|---|---|---|---|
| **A — Business behavior correct** | **PASS** | Production consumer code untouched; candidates preserve decisions/association/permissions/QA/approval/UNKNOWN/evidence; 50 projection tests; consumer previews are read-only | The candidates are previews, not wired to real backends |
| **B — Design system consistent** | **PASS (preview)** | V3 foundation/tokens hash lock; 60 rendered state pages + 4 viewports + dark + full + approval; 0 detector findings; 0 small-text/contrast/overflow after fixes | V3 is not published; production consumers remain on 0.1.0 |
| **C — Product visual quality** | **PASS (preview)** | Independent blind reviews: ASO 8.0/7.5/6.5, CDW 7.5/6.6/6.4; recommended A for both; clear before/after | Owner acceptance pending; CDW C is a secondary screen, not a main publish screen |
| **D — Aesthetic transfer** | **PARTIAL** | V3 4.3/4.1 > old 4.0/3.8 in the frozen blind review; zero legibility failures vs old 352/182 | Third-party method 4.7/4.6 > V3 in this pilot; V3.1 rules added; rerun required |

## 14 requested deliverables

1. **Two UI repos, real changes, Draft PRs**
   - `mayf3-visual-system` PR #6 — philosophy, archetypes, layout grammar, projection model, skill modules, V3 tokens/foundation, registry, release/consumption spec, research.
   - `mayf3-hybrid-workbench` PR #3 — six candidates, review console, 50 projection tests, experiment outputs, Storybook story.
   - Consumer preview PRs: `agent-session-orchestrator` #1, `creator-distribution-workbench` #1 (launcher only, no production wiring).
2. **Third-party research and real usage evidence**
   - `docs/research/THIRD_PARTY_DESIGN_SYSTEM_RESEARCH.md`, `capability-matrix.json`, `ATTRIBUTION.md`.
   - Oil UI checker run on a real consumer page (82 contrast failures, 4 border-grouping findings); Impeccable detector run on both consumers and all candidates (final 0 findings).
3. **Mayf3 Design Philosophy V3** — `docs/design-philosophy-v3.md`.
4. **Product Archetypes and Layout Grammar** — `docs/product-archetypes.md`, `docs/layout-grammar.md`; A/B validated, C/D research drafts.
5. **Modular agent skill** — `skills/mayf3-design/SKILL.md` + 8 loaded-on-demand modules; PRODUCT/DESIGN templates.
6. **Three interactive candidates per product** — `workbench/public/candidates/aso-{a,b,c}.html`, `cdw-{a,b,c}.html`; normal/zero/busy/blocked/error, light/dark, 1440/1024/768/390, real local interactions.
7. **Before/after real browser screenshots** — `evidence/baseline/` and `evidence/final5|final6/` (states × 2 viewports, 1920/768/390, dark, full page, approval demos). Review console thumbnails: `workbench/public/design-review/evidence/`.
8. **Independent design review and recommendation** — `docs/design-review-report.md`, `docs/design-review-round2.md`. ASO A recommended as the daily desk, B for triage, C for pairing. CDW A recommended as the main release desk, B for process/audit, C for incidents.
9. **Shared capabilities extracted from the pilots** — `docs/layout-grammar.md`, `registry/patterns-v3.json`, `src/v3/`, the decision/QA/UNKNOWN/association patterns in the candidates.
10. **Mathematical model and consistency evidence** — `docs/ui-projection-model.md` (BusinessState → UIProjection, invariants I1–I10), mapped to the existing Lean proofs in both consumers; 50 Playwright projection tests.
11. **Anti-slop detection and exceptions** — HARD/SOFT/REVIEW tiers in `ui-projection-model.md`; `docs/design-exceptions.md`; Impeccable 0 findings; Oil UI checks; exception format.
12. **Agent comparison experiment** — `docs/experiment-results.md`, `docs/experiment-review.md`; outputs in `workbench/public/experiments/`; metrics in `evidence/experiments/metrics.json`; blind review with frozen captures.
13. **Openable local preview**
    - Review console: http://127.0.0.1:6006/design-review/
    - ASO launcher: http://127.0.0.1:18910/preview/design-v3/
    - CDW launcher: http://127.0.0.1:18920/preview/design-v3/
    - Production services 18766/18770 untouched.
14. **Adoption and release plan** — `docs/release-and-consumption-v3.md`: V3 preview → design acceptance → `0.3.0-preview` release with manifest/hash → explicit consumer upgrade; no forced migration; React package remains separate.

## What is not claimed

- V3 is not the best system in the pilot; the third-party method outranked it on first-screen closure and mobile operation.
- The pages are not proven with real users; owner acceptance is pending.
- C and D archetypes are research drafts, not implementations.
- No production deployment, no published V3 package, no global third-party hooks.
