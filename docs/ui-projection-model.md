# UI Projection Model

Status: **Draft for design acceptance** · Companion to `design-philosophy-v3.md`
Purpose: make the state → UI relationship explicit, connect it to the existing Lean models in the consumer repositories, and define what can and cannot be proved.

---

## 1. Why this model exists

A design system can enforce colors and spacing while still letting a UI lie: an UNKNOWN shown as green, an approve button enabled without authorization, a zero-state fold that hides a high-risk item. Those are **projection** bugs, not styling bugs.

The model is deliberately small. It does not re-describe the business state machines already proved in `agent-session-orchestrator/formal/` and `creator-distribution-workbench/formal/`. It describes how a business state becomes a visible projection.

## 2. Types

```
ProductContext   = { product, page, archetype, userTask, constraints }
BusinessState    = the consumer's existing state type
UserIntent       = { observe, decide, act, recover, audit }
Viewport         = { width, height, input: pointer|keyboard|touch }
UIProjection     = {
  mainObject:  ObjectRef | None,
  groups:      [InfoGroup],
  actions:     [ActionRole],       -- primary | secondary | danger | disabled(reason)
  notices:     [StateNotice],      -- zero | loading | unknown | unauthorized | error | unconfigured | blocked
  regions:     [Region],           -- visible | collapsed | drawer | omitted
  evidencePath:[Route]             -- how omitted technical detail remains reachable
}

π : ProductContext × BusinessState × UserIntent × Viewport → UIProjection
```

`ActionRole` is a **presentation role**, never an authorization source. Authorization is read from `BusinessState`; the projection may only downgrade or disable.

## 3. State truth table (ASO)

| Business state | Authorization | Visible notice | Primary action | Must never show |
|---|---|---|---|---|
| NEEDS_HUMAN (not sent) | owner approved = false | “等待你授权发送” | 授权发送 (enabled) | “已发送” |
| NEEDS_HUMAN (sent) | approved = true | “等待回传” | 确认回传 | “已完成” |
| DELIVERY_QUEUED | approved = true | “回传排队中” | 确认回传 | “已回传” |
| UNKNOWN | any | “未知 · 待核对” | 核对远端 | success color, “已完成” |
| FAILED | any | “失败 · 待决定” | 重试/重新扫码 | auto-retry success |
| association proposed | confirmed = false | “待确认关联” | 确认关联 | “已绑定” |
| association confirmed | confirmed = true | “已绑定” | 解除绑定 (danger) | automatic send |
| bridge disconnected | any | “Bridge 断开” | 恢复连接 | hiding existing bindings |

## 4. State truth table (CDW)

| Business state | Approval | Readback | Visible | Publish enabled | Must never show |
|---|---|---|---|---|---|
| QA blocked | any | any | “QA 未通过” | **false** | “可审批/可发布” |
| QA missing / no `release_eligible` | any | any | “QA 未签收 · 未知” | **false** | “QA 通过”, “无需 QA” |
| approval invalid (manifest/revoked) | invalid | any | “批准失效 · 需重批” | false | “已批准”, “可排期” |
| previewReady | none | none | “待审批” | false (approval first) | “已批准” |
| approved | present | none | “已批准” | schedule only | “已发布” |
| queued | present | none | “排队中” | run only | “已发布” |
| submitted | present | none | “已提交 · 未验证” | false | green success |
| verifying | present | none | “回读中” | false | “已发布” |
| published | present | **verified + remote id** | “已发布 · 有回读” | false | publish without evidence |
| unknown | present | none | “未知 · 待核对” | false | “已发布” |
| failed | present | none | “失败 · 原因” | retry only | automatic success |
| blockedAuth / blockedLicense | any | any | “需要授权/许可” | false | hiding the blocker |

## 5. Invariants

| # | Invariant | Formalizable? | Enforcement | Evidence |
|---|---|---|---|---|
| I1 | No executable approve/publish without authorization | Yes | existing Lean: `AuthorizationSafety`, `Distribution.schedule_requires_approval`; UI: disabled state + reason | Playwright: enabled primary approve/publish implies fixture authorization |
| I2 | UNKNOWN never maps to normal/success/completed | Yes | `Distribution.unknown_cannot_publish_directly`, `published_implies_verified`; UI: unknown tag + no success class | Playwright: unknown fixtures contain no `.success` on status nodes; screenshot |
| I3 | A pending high-risk item is never lost by zero compression | Yes (state predicate) | projection: `zero` only when `pendingRisk = 0`; UI zero block includes risk count | Playwright: zero fixtures have 0 high-risk; blocked fixtures keep the item |
| I4 | Business incomplete is never marked complete by display progress | Yes | `published_implies_verified`; UI: progress ≠ completion, submit ≠ publish | Playwright: submitted/unknown never use `published` label |
| I5 | Omitted technical detail remains reachable by a legal path | Yes (reachability) | `<details>`, dialogs, inspector; no `display:none` on the only path | Playwright: details/evidence control exists in every candidate |
| I6 | A published design-system version is immutable | Yes (hash) | manifest + lock + build/sync scripts refuse overwrite | release tests; hash comparison |
| I7 | One main object and one primary action per view/scope | Soft/structural | composition rules; 480px test | manual review + primary-button count test |
| I8 | Functional text is readable (≥11px, contrast ≥4.5) | Yes (computed) | foundation + craft rules | Oil UI/Playwright computed checks |
| I9 | Raw IDs/timestamps/enums are not shown in lists | Yes (regex + context) | three-layer identifier rule | detector + review |
| I10 | Design evidence corresponds to the rendered version | Process | evidence naming + commit/version | artifact manifest |
| I11 | First-screen completion: object, business state and primary action are visible without a long scroll | Yes (geometry) | layout grammar; 1440/390 screenshot | Playwright bounding boxes: primary action bottom ≤ viewport or inside fixed bar |
| I12 | Mobile action closure: after selecting an item, the primary action is reachable; fixed bar reserves safe space | Yes (geometry) | `.mobile-actionbar` / inspector actions + bottom padding | last content bottom ≤ bar top when scrolled; primary visible in 390×844 |
| I13 | Association visibility: home shows at least one confirmed binding or candidate with state/confidence, but binding never authorizes send | Partly (predicate) | ASO `BindingModel`; home context; send still separate | candidate/binding present in DOM; send button absent on binding-only item |
| I14 | State-aware evidence: published implies remote id/url + readback time + verified flag + evidence source; missing fields are UNKNOWN | Yes | `Distribution.published_implies_verified`, `published_implies_remote`; UI evidence table | Playwright: every PUBLISHED row has 5/5; missing row shows 未取得 |
| I15 | QA hard gate: approval is disabled unless `release_eligible === true`; missing QA is UNKNOWN | Yes | `schedule` QA check; UI approval guard | Playwright: blocked/missing QA = no enabled approval; direct approve call rejected/blocked in UI |
| I16 | Consumer conformance: lock/manifest verified; real API not fixtures; rollback copy retained | Yes (hash/path) | sync lock; branch/base check; API calls | lock hash match; `index.legacy.*` exists; network log shows `/api/*` |

### What is **not** proved

- The page is beautiful, the brand expression is excellent, or one direction is better than another.
- A human will prefer a layout.
- Liveness (a task eventually completes) or platform-side exactly-once delivery.
- Multi-worker concurrency; conversation content correctness.

These require independent visual review, task-based user testing, and the owner's acceptance. Do not dress them as Lean/CI results.

## 6. Reuse of existing consumer models

**ASO** (`agent-session-orchestrator/formal/`):

- `HandoffModel` — terminal states, no auto-resend, ACK/DELIVERED predecessors.
- `AuthorizationSafety` — a remote reply cannot approve, change owner, or enable delivery.
- `DeliverySafety` — no resend from sent/waiting/captured/unknown.
- `BindingModel` — unconfirmed binding cannot create a handoff; handoff freezes binding version/target; tab id alone is not a conversation.
- `RoutingSafety` / `SessionOwnership` — delivery only to the owning source.

The UI projection must not add a path that contradicts these. For example, the “确认关联” action may only create a binding when the underlying state allows it; the UI never treats “确认关联” as send authorization.

**Creator** (`creator-distribution-workbench/formal/Distribution/Basic.lean`):

- `published_implies_verified`, `published_implies_remote`.
- `unknown_cannot_publish_directly`.
- `schedule_requires_approval`, `no_publish_from_queued`.
- `register_existing_not_duplicated`.
- `changed_content_invalidates` (approval binds release/manifest/payload).

The UI’s disabled state and labels are a projection of these; they must not invent a bypass.

## 7. Implementation mapping

| Layer | Artifact |
|---|---|
| Spec | this document + `design-philosophy-v3.md` |
| Model | consumer Lean files (above) + the projection types |
| Proof/check | Lean theorems for business invariants; Playwright tests for projection invariants |
| Code | `workbench/public/v3/*` foundation; candidate pages; consumer preview routes |
| Runtime evidence | `evidence/final/**` screenshots + computed checks + detector JSON |
| Acceptance | four gates; independent review; owner sign-off |

## 8. Detection rule tiers

### HARD (CI/blocking)

- Approve/publish enabled without authorization or QA.
- QA missing treated as pass, or approval valid after manifest change.
- UNKNOWN/unauthorized/error rendered with success semantics or hidden.
- Mobile primary action only reachable after long scroll; fixed bar covers last content.
- Evidence omits remote id/readback time/source and still claims published.
- Consumer imports fixtures or hardcoded success where real API is required.
- Functional text <11px; contrast <4.5:1; mobile input <16px.
- Horizontal overflow at a supported viewport.
- Raw release overwritten; lock/manifest mismatch.
- Component exposes raw hex/radius/shadow instead of semantic tokens.
- Complex widget reimplemented without an accessible primitive.

### SOFT (warning, reviewed)

- More than one primary button in a scope.
- Zero-value KPI wall; fixed-height empty region.
- Nested cards; card grid used as page structure.
- Kicker/eyebrow above every heading; decorative numbering.
- More than three hues; more than one atmosphere surface.
- Too many 11–12px labels; weak hierarchy.
- Mixed motion durations/easings; animation without purpose.

### REVIEW (human/agent judgment)

- Is the main object the right object?
- Is the composition distinctive and appropriate?
- Does the page still work if the product name changes?
- Is the density right for the task?
- Is the brand expression credible?
- Is the direction different enough from the alternatives?

## 9. Exceptions

Any exception is recorded in `docs/design-exceptions.md` with page, rule, reason, evidence, reviewer, scope, expiry. HARD invariants I1–I5 cannot be exempted by visual preference. A repeated SOFT exception across products triggers a system-rule review, not more exceptions.
