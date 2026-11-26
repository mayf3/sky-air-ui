---
name: mayf3-visual-style
description: Apply the shared Mayf3 visual foundation to websites and workbenches. Use for semantic tokens, themes, typography, density, controls and cross-project consistency; preserve each product's layout and behavior.
---

# Mayf3 Visual Foundation

The shared system defines visual semantics and quality contracts. It does not prescribe one page layout or force every product into the same visual skin. Seaside is the first theme, not the only permitted expression.

## Required reading
1. Read the consumer's `visual-system.lock.json` and verify its manifest hashes.
2. Read repository `AGENTS.md`, `docs/design-principles.md`, and `registry/components.json` before adding reusable UI.
3. Read the selected project's existing layout and interaction contracts before changing markup.

## Source of truth
- Use semantic roles such as `--mf-color-surface-canvas`, `--mf-color-text-primary`, and `--mf-color-border-subtle` in reusable components.
- Primitive palette values are implementation inputs; do not reference them directly from product components.
- Use density axes (`compact | comfortable | spacious`) and expression axes (`quiet | neutral | expressive`) at the project/theme boundary.
- Keep project identity in project themes. Do not introduce one-off visual overrides inside shared components.
- Do not modify a published release in place. Change source, build a new version, verify its manifest, then let each consumer explicitly upgrade.

## Component selection
- Prefer existing foundation components and patterns before adding dependencies.
- Do not hand-roll dialog, menu, tooltip, popover, select, combobox, or focus management.
- For React, evaluate Base UI first; use React Aria when collection, internationalization, or accessibility needs justify its model.
- For cross-framework behavior, evaluate Ark UI. Keep tokens and design decisions framework-neutral.
- Tailwind classes are an implementation detail, never the token source of truth.

## Visual quality
- Preserve calm, natural, restrained visual rhythm; avoid generic shadcn defaults, card grids used as a substitute for hierarchy, opaque paper slabs over the entire viewport, gratuitous gradients, glass effects, and decorative motion.
- Every element must communicate hierarchy, state, affordance, or meaningful grouping. Remove decoration that serves none of these purposes.
- Use typography, spacing, alignment, and surface tone before adding borders or shadows.
- Keep content and data visualization colors semantically distinct from application chrome.
- Use logical CSS properties and support long labels, narrow screens, keyboard focus, and reduced motion.

## Validation
- Run the consumer's own build and tests; do not claim these passed unless actually run.
- Inspect desktop and 390px layouts, dark/light, all interactive states, and long-content cases.
- Report source changes, local preview, visual inspection, CI, and production deployment as separate evidence levels.
