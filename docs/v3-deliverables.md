# V3 deliverables and gate status

Status: draft for owner acceptance. None of this is a published release or a consumer production upgrade.

## Gate status

| Gate | Status | Evidence | Caveat |
|---|---|---|---|
| **A — Business behavior correct** | **PASS (preview + experimental consumer branches)** | Candidates preserve decisions/association/permissions/QA/approval/UNKNOWN/evidence; 60 projection tests; ASO/CDW adoption branches call real APIs; no state-machine rewrite; QA gate/approval phrase/UNKNOWN/readback preserved | Branches are not merged/deployed; failure UI is exercised on isolated API state; no real publish/send was triggered |
| **B — Design system consistent** | **PASS (preview)** | V3.1 foundation/tokens lock `3.1.0-draft`; 60 projection tests; 0 Impeccable findings on CDW URL and ASO static files; 0 small-text/contrast/overflow after fixes; consumer lock checks pass | V3.1 is not published; production consumers remain on 0.1.0 |
| **C — Product visual quality** | **PASS (preview)** | Independent blind reviews: ASO 8.0/7.5/6.5, CDW 7.5/6.6/6.4; A recommended for both; first-screen/mobile/evidence rules implemented in consumers | Owner acceptance pending; CDW evidence table has no real PUBLISHED row; 768 layout still uses a nested matrix |
| **D — Aesthetic transfer** | **PARTIAL** | Frozen 5-run/arm rerun, 2 blind reviewers: A (Oil+Impeccable) **42.4/45**, B (V3.1) **40.6/45**, C (old) **37.4/45**. V3.1 beats old by +3.2 (8.6%) and remains 1.8 behind the third-party method. V3.1 wins semantics/association (5.0) and first-screen closure (5.0); loses object hierarchy (4.4 vs 5.0), typography (4.4 vs 4.8) and distinctiveness (4.0 vs 4.6) | Transfer is partial, not a V3.1 win. Adopt E03 rationale/action pairing, E11 mobile bar context, E14 bounded footer; avoid KPI walls and clipped 390 queues. See `docs/experiment-v31.md` |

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
5. **Modular agent skill** — `skills/mayf3-design/SKILL.md` + 9 loaded-on-demand modules (including `consumer-adoption.md`); PRODUCT/DESIGN templates.
6. **Three interactive candidates per product** — `workbench/public/candidates/aso-{a,b,c}.html`, `cdw-{a,b,c}.html`; normal/zero/busy/blocked/error, light/dark, 1440/1024/768/390, real local interactions.
7. **Before/after real browser screenshots** — `evidence/baseline/` and `evidence/final5|final6/` (states × 2 viewports, 1920/768/390, dark, full page, approval demos). Review console thumbnails: `workbench/public/design-review/evidence/`.
8. **Independent design review and recommendation** — `docs/design-review-report.md`, `docs/design-review-round2.md`. ASO A recommended as the daily desk, B for triage, C for pairing. CDW A recommended as the main release desk, B for process/audit, C for incidents.
9. **Shared capabilities extracted from the pilots** — `docs/layout-grammar.md`, `registry/patterns-v3.json`, `src/v3/`, the decision/QA/UNKNOWN/association patterns in the candidates.
10. **Mathematical model and consistency evidence** — `docs/ui-projection-model.md` (BusinessState → UIProjection, invariants I1–I16), mapped to the existing Lean proofs in both consumers; 60 Playwright projection tests.
11. **Anti-slop detection and exceptions** — HARD/SOFT/REVIEW tiers in `ui-projection-model.md`; `docs/design-exceptions.md`; Impeccable 0 findings; Oil UI checks; exception format.
12. **Agent comparison experiment** — `docs/experiment-results.md`, `docs/experiment-review.md`; outputs in `workbench/public/experiments/`; metrics in `evidence/experiments/metrics.json`; blind review with frozen captures.
13. **Openable local preview**
    - Review console: http://127.0.0.1:6006/design-review/
    - ASO real-API preview (isolated state): http://127.0.0.1:18871/ (clean) and http://127.0.0.1:18868/ (failure-state copy)
    - CDW real-API preview (isolated state): http://127.0.0.1:18888/ (production copy), http://127.0.0.1:18890/ (zero), http://127.0.0.1:18889/ (QA-pass test-only)
    - Production services 18766/18770 untouched.
14. **Adoption and release plan** — `docs/release-and-consumption-v3.md`: V3 preview → design acceptance → `0.3.0-preview` release with manifest/hash → explicit consumer upgrade; no forced migration; React package remains separate.

## What is not claimed

- V3 is not the best system in the pilot; the third-party method outranked it on first-screen closure and mobile operation.
- The pages are not proven with real users; owner acceptance is pending.
- C and D archetypes are research drafts, not implementations.
- No production deployment, no published V3 package, no global third-party hooks.
- V3.1 consumer adoption is experimental; it is not merged and not deployed. The transfer rerun is complete and scored; Gate D is PARTIAL (A 42.4 > B 40.6 > C 37.4).
