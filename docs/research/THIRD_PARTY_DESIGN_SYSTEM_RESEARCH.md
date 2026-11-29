# Third-Party Design System Research

Mayf3 Design Intelligence V3 · Batch 1
Date: 2026-11-29 · Researchers: ZCode agent (code-level review, not README summaries)

## 0. Method and boundaries

- 所有仓库以固定 commit 浅克隆到 `di-v3/thirdparty/`，逐文件审查关键实现。
- **未运行任何远程安装脚本**；未修改全局 Agent 配置；未启用 Hook。
- P0 工具（Oil UI、Impeccable）均在本机真实页面上实测（见 §2、§3）。
- 未购买任何 Pro/付费服务；只采用开源部分。
- 机器可读结果：`docs/research/capability-matrix.json`。

研究目标不是“收集 Skill”，而是回答：**哪些能力可以补上 Mayf3 缺失的“设计判断 → 构图 → 验证”闭环，且不会引入重复、侵入或不可控依赖。**

---

## 1. 结论摘要

| 结论 | 依据 |
|---|---|
| Oil UI（MIT）是开源版中最完整的“设计流程” | 短入口 + 22 个按需参考 + 三分方向对比 + 真实截图工具 + 独立评审协议；实测 2231 行截图/检查工具可直接用 |
| Impeccable（Apache-2.0）是最强的“确定性反 Slop 检测器” | 62+ 规则、CLI 可独立运行、PRODUCT.md/DESIGN.md 语境契约、24 命令；实测真实页面检出 9/135 项 |
| ui-craft（MIT）补“Token 门禁 + 评分 + MCP” | 43 条静态规则、token 白名单、0–100 评分、21 项 verify；与 Impeccable 高度重复，只取 token/score 分层 |
| taste-skill（MIT，素材 CC BY-SA）布局门禁最硬但只适合营销站 | SR-1..SR-8 浏览器规则、gate 轮次/waiver；39MB 资产与 Stop hook 侵入，不整体采用 |
| jakub/skills（MIT）文本规则最成熟，无自动化 | better-ui/motion/layout/review-format 可直接改写；只作为知识源 |
| AVL05（MIT）的 G11“伪重构”判定与证据诚实性最值得借鉴 | 同路由/同视口/同状态 before/after；PASS/FAIL/NOT RUN 分离 |
| shadcn（MIT）Registry 协议是组件分发的最佳参考 | schema/URL `{name}`/依赖树/7 个 MCP 工具；与设计审查无关 |
| BoardUI（MIT）与 ibelick（MIT）只作语料/注册表参考 | BoardUI 无测试；ibelick 的 registry 只验证可达性，不验证质量 |

**采用策略：不整体安装任何第三方 Skill。** 把能力拆成三层吸收：
1. **流程层**：Oil UI 的任务路由、六行前置、三方向差异检验、独立评审 → 改写为 Mayf3 模块。
2. **规则层**：Impeccable 的规则分类 + ui-craft 的 token 白名单/评分 + taste 的布局规则 → 进入自有 HARD/SOFT/REVIEW 检测。
3. **分发层**：shadcn 的 registry 协议 + iBelick 的 DESIGN.md 格式 → 用于 Mayf3 registry 与消费契约。

---

## 2. P0 — Oil UI（oil-oil/oil-ui）

- **Commit**: `82464b1ef8ff41808497642dba5342852ced70ae` (2026-11-25)
- **Version**: 0.34.9 · **License**: MIT
- **Open vs Pro**: 开源版覆盖方向探索、视觉、截图还原、独立评审（打分+轻量 UX）；**后台/工具布局、老项目改造、工程实现对照、DESIGN.md 整理、组件极致打磨为 Pro**。本轮未购买，不引入 Pro 依赖。

### 实际能力（代码证据）

- `SKILL.md`（121 行）：按任务范围路由（小改动 / 新界面 / 显式比较 / 单组件 / 原型实现 / 存量改造 / 规范整理 / 截图还原 / 只读评审）；明确“读得少、查得严”。
- `references/light-path.md`（58 行）：六行前置（用户任务 / 主角主动作 / 基线与偏离 / 方向 / 字体色彩主视觉 / 动效状态）→ 实现 → 截图检查 → 一轮独立评审 → 交付。
- `references/design-direction.md`（233 行）：品类与标杆拆分（产品参考 vs 交互参考）、五刻度调性、模糊词翻译表、六种生成引擎、三层色彩、灰度骨架、方向卡 20 字段、差异检验（**首屏骨架/字体/色彩/主视觉四项至多一项相同**）、记忆点。
- `references/visual-language.md`（103 行）：焦点、间距、字体、中文排版（正文 16–18px、产品 14–16px、高密度 13–14px）、可读性门槛、示例数据真实性、控件语法、图标库选择。
- `references/reviewer-manual.md`（73 行）：三秒测试（480px 缩略）、验收否决、品类标杆、动效、精致度/设计感、1–10 分锚点、保留项。
- `scripts/shoot.mjs`（2231 行，零依赖 CDP）：截图、状态步骤、录屏、动效探测、对比度/溢出/破图/小字/行高/模态可滚动/边框分组检查。
- `scripts/build_explorer.py`（1006 行）：生成三方向并排对比页（视口切换、选择、方向卡 manifest）。
- `scripts/measure_reference.py`、`curate-media.mjs`、`prep-image.mjs`：参考测量、素材筛选、图片预处理。

### 实测（本机，真实页面）

```
node scripts/shoot.mjs http://127.0.0.1:18870/ --size desktop --out evidence/tools/oil-ui-cdw
→ 82 处对比度不达标；4 处“用边框分组过多”
→ 无控制台错误、横向溢出、加载失败图片
```

结论：工具可直接用于 Mayf3 的视觉验收；检查项与 V3 的 HARD/SOFT 分类高度吻合。

### 安装影响 / 边界

- 标准安装 `npx skills add oil-oil/oil-ui` 会写 Agent skills 目录；本轮**未执行**，只以仓库内脚本实测。
- 无 npm 依赖；截图需要本机 Chrome/Chromium/Edge；可选生图服务（oiloil-image）需登录与积分，**未使用**。
- 数据边界：脚本只读本地页面；`check_update` 会联网检查版本，本轮未运行。

### 采纳方式

- **借鉴并改写流程**：六行前置、方向卡、差异检验、评审手册 → `skills/mayf3-design/` 模块（保留 MIT 归属）。
- **直接复用工具思路**：把 shoot.mjs 的检查项清单纳入自有 `verify-visual` 脚本（不直接 vendored 2231 行）。
- **不采用**：Pro 能力、生图积分、宿主 Hook。

---

## 3. P0 — Impeccable（pbakaus/impeccable）

- **Commit**: `89dd7ea1627fa5a68fc528212293fa9e46ee8972` (2026-11-28)
- **Version**: 4.12.0 (npm) / Cargo workspace 0.1.32 · **License**: Apache-2.0
- **架构**：Rust 检测引擎（`crates/detect`）+ 24 命令 Skill（`skill/reference/*.md`）+ CLI + 浏览器扩展 + MCP + Live 模式。

### 实际能力

- 检测器：`impeccable detect --list-rules --json` 可枚举规则；实测当前版本规则覆盖 slop、排版、颜色、布局、文案、无障碍等类别，含 side-tab、gradient-text、ai-color-palette、nested-cards、overused-font、undersized-ui-text、low-contrast、kicker-above-heading、hero-eyebrow-chip 等。
- `PRODUCT.md`：产品事实、用户、目的、定位、约束、品牌承诺、证据；`DESIGN.md`：OKLCH 色板、字号阶、字体角色、组件规则。
- `skill/reference/craft-floor.md`：可验证的工艺底线（对比度、深度、间距、字体、动效、状态、浏览器表面、文案、覆盖）+ 拒绝清单（同尺寸卡片网格、hero-metric、眉标、渐变文字、玻璃、侧条、硬偏移阴影等）。
- `skill/reference/critique-rubric.md`、`routing.md`：命令路由与评审标准。
- 24 命令：bolder/quieter/distill/colorize/typeset/layout/animate/delight/overdrive/critique/audit/polish/harden/clarify/adapt/optimize/onboard/live/generate/shape/init/document/extract/craft。

### 实测（本机，真实页面）

```
node cli/bin/cli.js detect <ASO index.html>
→ 3 项 non-advisory（placeholder 对比度 3.5:1）+ 4 advisory

node cli/bin/cli.js detect http://127.0.0.1:18870/
→ 9 项 non-advisory（5 组低对比、Inter、2 处嵌套卡片）+ 4 advisory

node cli/bin/cli.js detect docs/ui-elements-showcase.html docs/expressive-showcase.html
→ 135 项（36 处 9–10px 功能文字、dark-glow、tiny-text、skipped-heading）
```

关键发现：检测器能抓住“可判定的 Slop”，但抓不住“通用后台感”的结构问题（零值 KPI、平台配置抢焦点、信息架构错误）。因此 V3 必须把**结构判断**纳入 REVIEW 级规则与独立评审，而不是依赖 detector。

### 安装影响 / 边界

- `npx impeccable install` 会写项目/全局 Skill 与 Hook；**本轮未安装**，只用 `node cli/bin/cli.js` 独立运行。
- 检测器离线；CLI 首次运行可能下载平台引擎（本机已可用）。
- 数据边界：本地文件/本地 URL；`login`/`taste`/`health` 会联网，本轮未使用。
- Live 模式的 Apply 会调用外部 Agent（`codex`/`claude`）并绕过审批，**明确不启用**。

### 采纳方式

- **直接运行的只读检测**：在 CI/本地对候选页运行 `detect`，作为 HARD/SOFT 证据。
- **借鉴规则分类**：slop / quality / a11y / copy / layout 五类 → 映射到 V3 的 HARD/SOFT/REVIEW。
- **借鉴语境契约**：PRODUCT.md + DESIGN.md 的双文件模型 → V3 的 `PRODUCT.md` + `DESIGN.md`（与现有 AGENTS 兼容）。
- **不采用**：全局 Hook、Live 模式、账号/云端功能、24 命令全量复制。

---

## 4. P1 — ui-craft（educlopez/ui-craft）

- **Commit**: `57606b2c7d4c3f00deb9dff67826fe3057f38114` · **License**: MIT
- **核心**：43 条静态反模式规则（`scripts/detect/rules.mjs`）、token 白名单检测（`mcp/src/tokens-rules.mjs`：hex、radius `{0,2,6,10,14,20,9999}`、spacing `{0,4,8,16,24,32,48,64,96}`、z-index `{0,1,10,20,30,40,50,60}`）、0–100 评分（critical×8、major×4、warn×1、token×2）、8 个 MCP 工具、21 项 `verify.mjs`、CI + pre-commit + PostToolUse Hook。
- **实测**：`node scripts/detect.mjs evals/quality/fixtures/slop/purple-gradient.tsx --json` → 5 条 findings；`node scripts/verify.mjs --list` → 21 suites。
- **安装影响**：Go CLI 会写 `~/.claude`、`~/.codex`、`~/.cursor`、`~/.gemini`、`~/.config/opencode`，**强侵入**；本轮不安装。
- **采纳**：只借鉴 token 白名单与评分分层；不引入 Go CLI/MCP。
- **重复**：与 Impeccable detector 高度重复。

## 5. P1 — taste-skill（Leonxlnx/taste-skill）

- **Commit**: `952435f63acece7d2fcb4b4d3c1786c1c43603e0` · **License**: MIT（素材 CC BY-SA / PD，需单独处理）
- **核心**：单 Skill 381 行 + 22 references + 39MB assets；`consistency.mjs` 的 SR-1..SR-8 浏览器布局规则、`gate.mjs` 三轮预算 + waiver、copy-lint 预算、Stop hook。
- **安装影响**：`install.sh` 只建符号链接（不写配置），但 Stop hook 每次阻塞运行 Chrome/Node；**不采用整体安装**。
- **采纳**：SR 规则表、gate 轮次/waiver/不可豁免项设计、文案预算思路。
- **局限**：规则偏营销站/公司官网，对工作台过武断；浏览器门禁未进 CI。

## 6. P1 — jakub/skills

- **Commit**: `672ae44ace6aaed65b86cbb1e2fd6fbea0e79578` · **License**: MIT
- **核心**：16 个纯文本 Skill（7,958 行），无脚本/构建/测试。`better-ui`（同心圆角、光学对齐、阴影、hover 能力检测、RTL 镜像）、`better-motion`（精确时长/缓动/弹簧）、`better-layout`（间距、peek、safe-area、翻译膨胀）、`better-typography`、`better-colors`、`better-interface/review-format.md`（coverage 表、HIGH/MEDIUM/LOW、Before/After/Why、Not verified、Block/Approve）。
- **采纳**：可直接改写文本（保留 MIT 归属）；作为 V3 craft/verification 模块的知识源。
- **局限**：无任何自动化；不能当门禁。

## 7. P1 — AVL05/premium-frontend-director

- **Commit**: `88b3446cda027e970455b1bc9b1a8b618e1c8ac2` · **License**: MIT
- **核心**：Discover → 3 方向 + 推荐 → design.md → 垂直切片 → 4 视口浏览器检查 → 质量门禁；**G11 Visual Ambition** 识别“只换颜色/字体/间距的伪重构”，要求同路由/同视口/同状态 before/after；`scripts/visual-audit.mjs` 只允许 localhost，检查 HTTP/溢出/破图/alt/表单名/title/main/单 h1/console/失败请求。
- **实测**：仓库自带负例 fixture 与 CI smoke；文档大量标注 `NOT DOCUMENTED`（诚实）。
- **采纳**：G11 判定、PASS/FAIL/NOT RUN 证据分级；不直接当自动门禁。

## 8. P1 — BoardUI

- **Commit**: `c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89` · **License**: MIT（Pro 组件不在仓库）
- **核心**：130 个 TSX 组件、Figma 驱动 token、复合 typography、RTL/logical properties、Agent 规则；真实 Next 应用。
- **测试**：无 test/lint/e2e，CI 仅关闭外部 PR。
- **采纳**：仅作真实产品语料，提取 token 架构与组合模式；不引入依赖。

## 9. P1 — shadcn/ui Registry

- **Commit**: `0e5b2e621a9ee4cf6a604bbe6c5c0d5b70561eb4` · **License**: MIT
- **核心**：`registryConfigSchema`（`@` 前缀、URL 必须含 `{name}`）、`registryItemTypeSchema`（registry:lib/block/component/ui/hook/page/file/theme/style/item/base/font/example/internal）、依赖树解析、7 个 MCP 工具（list/search/view/examples/add-command/audit-checklist）。
- **测试**：大量 Vitest（api/resolver/fetcher）。
- **采纳**：registry 协议与 MCP 工具命名；不引入 CLI。
- **注意**：不是设计质量门禁。

## 10. P1 — ibelick/ui-skills

- **Commit**: `49289efa4ce27c3c174f9c90731c6ce4013830eb` · **License**: MIT
- **核心**：真实 Astro 站点 + 845 条 registry + Cloudflare D1 + MCP（list_skills/get_skill）+ `DESIGN.md` frontmatter。
- **测试**：24 个测试 + Wrangler smoke；`check:skills` 只验证可达性/非空。
- **采纳**：DESIGN.md 格式、registry `slug/topics/digests` 模型、可达性检查。

---

## 11. 能力矩阵（摘要）

完整机器可读版本见 `capability-matrix.json`。字段：`id/repo/commit/license/version/core_capabilities/install_impact/dependencies/network/data_boundary/scope/overlaps/verification/recommendation`。

| ID | 核心能力 | 与 Mayf3 缺口匹配 | 重复 | 推荐 |
|---|---|---|---|---|
| oil-ui | 方向探索、六行前置、差异检验、截图检查、独立评审 | 构图/方向/验证 | 中（与自有流程） | **借鉴+工具复用** |
| impeccable | 反 Slop 检测、语境契约、craft floor、命令路由 | 自动检测/语境 | 低 | **只读运行+规则借鉴** |
| ui-craft | token 白名单、评分、MCP、CI 门禁 | 自动检测/评分 | 高（Impeccable） | **借鉴 token/评分** |
| taste-skill | SR-1..8 布局门禁、gate/waiver | 布局验证 | 高 | **借鉴规则** |
| jakub | 光学对齐/动效/间距/评审格式 | craft/评审 | 高 | **改写文本** |
| avl05 | G11 伪重构判定、证据分级 | 验收诚实性 | 中 | **借鉴方法** |
| shadcn | registry 协议/MCP | 组件分发 | 低 | **借鉴协议** |
| boardui | 真实组件语料 | 模式提取 | 低 | **仅参考** |
| ibelick | DESIGN.md/registry 可达性 | 语境/分发 | 低 | **借鉴格式** |

---

## 12. 不采用清单（明确）

1. 任何全局安装器（ui-craft CLI、taste install.sh、impeccable install）。
2. 任何 Hook（PostToolUse/Stop/preToolUse），包括 Impeccable 的设计 Hook 与 taste 的 Stop gate。
3. Oil UI Pro、Impeccable 账号/云端、BoardUI Pro。
4. Live 模式（会调用外部 Agent 并绕过审批）。
5. 39MB 素材包与 CC BY-SA 资产。
6. 任何需要联网推理或上传页面内容的外部服务。

## 13. 归属

采用/改写的 MIT/Apache-2.0 内容在 `docs/research/ATTRIBUTION.md` 记录来源、commit、许可与改写范围。Mayf3 自有规则不复制第三方品牌规范；第三方规则只作为启发与检查项，最终以 `design-philosophy-v3.md` 为唯一权威。
