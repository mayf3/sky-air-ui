# Visual verification

Load before claiming a design is done, or when validating a candidate. This module defines evidence, not taste.

## 1. Required render matrix

| Dimension | Minimum |
|---|---|
| Viewports | 1440×900, 1920×1080, 768×1024, 390×844 |
| Themes | light; dark if shipped |
| States | normal, zero, busy, blocked, error (and loading/unauthorized if present) |
| Page | full page for long pages; first screen at 100% |
| Key area | original-size crop of the primary action/object when text/detail matters |
| Interaction | real clicks through the main path; save/refresh/read-back and one failure path when the UI persists data |

Screenshots must come from a real browser rendering the current source. A design file, a static mock, or a build log is not render evidence.

## 2. Automated checks (run, then read)

- Console errors, failed requests, broken images.
- Horizontal overflow at every viewport (page width > viewport is a failure; an intentionally scrollable table must be inside a scroll container).
- Table cell anti-squish on 390px: no rendered `td`/`th` narrower than 65px on multi-column tables (prevents single-character vertical columns).
- Anchor CTA contrast guard: `<a class="mf3-btn-primary">` (and consumer primary CTA links) must preserve inverse text color distinct from its fill (`color !== backgroundColor`, contrast ≥ 4.5:1) and never be overridden by generic `.mf3 a` link styles.
- Inline prose/task-list flow: checklist/task items containing mixed text, `<strong>`, `<code>`, and badges must use `display: block` (never `display: flex`, which crushes inline runs into narrow columns).
- Text contrast: body/labels ≥ 4.5:1, large text ≥ 3:1, placeholders included.
- Functional text ≥ 11px; mobile inputs ≥ 16px (avoid iOS zoom).
- Tap targets ≥ 40px for primary controls on touch.
- Focus visible on all interactive elements; keyboard path through the main action.
- `prefers-reduced-motion`: transitions/animations disabled.
- No unresolved placeholders, lorem ipsum, raw UUID/ISO/hash/English enums in lists.

## 3. Manual checks (must look, not just run)

- 480px squint: main object and primary action identifiable in three seconds.
- Long Chinese title, 2–3 line paragraph, mixed English/numbers, 390px no clipping/overlap/widow characters.
- Zero state: no fixed-height empty region; one fact + one action.
- 390 first screen: the primary action is visible or in a fixed bar; the bar does not cover the last line of the inspector/timeline/evidence.
- Association: if it is a core task, at least one candidate/binding and its confidence/state are visible without opening a secondary page.
- Release evidence: each platform row has content ID/URL, readback time, actual readback status, source, asset/package association, and completeness; missing values are `未取得/UNKNOWN`, not blanks.
- QA: missing `release_eligible` is UNKNOWN and approval is disabled with a reason.
- Fixed bar: scroll to the bottom; the last QA blocker/evidence row is fully above the bar; safe-area padding is present.
- Mobile selected item: primary action is visible at 390 without scrolling past the consequence text.
- Blocked/error: cause, scope, recovery visible; data preserved; no false success.
- Unknown vs success vs submitted distinguishable by text and color.
- Table numbers aligned; dates human-readable; IDs copyable in detail.
- Hover/focus/pressed/disabled/loading states consistent; no layout shift.
- One primary action per scope; no competing solid buttons.

## 4. Evidence levels

Report separately and truthfully:

1. Source changed.
2. Build/typecheck/unit/a11y passed (with command and result).
3. Automated visual checks passed (with counts).
4. Screenshots captured and manually inspected (with paths).
5. Independent review completed (with reviewer identity/method).
6. Deployed (only if actually deployed).

Never merge these into “done”. If a check was not run, write NOT RUN. If a screenshot was not inspected, say so. CI green does not prove visual quality; a screenshot change does not prove improvement.

## 5. Artifact naming

```
evidence/<product>/<candidate>/<state>-<width>x<height>.png
evidence/<product>/<candidate>/computed-<state>-<width>.json
evidence/<product>/<candidate>/detector-<tool>.json
```

Store the commit/version and the render command with the evidence. Keep originals and candidate screenshots side by side for the acceptance review.
