# Mayf3 统一视觉

以 Learn 当前海景与纸面画风为基准的跨项目视觉仓库。网站代码继续分散维护；背景、视觉变量、基础样式和 agent 使用规范在此统一版本化。

私有源仓库为 [mayf3/mayf3-visual-system](https://github.com/mayf3/mayf3-visual-system)。

## 试用 Sky Air 3.2

这次更新的版本为 `3.2.0-preview.1`。直接打开[交互组件目录](docs/ui-elements-showcase.html)即可离线浏览。按 ⌘K 或 Ctrl K 搜索中英文组件名，调整尺寸和表单状态后展开代码。复制的 HTML 需要加载 V3 样式，示例页的交互逻辑留给消费方实现。

- **原生页面** 按[接入说明](docs/native-patterns.md)同步到项目内的固定目录，按需包含执行追踪、容量条和批量选择。升级前核对本地差异。
- **React** 本地运行 `pnpm --filter @mayf3/workbench dev`，在 Foundation / Sky Air / Workspace 打开课程邀请函。七个组件复用 React Aria 和 [Sky Air 样式映射](packages/react/README.md#sky-air--v3-预览)。默认外观保持原样，包未发布到 npm。
- **评审** [设计取舍](docs/PRODUCT.md)记录了参考来源与原始问题。此版本供项目单独试用，已固定的 `0.1.0` 发布包和生产站点保持原样。

### 本地核对

```sh
pnpm install --frozen-lockfile
pnpm verify
python3 -m unittest discover -s tests
pnpm build:workbench
pnpm --filter @mayf3/workbench test --update-snapshots=none
```

使用已有系统 Chrome 时，在最后一条命令前加 `MF_CHROME=1` 启用软件渲染。另可在仓库根目录启动本地静态服务器，打开 [原生交互检查页](tests/interactive-previews.html) 查看手机和桌面下的行为检查。

## 仓库目录

- `src/`：可编辑的视觉变量与基础 CSS。
- `packages/react/`：React 组件实现（React Aria Components 行为层 + Mayf3 视觉层）；Button、TextField、SelectField、Dialog、Tabs、Switch、StatusBadge 七个组件已通过构建、单元测试、浏览器与可访问性验收，标记为 stable；package 本身不发布，消费由各项目显式决定。
- `workbench/`：组件工作台（Storybook 10）。`pnpm --filter @mayf3/workbench dev` 本地启动；`pnpm build:workbench` 产出静态站。Playwright 键盘/A11y/视觉回归测试位于 `workbench/e2e/`。
- `tools/`：发布打包、消费同步、token 生成（`generate-theme-css.mjs`）、token 完整性检查（`check-tokens.mjs`）、package exports 冒烟（`check-exports.mjs`）。
- `assets/seaside-hero.jpg`：沿用 Learn 原图，保留其原有使用范围。
- `skills/mayf3-visual-style/SKILL.md`：未来修改这些页面时使用的规范。
- `releases/0.1.0/`：不可原地覆盖的发布包，包含 CSS、内嵌图片 CSS、背景、skill 和实测哈希清单。
- `tools/build-release.py --version <版本>`：生成确定性发布包；同版本有差异则拒绝。
- `tools/sync-consumer.py --project-root <项目根> --target <项目内目录> --version <版本>`：复制固定发布包、写 `visual-system.lock.json`；加 `--check` 核验消费副本。

消费者加载自己的固定副本，不跨仓 import，不用线上 CDN。同步命令还会在消费项目 `.agents/skills/mayf3-visual-style` 建立指向该项目内固定副本的相对链接，克隆到其他机器仍可使用。Learn、Map、DIY Lab 使用独立 CSS 与图片；现有工作台服务可把 `seaside.inline.css` 嵌入已放行的 CSS 文件。

该仓库只负责网站视觉。课程内容、地图发布包、DIY 项目、播客编辑状态，以及 Remotion 视频生产与第三方动画效果仍由各领域仓库负责。

新版本先验证各产品桌面和窄屏，再分别显式升级。主题升级不自动发布网站。


## Design Intelligence V3（draft）

V3 不是新主题，而是一套面向 Coding Agent 的设计操作系统。发布包 0.1.0 保持原样，V3 内容为 draft/preview，等待设计验收。

- `docs/design-philosophy-v3.md`：权威设计哲学（用户任务、主对象、状态感知、编辑式构图、中文排版、表现力边界）。
- `docs/product-archetypes.md`：A 决策编排 / B 内容生产分发 / C 编辑知识学习 / D 创作画布四类原型；A/B 已验证。
- `docs/layout-grammar.md`：空间语言、状态带、检查器、表格、按钮与 Token 映射。
- `docs/ui-projection-model.md`：BusinessState → UIProjection 模型、不变量与现有 Lean 证明的对应。
- `docs/release-and-consumption-v3.md`：版本、不可变发布、消费者升级与安全边界。
- `docs/research/`：第三方设计工程研究与机器可读能力矩阵；`ATTRIBUTION.md` 记录来源与许可。
- `skills/mayf3-design/`：短入口 + 8 个按任务加载的模块，替换“给 body 加海景类”的旧工作方式。
- `src/v3/`：V3 语义 Token 与 Foundation CSS，浅色默认采用 Sky Air 的浅天蓝画布、白色面板和蓝色操作态；`tools/sync-v3-preview.py` 写入消费者并生成 lock。
- `registry/patterns-v3.json`：V3 模式注册表，状态严格区分 preview/planned；不把预览说成稳定实现。

[组件展示页](docs/ui-elements-showcase.html) 和[任务列表密度对照](docs/density-comparison.html) 直接加载 V3 样式。

### 可交互示例

从仓库根目录打开以下 HTML 即可试用。三个示例共用 V3 主题。

| 示例 | 可以验证的交互 |
| --- | --- |
| [配色与排版试用](docs/studio.html) | 用中文任务切换画布、主操作色、标题字体、字号与密度，查看四组文字对比度。 |
| [任务执行追踪](docs/trace-inspector.html) | 从一条执行记录打开步骤证据，返回原记录或切换其他任务。 |
| [素材容量与批量选择](docs/asset-selection.html) | 按分类筛选、勾选并移出示例素材，核对容量变化并撤销。 |

接入已有项目时，可用 `python3 tools/sync-v3-preview.py --public <目录> --with-patterns` 复制原生 Web 组件。各组件接受宿主传入的数据，示例页可离线运行。数据格式和事件见[组件接入说明](docs/native-patterns.md)。

跨产品审查入口在 `mayf3-hybrid-workbench`：`pnpm build:workbench` 后打开 `/design-review/`（Storybook story: Design Review/V3 Console）。六个候选、原版对照、1440/1024/768/390、五状态、浅深主题与独立评审结果都在同一页。

## 已接入的消费端

| 项目 | 固定副本位置（相对各项目根目录） |
| --- | --- |
| interactive-learning-lab | `platform/public/vendor/mayf3-visual/0.1.0/` |
| ai-academic-podcast-map | `assets/vendor/mayf3-visual/0.1.0/` |
| diy-lab | `assets/vendor/mayf3-visual/0.1.0/` |
| boke / podcast-workbench-v2 | 工作台根下 `dist/vendor/mayf3-visual/0.1.0/`；主题嵌入既有样式 |

消费项目的 `.agents/skills/mayf3-visual-style` 指向各自项目内的固定副本。开发机还可以把本仓库 `skills/mayf3-visual-style` 链接到自己的 Codex skills 目录，作为编辑共享源时的入口。

## 0.1.0 验证范围

已进行固定发布包一致性校验、消费副本篡改拒绝、同版本改写拒绝，以及 skill 格式检查。四个产品均检查了桌面和390px页面；同时检查 Learn 内置实验、地图节点、DIY 详情与搜索、工作台编辑入口。详见 `verification/acceptance.json`。

这些是本机源码与预览检查；线上发布由各项目自己的发布流程执行。
