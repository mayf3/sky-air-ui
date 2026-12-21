# Content presentation

Load when a product shows enum values, matcher output, errors, hashes, approvals, QA or
release evidence. The authority is `docs/content-presentation-v3.md`.

## Three layers

1. Business title the user can decide on.
2. Consequence and next action.
3. Raw enum/error/hash/request id/timestamp in folded, copyable evidence.

Never remove the third layer. Never promote raw technical strings into the main visual
hierarchy when a human label exists.

## Rules

- Known status: human label + consequence. Unknown status: generic honest label + raw code.
- Preserve exact scores/confidence/thresholds; only translate the matcher's debug phrasing.
- UNKNOWN is never normal/success; policy block is never ordinary failure/retry.
- One action scope: one primary action. Remove duplicate new/refresh/navigation controls.
- A global state (Bridge, connection) has one global display location and one metadata detail.
- Desktop inspector auto-selects the top decision or conflict; collapses when neither exists.
- Mobile keeps the conflict/action entry visible without auto-opening a full-screen drawer.
- Missing cover must not push QA blockers below the first screen; use a compact missing state.
- Size/bitrate/duration/path/SHA are separate fields; SHA may be shortened but must be copyable.
- Reset only the main content scroll after an episode switch and after data render.
- No optimistic translation, no fabricated readback, no QA/approval bypass.

## Shareable editorial & project pages (Reader-First vs. Maker/Audit)

When a page is meant to be shared with outside readers (project showcase, tutorial landing page, case study), separate human-readable storytelling from maker/audit engineering details into two layers:

1. **Reader-First surface (default visible)** — 1-sentence value summary, 1 hero visual, a compact spec table (≤ 4 columns, ≤ 4–6 rows), and ≤ 3 highlight bullets or a short step list. Sidebar metadata fields (such as budget, duration, or status) stay scannable (≤ 40 characters; never multi-line parameter dumps).
2. **Maker/Audit layer (folded or subpage)** — Engineering cutaways, > 4-column parameter tables, multi-decimal print/build logs, raw repository paths (`source-data/...`), and troubleshooting matrices belong inside `<details class="mf3-disclosure">` or dedicated workflow/evidence subpages.

Never delete engineering provenance; fold it so the first screen stays calm and scannable while makers can still expand every parameter.

## Verification

- Playwright: no duplicate primary actions, no orphan separator, human label present,
  raw value present and copyable, inspector selected/collapsed correctly, mobile action
  reachable, fixed bar clearance, and release switch resets the content pane.
- Editorial prose: zero horizontal page overflow at 1440 and 390, table cells ≥ 65px wide on 390,
  anchor primary CTA text color distinct from background (WCAG ≥ 4.5:1), and task-list items use block flow.
- Check 1440, 1024, 768 and 390; light/dark; normal/zero/busy/blocked/UNKNOWN/error.
