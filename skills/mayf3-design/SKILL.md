---
name: mayf3-design
description: "Mayf3 product design router for coding agents: discover product truth, choose a product archetype, explore substantively different directions, compose a real workbench, verify in a real browser, and extract reusable patterns. Use for new pages/workbenches, whole-page redesigns, feature integration, visual critique, design-system conformance, and pattern extraction. Do not use for copy edits, a named color/spacing tweak, or a change whose method is already fully specified."
---

# Mayf3 Design

This is the short entry. Load only the module the task needs. The single authority for taste and rules is `docs/design-philosophy-v3.md`; this skill routes work and defines evidence. It never copies brand rules into modules.

## Before anything

1. Read the consumer's `PRODUCT.md` and `DESIGN.md` if present. If absent, run `modules/design-discovery.md` first for any new page or redesign.
2. Read the consumer's `visual-system.lock.json` if present; confirm the pinned release. Do not edit published releases.
3. Inspect the current DOM, computed styles, interaction states, and tests. A screenshot alone is not enough.
4. Write the six-line preflight (see philosophy §10). If a line has no concrete choice, the page is not ready.

## Route by task

| Task | Load | Required output |
|---|---|---|
| New product/page/workbench | `design-discovery` → `product-composition` (+ `art-direction` when direction is open) | PRODUCT.md, archetype, 3 directions for major work, real browser evidence |
| Whole-page redesign | `design-discovery` → `art-direction` → `product-composition` | problem/deletion list, 3 substantively different directions, before/after |
| New feature in an existing product | `product-composition` + `design-conformance` | preserved IA, one primary action, states, token/component reuse |
| Local visual polish (one section/component) | `interface-craft` (+ `content-presentation` when enums/errors/evidence are involved) | visible problem → change → before/after; no full direction process |
| Independent visual review | `visual-critique` | scored review, max 5 issues, "保留" line |
| Design-system integration / consumer upgrade | `design-conformance` + `consumer-adoption` | lock, manifest, computed styles, real-API mapping, rollback, version evidence |
| Extract patterns from a real product | `design-extraction` | pattern card, license, isolation test, registry status |
| Verify a built page | `visual-verification` | screenshot matrix, computed evidence, interaction record |

If the task is a named copy/color/spacing change, do it directly; do not run the full process. If the user says “make it better” without naming what, treat it as a design task and run discovery.

## Hard rules (always)

- One primary object and one primary action per view/state. One highest-emphasis button per action scope.
- Zero states collapse; UNKNOWN, unauthorized, error, and blocked are never hidden or shown as success.
- Functional text ≥ 11px; body 14–16px; Chinese body line-height 1.6–1.75.
- No raw hex/arbitrary radius/shadow/z-index in reusable components; semantic tokens only.
- No card-inside-card; no decorative card grids; no hero eyebrow/kicker; no gradient text; no colored glow.
- Do not let platform OAuth/scan/DNS configuration outrank the content object.
- First screen must close on object + state + one safe next action; 390 selected-item primary action must be reachable.
- Fixed action bars reserve safe-area space and never cover the last evidence/consequence line.
- QA missing is UNKNOWN, never pass; only verified readback is published; binding is not send authorization.
- Human UI shows business meaning; raw enums/errors/hashes stay in folded, copyable evidence.
- Shareable editorial/project pages stay Reader-First (compact summary, hero visual, ≤4-col spec); fold >4-col engineering tables, raw repo paths, and audit logs into `<details>` or subpages; never use `display: flex` on mixed inline task items or let `.mf3 a` override inverse CTA text.
- One action scope has one primary action; duplicate new/refresh/navigation entries are removed.
- Desktop decision inspector selects a real handoff/conflict or collapses; it never leaves a large empty panel.
- A selected mobile item keeps its primary action reachable; missing cover must not push QA blockers away.
- Published tokens/components/releases are immutable; create a new version and explicit consumer upgrade.
- A build/typecheck pass is not visual verification. A screenshot is not a review.

## Evidence levels (report separately)

1. **Source change** — files changed, rationale, tokens/components reused or added.
2. **Automated** — build, unit, a11y, token checks, detector results.
3. **Rendered** — real browser screenshots at 1440/1920/768/390, states, dark; computed styles.
4. **Reviewed** — independent critique (or explicitly “self-review only”).
5. **Deployed** — only if actually deployed; never imply it.

## Modules

- `modules/design-discovery.md`
- `modules/art-direction.md`
- `modules/product-composition.md`
- `modules/interface-craft.md`
- `modules/visual-critique.md`
- `modules/content-presentation.md`
- `modules/design-conformance.md`
- `modules/consumer-adoption.md`
- `modules/visual-verification.md`
- `modules/design-extraction.md`

## Output contract

Every design delivery states:

- the task and the six-line preflight;
- the archetype and why;
- what was deleted and why;
- the direction(s) and the difference between them;
- files changed and tokens/components reused;
- state/viewport coverage;
- evidence paths and what was not verified;
- remaining risks and the next decision.

Do not claim “beautiful”, “premium”, or “significantly improved” without an independent review or a side-by-side comparison. Preference is not proof.
