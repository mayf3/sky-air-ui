# Design discovery

Load for a new page/workbench, a whole-page redesign, or when `PRODUCT.md` is missing. Skip for a named local change.

## 1. Product facts (not features)

Write these, citing evidence (code, data model, real usage, screenshots):

- Who uses this, on what device, in what situation.
- The decision/task they come to do, in their words.
- The business objects involved, which one is the main object.
- The real states each object can be in, including UNKNOWN, unauthorized, error, empty, blocked.
- What the product must never do (publish without evidence, hide a blocker, etc.).
- Existing constraints: stack, tokens, components, auth, routes, performance.

Record in `PRODUCT.md` using `templates/PRODUCT.md`. Do not invent users, claims, or metrics.

## 2. Current page audit

For each page in scope:

1. Capture the current page at 1440 and 390, light and dark if available.
2. List every visible region and what task it serves.
3. Mark: primary object, primary action, competing actions, zero-value blocks, raw technical identifiers, nested cards, platform/config blocks outranking content.
4. Write a **deletion list**: what should disappear or collapse, and where its information moves.
5. List capabilities that must survive (routes, actions, permissions, evidence, state semantics).

`docs/design-philosophy-v3.md` §11 has the known anti-patterns; do not repeat them.

## 3. Archetype routing

Ask in order (first yes wins), per page not per product:

1. Mostly deciding, assigning, recovering, confirming? → **A Decision & Orchestration**
2. Mostly moving one content object through stages/gates? → **B Content Production & Distribution**
3. Mostly reading, researching, connecting ideas? → **C Editorial Knowledge & Learning**
4. Mostly manipulating an object on a canvas? → **D Creative Canvas & Engineering Lab**

Read `docs/product-archetypes.md` for the chosen archetype's tasks, focus, navigation, states, and responsive behavior. If a page mixes archetypes, split it into views; do not blend all layouts into one.

## 4. Task statement and preflight

Write the one-sentence task and the six-line preflight from philosophy §10. If the user's request is vague (“make it premium”), translate it into observable decisions (type contrast, spacing, palette count, elevation levels, motion budget) before proceeding.

## 5. Deliverable

- `PRODUCT.md` (facts, users, tasks, states, constraints, evidence).
- Page inventory with archetype per page.
- Deletion list and capability-preservation list.
- Preflight.
- Baseline screenshots and computed evidence paths.
- Open questions that materially change the design (ask once, not repeatedly).

Do not start visual exploration before the main object and primary action are explicit.
