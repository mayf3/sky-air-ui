---
name: mayf3-visual-style
description: Extend or review Mayf3 Foundation components, project themes, and Storybook previews using repository tokens, existing behavior adapters, and visual evidence.
---

# Mayf3 Visual Foundation

The shared system defines visual semantics and quality contracts. It does not prescribe one page layout or force every product into the same visual skin. Seaside is the first theme; expressive is an additional theme expression, not a replacement brand.

## Required reading
1. Read the consumer's `visual-system.lock.json` and verify its manifest hashes.
2. Read repository `AGENTS.md`, `docs/design-principles.md`, and `registry/components.json` before adding reusable UI.
3. Read the selected project's existing layout and interaction contracts before changing markup.
4. Use `docs/expressive-showcase.html` for component examples. For Agent product surfaces, read [Agent product components](../../docs/AGENT_PRODUCT_COMPONENTS.md) for API, state, safety and evidence.

## Source of truth
- Use semantic roles such as `--mf-color-surface-canvas`, `--mf-color-text-primary`, and `--mf-color-border-subtle` in reusable components.
- Primitive palette values are implementation inputs; do not reference them directly from product components.
- Use density axes (`compact | comfortable | spacious`) and expression axes (`quiet | neutral | expressive`) at the project/theme boundary.
- Use the chosen theme for the accent palette. Expressive and comfortable describe visual emphasis and density. Sky Precision is an opt-in Sky Blue preview.
- Keep project identity in project themes. Do not introduce one-off visual overrides inside shared components.
- Do not modify a published release in place. Change source, build a new version, verify its manifest, then let each consumer explicitly upgrade.

## Component selection
- Prefer existing foundation components and patterns before adding dependencies.
- Do not hand-roll dialog, menu, tooltip, popover, select, combobox, or focus management.
- Preserve the registered React Aria adapter and its public API for existing Foundation components. Consult the registry when choosing a primitive for a new pattern.
- For cross-framework behavior, evaluate Ark UI. Keep tokens and design decisions framework-neutral.
- Tailwind classes are an implementation detail, never the token source of truth.
- For Agent workspaces, group related rows, activity and tool evidence into readable surfaces. Use the registry to choose patterns and map state to semantic tokens.
- Show public execution phase and progress, named ownership and auditable outcomes. Place risk, consequence and responsible person before high-risk approval controls. Keep a local simulator scoped to its preview.

## Visual quality
- Avoid generic shadcn defaults and decorative card grids. Build hierarchy from typography, spacing, alignment, and surface tone.
- Use **L0** for an understated canvas, **L1** for ordinary controls and surfaces using deliberate edges and short shadows, and **L2** for a few explicit focal points. Skip continuous effects on background and routine components.
- For lighting work, read [Surface and lighting](../../docs/SURFACE_LIGHTING_SYSTEM.md). Compose inward edge light, contact depth and ambient depth with semantic roles. Put mode overrides on the canvas scope that also owns React Aria portals.
- For each L2 effect, record the reading priority it serves, the page's focal budget and its fallback. Retain labels, status, data and actions in the fallback. Prefer static CSS when it serves the purpose.
- Before marking a component Stable, record anatomy, tokens, behavior, states, constraints and evidence. Cover focus and selection independently, plus RTL, disabled behavior and reduced motion.
- Buttons need coherent hover, pressed, focus-visible, disabled, and loading behavior. Inputs need labels, help/error relationships, and clear focus. Status must use text plus color, not color alone.
- Keep content and data visualization colors semantically distinct from application chrome.
- Use logical CSS properties and support long labels, narrow screens, keyboard focus, and reduced motion.

## Validation
- Run the consumer's own build and tests; do not claim these passed unless actually run.
- Inspect desktop 1440px, tablet 768px and mobile 390px, Dark/Light, keyboard states, portal inheritance, RTL and Reduced Motion. For new effects, verify the focal budget and fallback in the browser.
- Report source changes, local preview, visual inspection, CI, and production deployment as separate evidence levels.
