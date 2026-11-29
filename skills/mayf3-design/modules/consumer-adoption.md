# Consumer adoption (V3.1)

Load when applying a V3 direction to a real product with its own API, state machine, permissions, and rollback. This module is about truthful adoption, not restyling.

## 1. First-screen completion

- Write the first-screen sentence: **object · state · next decision**.
- The object, its business state, and the one primary action must be visible at 1440×900 and 390×844 without a long scroll.
- Platform configuration, audit logs, raw JSON, and statistics never outrank the object.
- If the decision is blocked, the first screen says why and offers the safe next action; it does not hide the blocker.

## 2. Mobile action closure

- After selecting an item, the primary action is visible in the first screen or in a persistent bar.
- If no safe action exists, explain why and show the safe alternative (verify, cancel, open evidence); never leave the action area blank.
- Test the selected state, not only the list.

## 3. Action bar safety

- A fixed/sticky bar must reserve `bar height + env(safe-area-inset-bottom) + 12px` in the scroll container.
- Scroll to the bottom and assert the last QA blocker, evidence row, and consequence text are not covered.
- Prefer normal document flow for desktop inspectors; fixed bars are a mobile affordance.
- Do not shrink functional text below 11px to fit the bar.

## 4. Decision inspector

- Order: why now → context → evidence → consequence → one action.
- Long hashes, URLs, and raw error strings wrap with `overflow-wrap:anywhere`; no horizontal scroll.
- Raw packet/events/detail live in an accessible disclosure.
- One primary action per selected item; destructive actions are visually separate and confirmed.

## 5. Content release desk

- The release package is the object; QA, approval, platform readiness, tasks, and readback orbit it.
- QA is a hard gate: `release_eligible === true` only. Missing QA is UNKNOWN, not pass.
- Approval binds release + manifest + platforms + accounts + visibility + time; any change invalidates it.
- Scheduling creates tasks, not publications. Only verified readback may render `PUBLISHED`.
- The matrix is a compact supporting surface; it must not dominate the object or the decision.

## 6. State-aware evidence

For every platform show:

| Field | Missing rendering |
|---|---|
| platform / account | `未取得` |
| task state | `未知` (never success) |
| content ID | `未取得` |
| remote URL | `未取得` |
| readback time | `未回读` |
| actual readback status | `未验证` / `UNKNOWN` |
| evidence source | `无证据文件` |
| content ↔ package association | manifest hash + asset hash, or `未取得` |
| completeness | `缺 n 项`, never blank |

`SUBMITTED`, `UNKNOWN`, and `NEEDS_HUMAN` are not published. A `PUBLISHED` row without a verified flag, remote id/url, and readback time is a defect.

## 7. Consumer visual conformance

- Pin the release lock; verify manifest hashes. Keep a rollback copy of the old entrypoint and assets.
- Use the consumer's real API. If the backend lacks a field, show UNKNOWN; do not fabricate assets, QA, approvals, links, or readback.
- Preserve the business state machine and permission gates; the UI may disable, explain, and route, but never bypass.
- Check light/dark, 1440/390, loading/zero/blocked/UNKNOWN/error, focus, contrast, ≥11px functional text, 16px mobile inputs, and no horizontal page overflow.
- Record exact HEAD/base SHA, preview command, screenshots, and interaction evidence.

## Verification checklist

- [ ] First screen names object, state, and primary action.
- [ ] Selected-item primary action reachable at 390.
- [ ] Fixed bar does not cover the last content line.
- [ ] QA missing ≠ pass; approval disabled with reason.
- [ ] No PUBLISHED without readback; no send from binding.
- [ ] No fixture impersonates the API; rollback exists.
- [ ] 0 console errors, 0 overflow, 0 text <11px, contrast checked.
- [ ] Evidence paths and unfinished items reported truthfully.
