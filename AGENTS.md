# UI Foundation Agent Contract

## V3 design intelligence (new work)

For new pages, workbenches, and whole-page redesigns, also read:

1. `docs/design-philosophy-v3.md` — the authoritative design philosophy for new work.
2. `docs/product-archetypes.md` — A/B/C/D cognitive archetypes and routing.
3. `docs/layout-grammar.md` — spatial language and token mapping.
4. `skills/mayf3-design/SKILL.md` — task router; load only the module the task needs.

The rules in this file remain the repository contract. V3 does not modify the published 0.1.0 release or the historical `docs/design-principles.md`.

Before editing UI:
1. Read this file, `docs/design-principles.md`, `docs/agent-contract.md`, and `registry/components.json`.
2. Inspect the consumer's current DOM, styles, layout, interaction states, and tests. Do not infer from screenshots alone.
3. Reuse an existing component/pattern; explain why a new abstraction is necessary.
4. Use semantic tokens. No raw hex, arbitrary radius, shadow, spacing, or z-index in reusable components.
5. Do not reimplement complex accessible widgets; use an approved primitive adapter.
6. Preserve product information architecture, content, routes, and behavior unless the task explicitly changes them.
7. Never silently change a published release. Create a new immutable version and explicit consumer upgrade.
8. Avoid generic shadcn appearance, decorative card grids, gratuitous gradients/glass/shadows, and motion without a comprehension purpose.
9. Use logical properties; test long text, narrow viewport, keyboard focus, and reduced motion.
10. Do not claim visual verification from typecheck/build alone.

Required report:
- files changed and design rationale;
- token/component/pattern reused or added;
- build, unit, accessibility, and screenshot test results (mark not run);
- desktop/mobile visual diff and known limitations;
- whether consumer upgrade or production deployment occurred.

## Development Governance (2.0.0-rc.12)

Read `.agents/README.md` for the vendored development governance rules, Spec lifecycle, model-guided practice, and repository quality baseline (`REPOSITORY_QUALITY_V1`). Verify lock integrity with `python3 .agents/tools/verify_governance.py --target .`.
