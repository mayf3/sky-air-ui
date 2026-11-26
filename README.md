# Mayf3 统一视觉

以 Learn 当前海景与纸面画风为基准的跨项目视觉仓库。网站代码继续分散维护；背景、视觉变量、基础样式和 agent 使用规范在此统一版本化。

私有源仓库：[mayf3/mayf3-visual-system](https://github.com/mayf3/mayf3-visual-system)。

- `src/`：可编辑的视觉变量与基础 CSS。\n- `packages/react/`：React 组件实现（React Aria Components 行为层 + Mayf3 视觉层）；Button、TextField、SelectField、Dialog、Tabs、Switch、StatusBadge 七个组件已通过构建、单元测试、浏览器与可访问性验收，标记为 stable；package 本身不发布，消费由各项目显式决定。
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
