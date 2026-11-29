# Design conformance

Load for design-system integration, consumer upgrades, token/component changes, or when a product claims to use the shared system.

## 1. Identify the real integration

Do not trust a README or a CSS comment. Check:

- Is there a `visual-system.lock.json` with a pinned version and manifest hash?
- Are the released files copied byte-identically, or renamed/rewritten?
- Does the product use the semantic token names (`--mf-*`) or its own renamed copies?
- Are components imported from the registry, hand-copied, or reimplemented?
- Does the computed style at runtime match the claimed theme (background, text, control, status colors)?
- Are there local overrides that change brand/accent/status semantics?

Classify: **real dependency / pinned copy / inline copy / renamed copy / no integration**. “Copied colors and background image” is not integration.

## 2. Token rules

- Reusable components use semantic tokens only: surface, text, border, accent, status, spacing, radius, duration.
- Raw palette values belong to the token source; raw hex/px/radius/shadow/z-index in components is a HARD failure.
- Theme axes (`color-scheme`, `density`, `expression`) are orthogonal; do not encode them into one named theme.
- A token rename or value change requires a new release version and explicit consumer upgrade.
- Check for duplicated token sources (two `:root` blocks defining the same role) and version drift between products.

## 3. Registry and release

- Registry entries must state `stable | preview | planned | experimental` and link to an implementation + evidence.
- A planned entry is not a delivered component. Do not add it to a product as if it existed.
- Published releases are immutable: build a new version, verify manifest hashes, then let each consumer upgrade.
- Consumers may pin old versions; the system must not force-upgrade them.
- Record the exact commit/release and computed evidence for every consumer claim.

## 4. Conformance checks (HARD)

- [ ] Lock file exists; version and manifest hash match.
- [ ] No renamed token copies; no second source of truth.
- [ ] No raw hex/arbitrary radius/shadow in reusable components.
- [ ] Status colors are semantic and not repurposed as decoration.
- [ ] Theme/density/expression axes work independently.
- [ ] The consumer's build/test passes; visual evidence exists at 1440 and 390.
- [ ] Release not modified in place; consumer upgrade is explicit.

## 5. Consumer visual conformance (V3.1)

A consumer upgrade is not conformant just because it copied `foundation.css`:

- [ ] Real API calls are visible in the network log; no fixture or hardcoded success is the data source.
- [ ] Business states remain distinct: QA missing = UNKNOWN; SUBMITTED/UNKNOWN ≠ published; binding ≠ send.
- [ ] QA/approval/readback gates are enforced by disabled controls + reasons, not only by backend errors.
- [ ] First screen shows object + current state + one primary action at 1440 and 390.
- [ ] Selected-item primary action is reachable at 390; fixed bar reserves safe-area and does not cover evidence.
- [ ] Previous UI entrypoint/assets remain as a rollback copy.
- [ ] Lock version/hash, HEAD/base SHA, preview command, and screenshots are recorded.

Classify each consumer as `stable / implemented / preview / experimental / unverified`. A merged consumer with fixtures is not stable.

## 6. Output

A conformance report with: integration classification, token map (shared role → local usage), drift list, missing/planned components, release version and hashes, computed-style evidence, and required upgrades. Separate “system gap” from “consumer drift”; do not fix both by quietly editing a published release.
