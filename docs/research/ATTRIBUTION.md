# Third-party attribution

Mayf3 Design Intelligence V3 reviewed the following projects at pinned commits. No third-party source code, assets, fonts, or brand marks are vendored into the Mayf3 repositories. The items below are **concepts and checklists** adapted with attribution; the Mayf3 philosophy remains the single authority.

| Project | Commit | License | What was adapted | What was not used |
|---|---|---|---|---|
| Oil UI (`oil-oil/oil-ui`) | `82464b1ef8ff41808497642dba5342852ced70ae` | MIT | Task-scope routing, six-line preflight, direction card, difference gate (“visual four at most one identical”), independent review protocol, screenshot-check categories | Pro content, image-generation service, install script, 2231-line shoot.mjs as vendored code |
| Impeccable (`pbakaus/impeccable`) | `89dd7ea1627fa5a68fc528212293fa9e46ee8972` | Apache-2.0 | Anti-slop rule categories, craft-floor concepts, PRODUCT.md/DESIGN.md context model, severity separation | Rust detector code, hooks, live mode, account services, command implementations |
| jakub/skills (`jakubkrehel/skills`) | `672ae44ace6aaed65b86cbb1e2fd6fbea0e79578` | MIT | Optical alignment, motion values, spacing/RTL, review report format | No files copied; no automation existed |
| ui-craft (`educlopez/ui-craft`) | `57606b2c7d4c3f00deb9dff67826fe3057f38114` | MIT | Token whitelist idea, 0–100 score bands, gate separation | Go CLI, MCP server, global installer, detector code |
| taste-skill (`Leonxlnx/taste-skill`) | `952435f63acece7d2fcb4b4d3c1786c1c43603e0` | MIT (assets CC BY-SA/PD) | SR layout-rule ideas, gate rounds/waivers, copy budgets | 39 MB assets, Stop hook, install script |
| premium-frontend-director (`AVL05/premium-frontend-director`) | `88b3446cda027e970455b1bc9b1a8b618e1c8ac2` | MIT | G11 pseudo-redesign test, PASS/FAIL/NOT RUN evidence grading | No installer or companion skills |
| shadcn/ui (`shadcn-ui/ui`) | `0e5b2e621a9ee4cf6a604bbe6c5c0d5b70561eb4` | MIT | Registry schema concepts (`{name}` URL, item types, dependency tree), MCP tool naming | CLI, component source, templates |
| iBelick ui-skills (`ibelick/ui-skills`) | `49289efa4ce27c3c174f9c90731c6ce4013830eb` | MIT | DESIGN.md frontmatter concept, registry curation/digest model | 845-entry registry, site code |
| BoardUI (`BoardUI/boardui`) | `c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89` | MIT (Pro not included) | Reference corpus for token/typography/RTL patterns | Components, Pro assets, CLI |

## Notes

- MIT/Apache-2.0 permit adaptation with attribution; this file records the source and scope.
- Oil UI's reviewer manual and design-direction text informed the Mayf3 modules; wording was rewritten for Mayf3, not copied verbatim.
- Impeccable's detector was run as an external read-only tool; its binary is not redistributed.
- No third-party brand assets, illustrations, screenshots, or fonts are included in the deliverables.
- The six candidate pages use system fonts and synthetic data; no external images are loaded.

If a future contribution copies code or assets (not just ideas), add the exact file, license text, and required notices to this file and to `THIRD_PARTY_NOTICES` in the consuming repository.
