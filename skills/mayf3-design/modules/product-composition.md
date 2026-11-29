# Product composition

Load for any new page, workbench, major section, or feature integration. Read the chosen archetype in `docs/product-archetypes.md` and the primitives in `docs/layout-grammar.md`.

## 1. Skeleton before surface

Draw the first screen in grayscale:

- Where is the main object? How much area does it take?
- Where is the primary action? What visible result follows it?
- What is the reading start point and order?
- Which regions are persistent (navigation, queue) and which change with state?
- What happens at 390px: what moves, collapses, or becomes a drawer?

If the skeleton does not make the main object/action obvious, rewrite the skeleton; do not fix it with type/color.

## 2. Composition rules

- Use positioning, type, whitespace, alignment, and dividers before containers.
- Cards only for clickable whole objects, inputs, and floating panels. No card inside a card.
- At most one highest-emphasis button per action scope. Secondary actions are text or `…` menus.
- A page has 2–3 vertical anchor lines; all headings and text blocks land on them.
- Tables are first-class for dense comparison; rows are better than card grids.
- Every number must drive a decision; otherwise delete it. No zero-value KPI walls.
- One brand atmosphere surface per product at most; high-density work areas use neutral canvas.

## 3. State-aware layout

Design seven states explicitly: true zero, loading, UNKNOWN, unauthorized, error, unconfigured, blocked. Use philosophy §3.

- **Zero**: collapse to one fact + one next action; no fixed-height empty inbox or empty columns. Hide the inspector if there is nothing to inspect.
- **Busy**: surface the highest-risk items; use counts/bands, not more cards.
- **Blocked/Error**: banner with cause, scope, recovery; keep existing data; do not clear the page.
- **UNKNOWN**: separate group, neutral/blue-gray, “verify” action; never green.
- **Unauthorized**: keep the item visible; disable the action and explain what authorization is needed.
- **Loading**: skeleton only for the loading region; text after 1s; never permanent “loading…”.

## 4. Navigation and detail

- Choose one: rail + main + inspector (A), list + reading pane (A/B), queue + object + matrix (B), canvas + panels (D), single column + TOC (C).
- The inspector/detail is a decision surface: cause, current state, consequence, evidence, one primary action. Raw JSON and logs go into a disclosure.
- Do not make association/configuration a permanent three-column area unless it is the page's main task.
- Preserve deep links and back behavior; on mobile, list → detail with a visible back action.

## 5. Chinese composition

- Page title 26–32px; section title 16–18px; body 14–16px; meta 12–13px; functional text ≥11px.
- Body measure 60–72ch; Chinese line-height 1.6–1.75; heading 1.25–1.35.
- Use `text-wrap: balance` for headings and `pretty` for paragraphs; keep units and short technical tokens `nowrap`.
- Do not set negative tracking below -0.02em for Chinese; do not use 0.9 line-height for multi-line Chinese headings.
- Format numbers, relative times, and IDs per philosophy §6; never expose raw UUID/ISO/enum in lists.

## 6. Mobile closure

- At 390px, the first screen must either contain the primary action or expose a fixed action bar that is visible without scrolling. A fixed bar must reserve equal padding so it never covers the last line of the inspector, timeline, or evidence.
- If association is a core task, the first screen must show at least one candidate or binding with its confidence/state. A “sessions & bindings” button alone is not enough.
- The first screen must show one actionable failure/UNKNOWN item with its evidence path, not only a count.

## 7. Verification

- 480px-wide squint test: can you name the main object and primary action in three seconds?
- Count the vertical anchor lines and the number of same-weight primary buttons.
- Check zero/busy/blocked/error at 1440 and 390; check long Chinese labels and mixed English/numbers.
- At 390, confirm the primary action is in the first screen or fixed bar, and no content is covered by it.
- If the page still works after deleting decorative elements, delete them.
