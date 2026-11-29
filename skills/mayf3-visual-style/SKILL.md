# Mayf3 Visual Foundation

The shared system defines visual semantics and quality contracts. It does not prescribe one page layout or force every product into the same visual skin. Seaside is the first theme; expressive is an additional theme expression, not a replacement brand.

## Required reading
1. Read the consumer's `visual-system.lock.json` and verify its manifest hashes.
2. Read repository `AGENTS.md`, `docs/design-principles.md`, and `registry/components.json` before adding reusable UI.
3. Read the selected project's existing layout and interaction contracts before changing markup.
4. Use `docs/expressive-showcase.html` as a component and visual reference only; do not copy its demo workspace layout into unrelated products.

## Source of truth
- Use semantic roles such as `--mf-color-surface-canvas`, `--mf-color-text-primary`, and `--mf-color-border-subtle` in reusable components.
- Primitive palette values are implementation inputs; do not reference them directly from product components.
- Use density axes (`compact | comfortable | spacious`) and expression axes (`quiet | neutral | expressive`) at the project/theme boundary.
- Expressive + comfortable is the showcase baseline: comfortable control sizing, clear content rhythm, teal-led accent, restrained warm secondary accent, and purposeful surface depth.
- Keep project identity in project themes. Do not introduce one-off visual overrides inside shared components.
- Do not modify a published release in place. Change source, build a new version, verify its manifest, then let each consumer explicitly upgrade.

## Component selection
- Prefer existing foundation components and patterns before adding dependencies.
- Do not hand-roll dialog, menu, tooltip, popover, select, combobox, or focus management.
- For React, evaluate Base UI first; use React Aria when collection, internationalization, or accessibility needs justify its model.
- For cross-framework behavior, evaluate Ark UI. Keep tokens and design decisions framework-neutral.
- Tailwind classes are an implementation detail, never the token source of truth.

## Visual quality
- Avoid generic shadcn defaults and decorative card grids. Build hierarchy from typography, spacing, alignment, and surface tone.
- Expressive surfaces may use a subtle tonal gradient or soft elevation when it clarifies a featured region; do not apply gradients, shadows, or glow indiscriminately.
- Buttons need coherent hover, pressed, focus-visible, disabled, and loading behavior. Inputs need labels, help/error relationships, and clear focus. Status must use text plus color, not color alone.
- Keep content and data visualization colors semantically distinct from application chrome.
- Use logical CSS properties and support long labels, narrow screens, keyboard focus, and reduced motion.

## Validation
- Run the consumer's own build and tests; do not claim these passed unless actually run.
- Inspect desktop and 390px layouts, dark/light, all interactive states, and long-content cases.
- Report source changes, local preview, visual inspection, CI, and production deployment as separate evidence levels.

## V3 work

For new pages, workbenches, and whole-page redesigns, use `skills/mayf3-design/SKILL.md` and read `docs/design-philosophy-v3.md`. This file remains the theme/consumer guide for the published 0.1.0 release.
