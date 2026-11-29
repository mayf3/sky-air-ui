# Art direction

Load for a new product/page, a major redesign, or when the user asks for a distinctive direction. Do not load for a named local change.

## 1. References, with real pixels

- Name the category and 2–3 leading products. Capture their real pages; do not work from memory.
- Split **product reference** (what the first screen contains, how content is organized, how identity is built) from **interaction reference** (trigger → object change → feedback → next state). Never merge them into one vague “clean and usable” impression.
- For each reference write 6–10 visible decisions and why they serve that product. “Clean, whitespace, one accent” is not a deconstruction.
- If a screenshot is unavailable, say “not viewed” and mark related claims unverified.

## 2. Tone before difference

Use five scales, each with evidence from users/content/context:

| Scale | Ends |
|---|---|
| Energy | quiet ↔ loud |
| Finish | raw ↔ refined |
| Density | sparse ↔ dense |
| Weight | light ↔ heavy |
| Seriousness | playful ↔ grave |

All combinations are valid; the failure is an evidence-free default. If evidence points to loud/raw, do not deliver beige cards and soft shadows. If it points to quiet, do not add grain, torn edges, and thick borders to look interesting.

Translate vague words into observable decisions before using them:

- 高级 → which kind, then type contrast, divider style, spacing scale, number of hues.
- 精致 → tolerances: tracking, alignment grid, shadow levels, hue count.
- 克制 → saturation budget (e.g. accent ≤ 10%), motion amplitude, hue count.
- 简洁 → density level and what is deleted.
- 有文学感 → type family, measure, line-height, palette values.

Delete any word that cannot be translated.

## 3. Generation engines

Each direction starts from a concrete engine, not an adjective. Use different engines across directions:

- material × environment (light, depth, edge, damping);
- a specific scene (time, place, light, rhythm);
- a character archetype (personality drives type and motion);
- a design movement/cultural grammar with a real link to the product;
- a formal language borrowed from another domain (one or two devices, not props);
- breaking one specific convention (proportion, reading order, action organization) while staying usable.

The engine determines structure, feel, and motion; color is decided separately.

## 4. Color and type

- Product assets, physical objects, and real content are the first color source.
- Write three layers: canvas, primary accent, derived selected/border/disabled.
- Each direction gets its own hue family or explicit black-and-white; do not make “one light, one dark, one warm”.
- Type: choose actual families/weights; define display, body, data roles and the size gaps. Chinese body 14–16px; display can be large but must survive line breaks.

## 5. Three directions, actually different

Produce grayscale skeletons first. Then compare:

- **Visual four**: first-screen skeleton, type, color, key visual. Any two directions may match on **at most one**; otherwise rewrite with a different engine.
- **Interaction + memory point**: write trigger → object change → feedback → next state, and what the user will remember. Same skeleton + same interaction + decorative memory point = reskin; reject.
- **At least one breaks the category default** (e.g. for AI tools: black background + purple glow + floating particles + pill buttons).
- **All directions must be feasible** with the available assets, dependencies, and devices. No “we'll get the asset later”.

A direction card must state: north star; main object/action; tone; references and tradeoffs; engine; skeleton; type; color; key visual; icon/control grammar; core interaction; memory point; assets/tech; what it deliberately gives up.

## 6. Selection

- Default to one recommended direction; show three only when the user asked to compare or the work is a major redesign.
- Recommend based on task fit, distinctiveness, content capacity, readability, and implementation cost — not personal taste.
- Record the choice and the reasoning in `DESIGN.md`/the delivery note.
- Do not let a later reviewer flatten the distinctive choice without a task-based reason.
