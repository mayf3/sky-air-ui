# Release and consumption (V3)

Status: **draft**. This defines how V3 leaves the shared repository. It does not publish a release by itself.

## 1. What can be released

A V3 release may contain:

- `foundation.css` — generated from `src/v3/tokens.json` + the foundation source.
- `tokens.json` — the semantic source for tooling and themes.
- `SKILL.md` / `skills/mayf3-design/**` — the design router and modules.
- `registry/patterns-v3.json` — preview/stable pattern contracts.
- `docs/design-philosophy-v3.md`, `product-archetypes.md`, `layout-grammar.md` — the authority set.

A release does **not** include product-specific pages, fixtures, or screenshots.

## 2. Versioning and immutability

- Semantic version: `MAJOR.MINOR.PATCH`.
- A published version is immutable. Any change to tokens, CSS, philosophy, or registry creates a new version.
- Every release has a `manifest.json` with: schema version, version, source commit, file list, bytes, sha256, and the build command.
- The build is deterministic: no timestamps, no machine-specific paths.
- Rebuilding the same version must be byte-identical; otherwise the build fails and a new version is required.
- Consumers pin a version in `visual-system.lock.json` and verify manifest hashes before copying.

## 3. Consumption modes

| Mode | When | Mechanism |
|---|---|---|
| **Pinned copy** (default for native HTML) | A product serves its own static CSS | Copy the release files into the product; lock hash; load `foundation.css` under `.mf3`; no rewrite |
| **Inline embed** | The static server cannot add asset routes | Embed the same release CSS with clear begin/end markers; do not hand-edit inside |
| **Package dependency** (future) | React product | `@mayf3/ui-react` + `@mayf3/design-tokens`; not published yet |
| **Preview reference** | Design review only | Link to the Storybook/static review console; not a production dependency |

Native HTML consumers are not forced to migrate to React. The V3 CSS is designed to be usable without a build step.

## 4. Consumer upgrade checklist

- [ ] Read the target release changelog and manifest.
- [ ] Verify sha256/bytes; do not copy a modified release.
- [ ] Run `sync` / copy into the product; keep the old copy until the product is verified.
- [ ] Confirm the theme root (`.mf3`) and the token prefix (`--mf-*`); do not mix V3 and 0.1.0 seaside on the same root.
- [ ] Run the product's build/tests.
- [ ] Capture 1440/1920/768/390, light/dark, and the product's real states.
- [ ] Run the projection checks and the detector; record results.
- [ ] Update `visual-system.lock.json` only after acceptance.
- [ ] Record the upgrade in the product's `DESIGN.md`.

## 5. What must not happen

- Editing files inside a published release directory.
- Copying colors/background images and calling it “integrated”.
- Renaming tokens so the consumer can no longer be reconciled with the system.
- Forcing all consumers to upgrade at once.
- Shipping a preview pattern as “stable”.
- Claiming a release is verified because CI passed without rendered evidence.

## 6. Preview vs stable

- `preview`: implemented in the workbench, checked by real-browser tests, but not published and not API-frozen.
- `stable`: published, versioned, tested, with at least one consumer using it.
- `planned`: a contract; no implementation. Do not add it to a product as if it exists.
- `experimental`: a design exploration; may change or disappear.

The V3 six candidates are **preview**. The V3 foundation CSS and tokens are **draft until design acceptance**. V3.1 adds isolated consumer branches (`codex/v3-ui-adoption`) for ASO and CDW: these are **experimental**, are not merged, and do not replace the stable 0.1.0 release or the running production workbenches.

## 7. Consumer visual conformance (V3.1)

A consumer counts as conformant only when all of these are true:

- It pins a `visual-system.lock.json` with release version + manifest hash; the copied `foundation.css` / `tokens.json` match byte-for-byte.
- It keeps its own business API and state machine; no fixture or hardcoded success may stand in for the backend.
- The UI maps real fields to visible states; missing fields render as `UNKNOWN` / `未取得`, never as empty success.
- QA, approval, authorization, readback, and post-publish verification keep their hard gates.
- The A-direction first screen keeps the business object, current decision, and one primary action; platform configuration does not outrank the object.
- 390×844 first screen and selected-item state keep the primary action reachable; the fixed bar reserves `safe-area` and does not cover evidence.
- A rollback copy of the previous UI and the previous entrypoint remains in the consumer branch.
- Exact HEAD SHA, base SHA, preview command, and screenshots are recorded.

Status vocabulary:

| Status | Meaning |
|---|---|
| stable | Published, frozen, at least one consumer in production. |
| implemented | Code and real/isolated API work; automated checks pass; not published. |
| preview | Candidate/design review only. |
| experimental | Consumer branch or integration path still under acceptance; rollback required. |
| unverified | No real browser/API/reviewer evidence, or evidence predates the frozen artifact. |

Current V3.1 status: foundation/tokens **draft**; six candidates **preview**; ASO/CDW consumer branches **experimental**; 0.1.0 **stable and untouched**; transfer experiment **reviewed but PARTIAL** (A 42.4 > B 40.6 > C 37.4; V3.1 beats old, still behind Oil UI + Impeccable). Do not call V3.1 stable or claim transfer superiority.

## 8. Release evidence

Keep with each release:

- source commit and build command;
- manifest and hashes;
- token check, unit/a11y tests, rendered matrix;
- independent review or explicit “not reviewed”;
- consumer compatibility notes and known limitations.
