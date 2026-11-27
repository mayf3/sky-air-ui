# Premium Agent UI

基线为 PR #4 的 93058b812675a6582229d175a165b23b5a7e65a2。本轮在 Sky Precision 材质和语义角色上增加产品组件，三个方向运行同一套工作区、数据与交互。

## 打开对照工作台

```sh
pnpm install --frozen-lockfile
pnpm tokens:build
pnpm --filter @mayf3/workbench exec storybook dev -p 6007 --host 127.0.0.1 --no-open
```

打开 [Premium UI / Source-inspired Comparison](http://127.0.0.1:6007/?path=/story/premium-ui--source-inspired-comparison)。顶栏可切换三个方向、桌面 1440、平板 768、移动 390、浅深模式和密度。宽度是画布上限，截图在对应的真实浏览器视口采集。切换方向或查阅控件状态时，本地任务及未提交草稿留在当前工作区。基础控件区的状态选择器展示样式，实际 keyboard、hover、pressed、Focus 也可直接操作。顶栏「精修前」打开原 Sky Precision 工作区。

## 三个候选方向

| 方向 | 共享 Token 的处理 | 优先对照 |
| --- | --- | --- |
| Untitled-inspired | 清晰的字重梯度，较大窗口圆角和较饱满的按钮层次，保留细边与独立焦点 | 按钮、Label / Description / Error、Dialog |
| Beautiful-inspired | 紧凑圆角，较细标题，冷蓝底面、实线分组、等宽读数和克制的局部高亮 | 任务、审批、工具输入及结果 |
| Mayf3 Hybrid | Sky Blue 保留为动作和状态品牌色，结合清晰的分区、局部漫射光和工作台密度 | 当前执行、审批决策、长页面阅读顺序 |

三套方向均显示 24 个活跃任务、94.2% 自动恢复率、18/21 本周交付。Agent A/B/C 的初始任务和进度分别为「语义 Token 整理」100%、「交互组件适配」68%、「Playwright 回归测试」82%。操作与结果在本地模拟，重载画布会恢复固定数据。

## 源码审计与 Token 映射

[源码分析](../references/premium-ui-source-analysis.md) 记录七个项目的固定实现路径、继承方式、Token 映射和取舍。[依赖和许可证](../references/DEPENDENCY_LICENSE_AUDIT.md) 核对组件 Registry、MIT 授权及商业图标边界。项目复用现有 Mayf3 图标与 React Aria 组件。外部源码、素材、字体和依赖增量均为零。

| 层 | Token | 用途 |
| --- | --- | --- |
| 蓝色原语 | blue-50 至 blue-900 | 主题在此构建品牌明暗端点。组件读取语义 accent、surface 和 text。 |
| 冷中性色 | premium-neutral-canvas/surface/raised/sunken、text-primary/secondary/muted、border-subtle/default | 为冷白、冰蓝和暗色底面提供相同角色。 |
| 圆角 | premium-radius-chip/control/card/panel/window/pill | 从状态、小控件、共享表面到浮层窗口逐级区分。 |
| 高度 | premium-elevation-hairline/button/card/raised/overlay | 内高光、接触影、环境影重用 Sky Precision 组合。普通记录只用共享边界。 |
| 排版 | premium-type-display/heading/body/caption/label/mono/numeric | 分开页面、章节、标签、说明和技术读数。百分比、时间和数量使用等宽数字。 |
| 动效 | 既有 motion duration 与 easing、Premium Tabs 标记尺寸 | RAC 保有焦点与选择。滑动背景只表达选择变化。任务数量更新使用短淡入，进度使用定宽轨道与状态文字。 |

Token 从 [src/tokens.json](../src/tokens.json) 生成，再由独立预览的 [主题映射](../workbench/stories/premium-agent/themes.css) 选取角色。审计时可对照 [Surface & Lighting](SURFACE_LIGHTING_SYSTEM.md)。作用域位于画布的 body，React Aria Portal 同时取得方向、密度、颜色和文字方向。

## 工作区行为

- 当前执行区显示 Agent B 的公开阶段和执行进度。任务表可暂停与继续，活动时间线记录对应的状态变化。
- 高风险审批在操作旁显示负责人、后果和范围。确认对话框默认落焦到取消，Escape 返回触发按钮。批准只改变模拟任务和差异记录。
- 工具调用原位展开输入、输出与错误，重试结果更新交付验收与活动时间线。交付摘要可定位到工具与变更证据，保留未解决风险和后续责任人。
- 发起任务区提交意图、上下文和执行方式，附件只记录本地文件名。Enter 换行，Ctrl / ⌘ + Enter 加入本地队列。新增任务在同一张任务表中出现。
- [八类 Agent 组件规范](AGENT_PRODUCT_COMPONENTS.md) 给出 API、状态、数据、无障碍与验收。注册表将其标记为 Preview，业务写入由未来接入方的服务模型决定。

## 构建与验收

```sh
pnpm verify
pnpm build:workbench
WORKBENCH_TEST_PORT=4185 pnpm test:browser
```

最终通过 `pnpm verify`、Storybook 构建、Vitest 43/43 和 Playwright 98/98。新增 25 项浏览器测试，20 次 Premium axe-core 检查零违规。73 项旧用例连同其截图基线全部回归通过。视觉方向切换保留当前草稿，验证了高低风险审批、失败重试、时间线、交付证据、Portal、RTL 和减弱动效。

旧工作台的两颗固定状态示例按钮分开声明色面和顶层高光，避免 Storybook 在共享 CSS 分包时由背景简写清除高光。原截图基线以原样回归。[机器可读的验收记录](../verification/premium-agent-ui-v1.json)

浏览器证据与截图采用本机 macOS Chromium。系统字体和亚像素轮廓存在平台差异。审批、工具与任务均使用模拟场景。工作台的任何操作都不会执行仓库命令或向服务器发送文件。


## 视觉截图与前后对照

| 方向 | 1440 浅 / 深 | 768 浅 / 深 | 390 浅 / 深 |
| --- | --- | --- | --- |
| Untitled-inspired | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-untitled-desktop-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-untitled-desktop-dark-darwin.png) | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-untitled-tablet-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-untitled-tablet-dark-darwin.png) | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-untitled-mobile-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-untitled-mobile-dark-darwin.png) |
| Beautiful-inspired | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-beautiful-desktop-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-beautiful-desktop-dark-darwin.png) | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-beautiful-tablet-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-beautiful-tablet-dark-darwin.png) | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-beautiful-mobile-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-beautiful-mobile-dark-darwin.png) |
| Mayf3 Hybrid | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-desktop-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-desktop-dark-darwin.png) | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-tablet-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-tablet-dark-darwin.png) | [浅色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-mobile-light-darwin.png) / [深色](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-mobile-dark-darwin.png) |

| 共同视口 | PR #4 精修前 | Premium 精修后 |
| --- | --- | --- |
| 1440 Light | [Sky Precision 桌面](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-desktop-light-darwin.png) | [Mayf3 Hybrid 桌面](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-desktop-light-darwin.png) |
| 390 Dark | [Sky Precision 移动](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-mobile-dark-darwin.png) | [Mayf3 Hybrid 移动](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-hybrid-mobile-dark-darwin.png) |

在实际 Chromium 页面中对照三方向的桌面与移动深浅版，并核对原 Sky Precision。修复后桌面任务表紧接工具区，审批和时间线形成可独立阅读的一列。390px 导航缩成两行，任务的状态徽标可单行，活动长文本在保留时间列的情况下换行。

[高风险确认对话框](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-approval-dialog-mobile-dark-darwin.png) · [控件焦点](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-controls-focus-mobile-dark-darwin.png) · [控件禁用](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-controls-disabled-mobile-dark-darwin.png) · [工具失败](../workbench/e2e/premium-agent.spec.ts-snapshots/premium-tool-failure-desktop-light-darwin.png)
