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

## Verification

- Playwright: no duplicate primary actions, no orphan separator, human label present,
  raw value present and copyable, inspector selected/collapsed correctly, mobile action
  reachable, fixed bar clearance, and release switch resets the content pane.
- Check 1440, 1024, 768 and 390; light/dark; normal/zero/busy/blocked/UNKNOWN/error.
