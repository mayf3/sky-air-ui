# Content Presentation V3

Status: **preview / V3.1.1 candidate**. This is the shared rule for presenting technical
status in human UI. It does not change backend state, authorization, QA, approval or
readback semantics.

## 1. Three layers

Every technical state gets up to three layers:

| Layer | Purpose | Examples |
|---|---|---|
| 1. Business title | What the user understands immediately | 真人补录待完成；发布服务尚未配置；关联冲突 |
| 2. Consequence + next action | Why it matters and what can happen | QA 未放行，审批不可用；先补传封面；核对只读 |
| 3. Raw evidence | Exact enum, error, hash, request id, timestamp | `OFFICIAL_API_PERMISSION_UNVERIFIED`; `manual_send_required: ...`; SHA-256 |

Layer 3 must remain reachable, copyable and auditable. It may be in `<details>`, a
dialog, a `title`, or the inspector's evidence block. It must not occupy the primary
visual hierarchy.

## 2. Hard rules

- Never delete, rewrite or hide the raw technical value; only change its presentation layer.
- Never translate UNKNOWN into success or “normal”.
- Never translate a policy/security block into “failed, retry”.
- Never translate missing data into “not applicable” unless the backend explicitly says so.
- Never show an unverified/published success as a platform readback.
- Unknown enum values use a generic honest label plus the raw code in evidence; do not
  invent a more optimistic explanation.
- Preserve the exact score/confidence/threshold when humanizing a matcher basis.
- One action scope has one primary action; duplicate refresh/new/navigation entries are removed,
  not merely restyled.

## 3. Responsive state summary

Do not build a single sequence of labels separated by a bare `·` that can wrap with a
trailing separator. Use grouped items and CSS layout; keep the bridge/global state in one
global place, and move the secondary timestamp into a second metadata row.

## 4. State-aware inspector

- On desktop, if there is no handoff decision but there is a real association conflict,
  select the top conflict and show reason/evidence/score/action.
- If there is no actionable item at all, collapse the inspector and let the main area expand.
- On mobile, keep the conflict entry and “核对” action visible, but do not auto-open a
  full-screen drawer.
- Selecting a conflict never confirms it; binding is not send authorization.

## 5. Mobile content priority

When the cover is missing, do not reserve a large placeholder above the QA blockers.
Collapse it to a compact “封面：未提供” and keep QA blockers + the fixed action bar above
the fold. Fixed bars must reserve safe-area + equal content space.

## 6. Asset metadata separation

Render size, bitrate, duration, path and SHA as separate semantic fields. Do not concatenate
them into a text node where a missing whitespace or inline span can produce `192 kbpsSHA ...`.
Hashes may be shortened visually, but full values must be viewable and copyable.

## 7. Main-content scroll reset

On release/episode switch, reset only the main content scroll after the target data renders;
do not reset unrelated sidebars. Test after deep scroll at desktop and mobile.

## 8. Presentation mapping ownership

- Domain mappings (release/platform/QA/task enums) stay in the consumer that owns the state machine.
- Shared mappings are allowed only when both consumers mean the same thing; extract a typed
  map + tests, never copy an untyped drifting table.
- Every mapping has a test: known code → human label; unknown code → generic label + raw
  evidence still present; raw evidence remains copyable.
- Keep raw technical fields in the evidence layer even when a human label is displayed.

## 9. V3.1.1 rules validated in consumers

1. **Human-readable Technical Status** — business label first, raw enum in evidence.
2. **Evidence Layering** — title / consequence / raw evidence, not one flat string.
3. **Contextual Action Deduplication** — no repeated new/refresh/navigation primary action.
4. **Responsive State Summary** — grouped status rows, no orphan separator.
5. **State-aware Inspector Default Selection** — conflict/handoff selected when it exists; collapse when empty.
6. **Mobile Content Priority** — QA decision before large missing-cover placeholder.
7. **Asset Metadata Separation** — size/bitrate/path/hash in stable fields.
8. **Main Content Scroll Reset** — switch resets the content pane after render.
