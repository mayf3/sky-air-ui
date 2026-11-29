# Design extraction

Load when a real product/page contains a pattern worth reusing in the shared system. Extraction is not copying a skin.

## 1. Decide what is being extracted

- **Layout grammar**: how the page organizes object, evidence, action, and states.
- **Interaction pattern**: trigger → object change → feedback → next state, including error/empty.
- **Visual device**: type relationship, surface/elevation, a control behavior.
- **Content pattern**: how a domain object is summarized, compared, or evidenced.

Do not extract brand logos, proprietary illustrations, copy, or a whole page composition that only works for that product.

## 2. Evidence

For the source product, capture:

- real screenshot at 1440 and 390 (and the exact state);
- computed styles for the key elements (font, size, line-height, color, background, spacing, radius, shadow);
- DOM structure of the pattern (not the whole app);
- interaction notes (what changes, what feedback, what is disabled and why);
- license/terms of the source; if unclear, do not reuse assets or code.

If you only have a screenshot, you can extract visual relationships, not implementation. Say so.

## 3. Test in isolation

Build the pattern in the workbench with synthetic but realistic content:

- one normal state, one zero, one error/blocked;
- 1440 and 390;
- light/dark if the system supports it;
- keyboard/focus and reduced motion.

A pattern that only works with the source product's exact content is not reusable.

## 4. Generalize

Write a pattern card:

- name and purpose;
- when to use / when not;
- anatomy (regions, slots, states);
- semantic tokens used;
- behavior and accessibility contract;
- responsive behavior;
- anti-patterns;
- evidence links.

Decide registry status: `experimental` until implemented and tested; `preview` for a Storybook-only demo; `stable` only with implementation, tests, and consumer evidence. Never mark planned as delivered.

## 5. Feedback into the system

- If the pattern reveals a missing token, add it to the token source (new version), not as a raw value in a component.
- If the pattern conflicts with the philosophy, fix the philosophy or reject the pattern; do not let a third-party pattern silently redefine the brand.
- Record the source and license in `docs/research/ATTRIBUTION.md`.

## 6. Anti-patterns

- Copying a competitor's page and renaming it.
- Extracting “rounded card + icon + gradient” as a reusable pattern without a task.
- Adding a component for a one-off page.
- Treating a screenshot as proof of behavior.
