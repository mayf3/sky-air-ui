# Transfer experiment — independent reviews

One product page (Agent Session Orchestrator first screen), six outputs, two independent runs per arm. Two blind reviews were run: the first on pre-freeze captures (invalidated when agents kept editing), the second on the final frozen `shots-final` captures. The final verdict uses the second review.

---

## Final review (frozen captures)

Reviewer: a fresh agent with only 24 anonymized screenshots (Y1–Y6 × normal/zero/blocked at 1440, normal at 390) and the product facts. No source, arm names, or design notes. Ten criteria scored 1–5; average is used only for ordering.

### Mapping (revealed after review)

| Anonymous | Arm / run | One-line layout |
|---|---|---|
| Y1 | **B2 — third-party run 2** | Dark three-column console; red action/labels |
| Y2 | **C2 — V3 run 2** | Two-pane case file; list + decision reading pane |
| Y3 | **A1 — old foundation run 1** | Sea-photo paper desk; three columns + four stats |
| Y4 | **C1 — V3 run 1** | Three-pane ledger; queue + list + evidence drawer |
| Y5 | **A2 — old foundation run 2** | Sea-photo paper card; two columns |
| Y6 | **B1 — third-party run 1** | Light shell + dark queue; numbered decisions + association table |

### Scores and ranking

| Rank | Output | Arm | Avg | Reviewer’s main reason |
|---|---|---|---|---|
| 1 | Y6 | **third-party run 1** | **4.7** | First screen answers all five questions: queue order rule, association table with confidence, handoff chain, blocked impact scope; mobile keeps an expandable path |
| 2 | Y1 | **third-party run 2** | **4.6** | Single-item closure most complete: why → evidence → what happens → source/remote → timeline; one primary action; audit visible |
| 3 | Y2 | **V3 run 2** | **4.3** | Best decision order and fixed action; but 390 has only the list, no evidence or action |
| 4 | Y4 | **V3 run 1** | **4.1** | Ledger + session association + “next step + locate” fits duty work; fixed action bar covers the last line of the right detail |
| 5 | Y5 | **old run 2** | **4.0** | Best zero state and typography; association hidden behind a button; actions appear before evidence |
| 6 | Y3 | **old run 1** | **3.8** | Best “suggested next step” sentence, but blocked first screen has no action; audit is clipped; mobile header breaks |

**Arm order: third-party (1, 2) > V3 (3, 4) > old (5, 6).** The spread between #1 and #6 is 0.9 — about one grade, not a landslide.

### Reviewer’s blind grouping

The reviewer grouped the six outputs into exactly the three arms from visual language alone:

- **Y1 + Y6 (third-party)**: dark + cream + coral red, serif titles, same seal-like zero state (“清” / “已清”), horizontal/dotted confidence meters with 0.92/0.87/0.61, same “association only connects, does not send” disclaimer.
- **Y2 + Y4 (V3)**: cream paper + ink + moss primary, serif H1, green square mark (“序”/“交”), same top-right control order (preview / bridge / pause / audit), same local-session badges and “only writes locally” footnote, same keyboard hint bar.
- **Y3 + Y5 (old)**: the same sea photograph, white paper sheet, large serif title + tracked English kicker, four-stat strip, “preview data” outline pill, same “not connected / refresh resets” footer. Y5 even prints “视觉: Mayf3 Seaside 0.1.0”.

This is evidence that each system produced a recognizable signature across two different layouts. It does not prove the signature is best.

### What separated the top two from the bottom

- **First-screen closure, not prettiness.** Y6/Y1 show the failing item, its evidence, source/remote, and the one primary action on the first screen. Y3’s blocked first screen pushes “重新扫码” below 900px and clips the audit; Y5 hides association behind a button and puts actions before evidence.
- **Mobile path.** Y6 keeps an expandable operation path at 390; Y2/Y3/Y4/Y5 mostly show a list only. If mobile is in scope, this is a direct quality gap.
- **Action placement.** Y4’s fixed bar covers content; Y3’s blocked action is out of view; Y5’s action precedes evidence. Y1/Y6 place the action after evidence without covering it.

### What the reviewer called generic

- **Y3/Y5 (old)**: portfolio/concept pages — photo + paper card + KPI strip; could be any AI-agent showcase.
- **Y1/Y6 (third-party)**: a skilled “dark AI console” genre, but with product-specific association/handoff vocabulary.
- **Y2/Y4 (V3)**: Y4’s shell is a standard back-office; identity comes from the decision copy. Y2 is a restrained document tool. The V3 signature is coherent but less immediately distinctive than the third-party pair.

### Automatic vs review

| Arm | Small text <11px (final captures) | Contrast failures | Filled buttons | Review rank |
|---|---|---|---|---|
| Old | 352 / 182 across states | 0 | 1 | 5 / 6 |
| Third-party | 0 / 0 | 0 / 14 | 2 / 2 | **1 / 2** |
| V3 | 0 / 0 | 0 / 0 | 1 / 1 | 3 / 4 |

The automatic and human signals **disagree** for the third-party arm: it wins the visual review while one run has 14 contrast failures and both runs have two filled buttons. The old arm fails legibility massively yet is only 0.9 points behind. This is exactly why a single score must not be treated as truth.

### Final verdict

**Gate D: PARTIAL.**

- V3 is consistently better than the old foundation in this pilot: both V3 runs outrank both old runs, with zero legibility/contrast failures and one primary action.
- V3 is **not** better than the third-party method in this pilot: both third-party runs outrank both V3 runs. The third-party strength is first-screen closure, explicit ordering, and mobile operation — not decoration.
- The V3 system is therefore not proven superior. It is proven to fix the old system’s enforceable failures and to produce a coherent signature; it still needs the missing rules the third-party method supplied.

### Changes derived from the result (V3.1)

The following rules were added to the V3 modules after the review, without editing the generated outputs:

- At 390, the first screen must contain the primary action or a fixed bar; the bar must reserve space and never cover the inspector/timeline/evidence.
- If association is a core task, at least one candidate/binding and its confidence/state must be visible on the first screen.
- The first screen must show one actionable failure/UNKNOWN item with its evidence path, not only a count.

These target the exact failures in Y2 (no mobile action) and Y4 (bar covers content). A rerun is required before claiming improvement.

### Limits

- One page, one product, two runs per arm, one reviewer, one model.
- No real-user timing, no owner acceptance, no long-term preference.
- The reviewer saw screenshots, not interactions or performance.
- Implementation cost was not timed; file size 60–97 KB and 5–14 listeners are only proxies.

---

## Appendix: provisional pre-freeze review (invalidated)

A first review was run on captures taken before the final generation freeze. Several outputs were edited afterwards (B1/B2/C1), so its ranking is not valid for the final files. It is kept only to document the process and to show how sensitive the result is to capture timing.

It ranked: X1 (V3 run 1) 46, X4 (V3 run 2) 43, X2 (third-party run 1) 41, X6 (third-party run 2) 39, X5 (old run 1) 38, X3 (old run 2) 38; it also grouped X1+X4, X2+X6, X3+X5. The final review reversed the top two arms after the outputs were frozen and re-captured. This is a warning against treating one review of one capture as ground truth.

The provisional review is summarized here only; it is not used in the final verdict.
