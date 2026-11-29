# Visual critique

Load when a page needs an independent review, or when the user asks “is this good?”. Do not use it to avoid making design decisions.

## 1. Who reviews

- The reviewer must be a **fresh agent/context with no production history**. Give it screenshots, the task, constraints, and the north star sentence; do not give source code or your defense.
- If no independent reviewer is available, self-review is allowed but must be labeled **“self-review only”**; never present it as independent.
- The reviewer does not edit files. The main agent applies the fixes.

## 2. Evidence package

- 1440 first screen, 390 first screen, zero state, blocked/error state, dark theme if shipped.
- Full-page image for long pages; key area at 100% if text/detail is judged.
- 480px-wide thumbnail of the first screen for the three-second test.
- Real interaction evidence or a runnable URL when motion/flow is judged. Static screenshots cannot prove interaction.

## 3. Review protocol

1. **Acceptance veto** — if any holds, list it first and cap the score at 7:
   - real text unreadable at the target viewport/100%;
   - key visual still looks like placeholder;
   - swapping the product name still leaves the first screen valid (no product-specific relationship);
   - after three seconds, the main object or primary action is unclear.
2. **Three-second test** — at 480px (mobile 180px), write: what era/category it looks like; what is seen first. Generic admin/component-library look caps at 7.
3. **Category test** — name the category and what leading products do; identify whether deviations are intentional or model defaults.
4. **Composition** — main object area, first row of content, distance to primary action, density; is the page breathing or crammed?
5. **Detail** — vertical alignment anchors (2–3, not 5–6), type/spacing/shadow consistency, Chinese line breaks/widows, numbers/times/IDs.
6. **State** — zero/busy/blocked/error; does any state lie (show success for unknown, hide a blocker)?
7. **Motion** — only if observable; otherwise write “not verified”.

## 4. Output format

First a compact checklist, one line each:

```
[Issue 1] location: observation → verifiable result after fix
[Improvement 1] location: current level → target level
```

Then details. Limits: max 5 issues (ranked), max 5 improvements (craft, design character, motion). Include:

- **Keep:** one or two choices that must not be flattened.
- **Score 1–10** with the anchor and “what is missing for the next level”.
- **Do not** propose new features, more data, or a different product; judge what exists.
- If the skeleton is still a model-default template or the key visual is far below the category, the first line is **“Redo: …”**, naming the region and why; do not give patch advice on a rejected skeleton.

## 5. Handling feedback

- Fix in the reviewer's order of impact.
- If the reviewer asks to remove the most distinctive choice, check it against the task; if it serves the task, keep it and record why.
- Re-shoot the affected view after fixes; do not claim a fix without a new render.
- If reviewer and maker loop without visible gain, keep the best version and state the tradeoff.
- A score is not a truth; record the specific gap, not just the number.
