# Premium Agent UI 依赖与许可证审计

审计比对 PR #4 的基线 93058b8。Premium 对照使用现有 React、React Aria、TypeScript、Storybook、Playwright 和 axe-core。参考项目用于设计研究，外部依赖、源码、图标、字体或 Registry 载荷的增量均为零。原有 React Aria 对外行为层与 npm 锁文件沿用基线。具体组件、映射和取舍见 [源码审计](premium-ui-source-analysis.md)。

## 参考仓库

| 项目 | 源码许可证与授权边界 | 源清单与负担 | 本轮决定 |
| --- | --- | --- | --- |
| Untitled UI React | [公开组件 MIT](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/LICENSE)，版权归 Untitled UI。公开仓库的组件与 [Pro 商业条款](https://www.untitledui.com/license) 边界独立。官方条款的 Open-source Components 段也将明确标记的 MIT 组件交由 MIT 条款。 | [公开清单](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/package.json) 同时包含 React、React Aria、Tailwind、Motion、专用图标与 Next。 | 从 Free 实现抽取工艺和状态关系。没有访问认证 Pro Registry，也没有迁移其 React、Tailwind 或 TypeScript 版本。 |
| Beautiful UI | [MIT](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/LICENSE)，版权归 Shane Levine。独立包的许可证由其权利人提供。 | [应用清单](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/package.json) 含 Next、Motion、glimm、shadow-plugin、Iconoir 等。[侧栏项](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/sidebar-nav.json) 声明 Central Icons。[Prompt 项](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/prompt-bar.json) 声明 glimm。 | 根据真实 Agent 任务和审批设计自有 TSX/CSS，复用本地图标，不执行 Registry 安装。 |
| Intent UI | [公开仓库 MIT](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/LICENSE)，版权归 Irsyad A. Panjaitan。[Design 商业入口](https://design.intentui.com/docs/getting-started) 使用授权 Registry，公开源的 MIT 许可不扩张到该入口资源。 | [项目清单](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/package.json) 由 React Aria、Heroicons 和样式工具组成。固定 Git 快照在 4.x 分支，项目清单的版本字段并非 Mayf3 兼容性承诺。 | 参考状态映射、技能结构和组件选择顺序。保留本地行为层。 |
| Coss UI | [MIT](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/LICENSE)，版权归 coss.com 与 Origin UI。 | [组件包清单](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/package.json) 使用 Base UI 1.9.0、Lucide 和一套 Tailwind 约束。 | 只参考边缘、状态和组合方式。 |
| Motion Primitives | [MIT](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md)，版权归 ibelick。源站 README 将代码描述为 Beta。 | [项目清单](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/package.json) 声明 motion ^11.12.0；[Animated Background 项](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/public/c/animated-background.json) 直接声明 motion。 | 源码研究锁定到提交。产品指示器用现有 React Aria 和短 CSS 过渡。若将来单独评估运行时，需固定确切版本。 |
| NumberFlow | [MIT](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/LICENSE.md)，版权归 Maxwell Barvian。 | 固定快照中 [核心](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/packages/number-flow/package.json) 和 [React 封装](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/packages/react/package.json) 均为 0.6.2。涉及 Web Components、分部位动画和 esm-env。 | 使用等宽数字、可读文本和普通进度过渡，避免按位滚动。 |
| Sonner | [MIT](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/LICENSE.md)，版权归 Emil Kowalski。 | [源码清单](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/package.json) 的版本是 2.0.8，React 与 React DOM 为 peer。Toast 队列会引入额外的生命周期、手势与键盘语义。 | 保留现有工作台通知能力。操作结果同时留在相关业务区中。 |

## Central Icons 隔离

Beautiful UI 的 [SidebarNav](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/SidebarNav.tsx#L3-L16) 直接从 `@central-icons-react/round-outlined-radius-2-stroke-2` 导入多个图标。本轮读取的 [上游锁文件](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/package-lock.json) 解析为 1.1.315 并指向该包自己的 LICENSE.md。[官方包说明](https://github.com/Iconists/central-icons-react) 提供商业购买与安装通道。Beautiful UI 的 MIT 根许可证未授予这些图标的权利。Mayf3 导航复用 [仓库现有 Icon](../workbench/stories/visual-directions/Icon.tsx)，整个实现不依赖商业图标或密钥。

若未来交付直接包含第三方 MIT 原码或其重要部分，应按各自 LICENSE 保留对应版权与许可文本。本轮提交的是独立实现和来源链接，因此上游组件或图标的版权声明列在本报告中。

## 已讨论的其他范围

| 项目 | 授权或技术边界 | 本轮状态 |
| --- | --- | --- |
| Animate UI | [MIT + Commons Clause 原文](https://github.com/imskyleen/animate-ui/blob/9873c628afdcdb030e74dc2930774a2aa473bd39/LICENSE.md)。条件单独于 MIT 标准授权。 | 沿用前轮对条款的审计，零复制与分发。 |
| React Bits | [MIT + Commons Clause v1.0 原文](https://github.com/DavidHDev/react-bits/blob/a30a9da9b40a91c5672fc8cd77785719e8e5b1e6/LICENSE.md)。许可内容含移植版本提示。 | 零复制与分发。 |
| Paper Shaders | [Apache-2.0 原文](https://github.com/paper-design/shaders/blob/e7003a2d4e6e932e30b8fa11ec1239e6ea48e16a/LICENSE)。前轮研究固定快照核心与 React 包均为 0.0.82。 | 零新增依赖。若后续立项使用，安装版本和硬件性能证据各自固定。 |
| Tactile Glass UI | [MIT 原文](https://github.com/uixninja/tactile-glass-ui/blob/ccfee6792a9556ffa266a52fe7d0a429e94c8210/LICENSE)。 | WebGL 作为独立实验的技术选项，不参与当前组件运行时。 |

前轮固定提交、版本和源文件记录见 [Sky Precision 组件拆解](component-source-analysis.md)。

## 依赖差异复核

```sh
git diff --exit-code 93058b812675a6582229d175a165b23b5a7e65a2 -- package.json packages/react/package.json workbench/package.json pnpm-lock.yaml pnpm-workspace.yaml
```

该比较直接核对工作区清单、包清单与锁文件，源审计链接用于复核外部项目的许可证和出版物。
