# Interface craft

Load for local polish, component work, or the implementation pass of a page. Not a substitute for composition.

## 1. Type

- Display serif only for low-density/page-level titles; dense work areas use sans headings with weight.
- Define roles once: display, h1, h2, body, meta, label, data. Use no more than two weights per role.
- Body 14–16px, line-height 1.6–1.75; Chinese headings 1.25–1.35; measure 60–72ch.
- Tabular numerals for tables, metrics, durations; proportional numerals for standalone display numbers.
- English/numbers inherit the Chinese family; do not mix a third family casually.
- Mono only for code, IDs, hashes, timestamps, logs. Never for prose, navigation, or buttons.
- No 9–10px functional text. 11px is the absolute floor for labels/meta; body copy never that small.

## 2. Spacing and alignment

- 4px grid; use 4/8/12/16/20/24/32/40/56/72.
- Inside a group 8–12; between groups 24–40; between sections 48–72.
- More space above a heading than below it.
- One spacing value must not come from three nested rules. Parent owns layout gaps; components own internal padding.
- Align to 2–3 vertical anchors; optical alignment beats geometric when icons/asetts look off.

## 3. Surfaces and controls

- Radii: 2 hairline, 4 control, 6 panel, 10 modal. Pills only for small tags/filters, never default buttons.
- One border or one shadow per elevation, not both. No zero-offset colored glow.
- Controls share one grammar: height 32/36/40, 1px border, 4px radius, 500–600 weight, focus ring 2px, pressed feedback.
- Buttons: primary solid (one per action scope), secondary outline, quiet text, danger outline + confirmation. Icon buttons need `aria-label` and tooltip.
- Inputs: label above, 13px; 36–40px height; error text below; focus ring; 16px font on mobile to avoid iOS zoom.
- Disabled must look disabled and explain why when the reason is not obvious.

## 4. Icons and imagery

- One icon family per product; match stroke weight to type weight; 16px in controls, 20px in navigation.
- No emoji/Unicode as a substitute for an icon system.
- Real content (cover, generated result, screenshot, diff) is the key visual; do not replace it with decorative illustration or gradient placeholder.
- Icons with ambiguous meaning need visible text; arrows: `↗` opens external, `→` moves forward in-product.

## 5. Motion

- 120ms hover/press, 180ms expand/toggle, 240ms overlay/modal; ease-out `cubic-bezier(.2,.8,.2,1)`.
- Animate transform/opacity; do not animate layout properties.
- One authored moment per product (approval completes, publish succeeds, task hands off). Everything else quiet.
- Respect `prefers-reduced-motion`; no bounce/elastic easing.
- Motion must express cause/continuity/hierarchy, not decorate every section.

## 6. Browser surfaces

- Theme selection, caret, focus ring, scrollbar, text underline offset, and tabular numerals; these are part of the design.
- Verify keyboard focus on every interactive element; focus must be visible on light and dark.
- Check hover-only affordances have keyboard/touch equivalents.

## 7. Craft checklist

- [ ] No functional text < 11px; body ≥ 14px.
- [ ] Contrast: body 4.5:1, large text 3:1; placeholders also pass.
- [ ] All controls have default/hover/focus/pressed/disabled/loading.
- [ ] Long Chinese labels, mixed English/numbers, and 390px do not overflow or clip.
- [ ] No card-inside-card; no duplicated divider; no decorative side stripe.
- [ ] Numbers/times/IDs formatted per philosophy §6.
- [ ] Reduced motion and keyboard paths work.
- [ ] Sticky/fixed action bars reserve space; no content is clipped behind them at 390 or 1440.
