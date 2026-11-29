# V3.1 final closure — mayf3-visual-system

Status: Draft PR #6 remains OPEN. No merge/deploy/release; 0.1.0 untouched.

## Scope in this repo

- V3.1 authority docs: philosophy §12, archetypes A/B closure rules, layout action-bar safety, projection invariants I11–I16, release/consumer conformance.
- Skill: `consumer-adoption` module + hard rules for first-screen, mobile closure, action-bar safety, state-aware evidence.
- Foundation/tokens: `3.1.0-draft` preview lock; foundation unchanged from pinned source commit in `v3/lock.json`.
- Transfer experiment record: A 42.4 > B(V3.1) 40.6 > C(old) 37.4; Gate D PARTIAL.

## Verification

- `tools/sync-v3-preview.py --check` passes for hybrid, ASO and CDW (`3.1.0-draft`).
- `tokens.json` and `patterns-v3.json` parse; sync script compiles.
- Impeccable: 0 findings on ASO static files, CDW URL and all six V3.1 candidates.
- Central evidence: `/Users/yanfenma/ZCodeProject/di-v3/evidence/v31/final-closure/`.

## Not done / owner decisions

- No hosted CI workflow exists in this repo; “CI” here means the local scripts above.
- V3.1 is still preview/draft; do not publish or call stable.
- Gate D remains PARTIAL; no re-labeling of experiment scores.
