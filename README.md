# Mayf3 统一视觉

**Sky Air 3.3 · Mac 海景版** 是一套可跨项目复用的 Web 组件库。原生 HTML 和 React 共用一套配色、排版和交互样式，从桌面窗口到手机单栏都能使用。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/views/sky-air-3.3/overview-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="docs/views/sky-air-3.3/overview.png">
  <img src="docs/views/sky-air-3.3/overview.png" width="100%" alt="Sky Air 组件目录，左侧按用途导航，右侧展示海岸灯塔、按钮、状态标签和表单">
</picture>

[日间海岸](docs/views/sky-air-3.3/overview.png) · [月夜灯塔](docs/views/sky-air-3.3/overview-dark.png) · [分享长图](docs/views/sky-air-3.3/Mayf3-Sky-Air-3.3.png) · [接入指南](#选择接入方式)

## 手机上的组件与应用

目录收进工具栏，表单排成单列。下面依次是深色组件目录、React 下拉菜单和课程邀请函编辑器。

<p align="center">
  <a href="docs/views/sky-air-3.3/mobile-dark.png"><img width="32%" src="docs/views/sky-air-3.3/mobile-dark.png" alt="深色组件目录，月光照在海岸灯塔上"></a>
  <a href="docs/views/sky-air-3.3/mobile-controls.png"><img width="32%" src="docs/views/sky-air-3.3/mobile-controls.png" alt="React 下拉菜单展开，已选中研究方法"></a>
  <a href="docs/views/sky-air-3.3/mobile-invitation.png"><img width="32%" src="docs/views/sky-air-3.3/mobile-invitation.png" alt="课程邀请函编辑器，表单下方显示带海景封面的邀请函"></a>
</p>

## 桌面工作区

在配色试用台调整主色、字号和行距，实时查看任务列表与文字对比度。在素材清单中按类型筛选文件，勾选后查看合计大小。

<p align="center">
  <a href="docs/views/sky-air-3.3/studio.png"><img width="49%" src="docs/views/sky-air-3.3/studio.png" alt="浅色配色与排版试用台，预览青绿主色和文字对比度"></a>
  <a href="docs/views/sky-air-3.3/assets.png"><img width="49%" src="docs/views/sky-air-3.3/assets.png" alt="深色素材清单，侧栏按文件类型展示容量，右侧已选中两个文件"></a>
</p>

截图来自 3.3 预览版，使用演示数据。点击图片查看原图，或前往[交互示例](#可交互示例)了解操作方式。

## Sky Air 3.3 · Mac 海景版

克隆仓库后在浏览器打开[组件总览](docs/ui-elements-showcase.html)。按 ⌘K 或 Ctrl K 搜索组件，切换尺寸、密度或外观，展开“代码”即可取用 HTML。示例需要 V3 基础样式，接入方负责交互和业务数据。

当前预览版本为 `3.3.0-preview.1`。每个项目可独立选择版本，保留自己的页面结构和内容。演示中的[海景照片](assets/seaside-hero.jpg)和[昼夜灯塔插画](docs/coast.svg)不会随基础样式自动引入。

### 选择接入方式

- **原生 Web**　按[同步和升级说明](docs/native-patterns.md)把样式固定在消费项目内。需要执行追踪、容量条与批量选择时，加 `--with-patterns`。只在目标区域加 `.mf3`，可在同一节点设置 `data-theme="dark"`。
- **React**　运行 `pnpm --filter @mayf3/workbench dev`，在 **Foundation / Sky Air** 下打开 **Controls** 或 **Workspace**，分别试用七个组件或编辑课程邀请函。按 [React 接入说明](packages/react/README.md)显式加载 V3、组件样式与 Sky Air 映射。默认 React 外观不变，包未发布到 npm。
- **从 3.2 升级**　[3.2.0-preview.1 基线](https://github.com/mayf3/mayf3-visual-system/tree/4873c84c152533afadef74a5ea5f5d92501dcf7c)保留旧版交互目录。3.3 桌面按钮最小高度由 32 / 40 / 48 调为 28 / 34 / 42 px，640 px 及以下保留至少 40 px。核对固定行高、表单、焦点环和暗色覆盖后，再更新项目副本与锁文件。详见[设计取舍](docs/PRODUCT.md)和[尺寸与语义变量](docs/layout-grammar.md)。

此预览未改动 `0.1.0` 发布包，未自动升级任何消费项目或部署网站。

React 共享源码由本仓提供；Hybrid 工作台保留自己的本地组件副本。两者虽然都标为
`@mayf3/ui-react@0.1.0`，导出内容并不相同，也没有可按此版本直接安装的 npm 发布。
采用方式和固定出处见 [React 源码身份说明](packages/react/README.md#source-identity-and-adoption)。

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

私有源仓库为 [mayf3/mayf3-visual-system](https://github.com/mayf3/mayf3-visual-system)。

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
- `src/v3/`：V3 语义 Token 与 Foundation CSS，浅色默认采用 Sky Air 的冷灰画布、白色面板和海蓝操作态；`tools/sync-v3-preview.py` 写入消费者并生成 lock。
- `registry/patterns-v3.json`：V3 模式注册表，状态严格区分 preview/planned；不把预览说成稳定实现。

[组件展示页](docs/ui-elements-showcase.html) 和[任务列表密度对照](docs/density-comparison.html) 直接加载 V3 样式。

### 可交互示例

从仓库根目录打开以下 HTML 即可试用。各页共用 V3 主题。

| 示例 | 可以验证的交互 |
| --- | --- |
| [任务列表密度对照](docs/density-comparison.html) | A 保留原始行距，B 联动控件与行高。切换档位可查看实测值。 |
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
