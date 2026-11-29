# DESIGN.md — <Product name>

> Copy into the product repository. This is the product's design contract, derived from `mayf3-visual-system` V3. It must not fork the brand philosophy; it records local choices and exceptions.

## North star

One sentence: the first impression and what the page is organized around. Must be concrete enough to guide tradeoffs.

## Archetype

Primary archetype and why. Pages that use a different archetype. Link to `docs/product-archetypes.md`.

## Main object and primary action

Per page/view:

| Page | Main object | Primary action | Visible result |
|---|---|---|---|
| | | | |

## Tokens

Pinned release: `<version>` · manifest `<sha256>` · lock file `<path>`.

Local overrides (if any): token, reason, scope, reviewer. No raw values in components.

## Typography

Display/body/mono families; sizes and weights for title, section, body, meta, label, data. Chinese line-height and measure. Tables/numbers rules.

## Color and surfaces

Canvas/default/raised/sunken; accent and derived states; status colors; 90/8/2 intent; one atmosphere surface maximum. Dark theme mapping.

## Layout grammar

Page shell, columns/rails, anchors, density, table vs rows, inspector behavior, responsive breakpoints.

## Components

| Component | Status (stable/preview/planned/experimental) | Source | Notes |
|---|---|---|---|
| | | | |

Do not list a planned component as available.

## States

How zero/loading/UNKNOWN/unauthorized/error/unconfigured/blocked are rendered. What must never be collapsed or shown as success.

## Motion

Durations/easing; the one authored moment; reduced-motion behavior.

## Content voice

Chinese/English conventions; technical identifiers (ID/time/hash) display rules; button labels; error copy.

## Accessibility

Contrast target, focus, keyboard path, touch targets, screen-reader notes.

## Evidence

Links to screenshots, computed styles, detector results, independent review.

## Exceptions

Link to `docs/design-exceptions.md` entries relevant to this product. An exception without a page, rule, reason, reviewer, scope, and expiry is invalid.
