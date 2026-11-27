# Sky Blue Expressive 视觉校准

基线是 [PR #2](https://github.com/mayf3/mayf3-visual-system/pull/2) 的 `9a6d6c55dd2cd16c570bebc0acf8bfc5c04fddda`，开发分支是 `codex/sky-blue-expressive-v1`。六套候选沿用同一套 React 工作区内容、交互和视口，默认使用 Light、Expressive、Comfortable 与 Subtle 动效。

## 打开工作台

在仓库根目录运行：

```sh
pnpm install --frozen-lockfile
pnpm tokens:build
pnpm --filter @mayf3/workbench dev
```

直接打开 [Storybook 对照工作台](http://127.0.0.1:6006/?path=/story/visual-directions-sky-blue--comparison)。在页面顶部快速切换方案，通过「浅色 / 深色」切换明暗，用「桌面 / 移动」调整工作区宽度。浏览器截图采用 1440 × 900 和 390 × 844 两种视口。展开「查看 Token 差异」即可同时查看六套方案的实际值。Storybook 工具栏可调整密度与方向。

也可以打开独立画布：[Sky Air](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-blue--comparison&args=direction:air) · [Sky Editorial](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-blue--comparison&args=direction:editorial) · [Sky Aurora](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-blue--comparison&args=direction:aurora) · [Sky Tech](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-blue--comparison&args=direction:tech) · [Sky Warm](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-blue--comparison&args=direction:warm) · [Sky Bloom](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-blue--comparison&args=direction:bloom)。

## 六套视觉方向

| 方案 | 层次与排版 | 边缘与表面 | 适合优先比较的界面 |
| --- | --- | --- | --- |
| A · Sky Air | 清透天蓝与冰白，清晰的标题及数值层次 | 柔和高光，中等圆角，浮层与纸面轻微分离 | 首屏工作区、按钮焦点、统计卡 |
| B · Sky Editorial | 蓝白配以衬线标题，强调字号对比与留白 | 直锐边缘、纸面层次、线条分组 | 页面标题、活动时间线、表单 |
| C · Sky Aurora | 冰蓝、青色与淡紫集中用于关键表面 | 柔边与渐变，普通表面保持平静 | 特色区、数据卡、弹层的可读性 |
| D · Sky Tech | 更鲜明的蓝色，等宽数据形成明确节奏 | 小圆角与清晰描边，弱化浮起感 | 任务表格、进度条、选中项 |
| E · Sky Warm | 天蓝主导，少量暖色分出辅助层次 | 暖白与浅蓝并置，卡片使用暖色短阴影 | 空态、提示、任务状态 |
| F · Sky Bloom | 浅蓝、淡紫突出主题与图标关系 | 胶囊控件、较大卡片圆角、柔和表面 | 按钮矩阵、选择器、特色区 |

比较页固定显示活跃任务 **24**、自动恢复率 **94.2%**、本周交付 **18/21**。三条任务分别为「语义 Token 整理」Agent A、已完成、100%，「交互组件适配」Agent B、执行中、68%，以及「Playwright 回归测试」Agent C、待确认、82%。

### Token 对照

见 [预览主题样式](../workbench/stories/visual-directions/themes.css)。色彩声明集中在主题层，既有组件从自身的语义角色读取这些值。密度沿独立控制高度轴计算。

| 方案 | 画布 Light / Dark | 主色 Light / Dark | 控件 / 面板 / 特色圆角 | 标题字族首选 |
| --- | --- | --- | --- | --- |
| Sky Air | `#eef7ff` / `#10213a` | `#0b5fba` / `#8ccaff` | 10 / 18 / 24 px | Avenir Next |
| Sky Editorial | `#f4f7fb` / `#141e32` | `#1e56a3` / `#9bc3fa` | 4 / 6 / 6 px | Georgia、Songti SC |
| Sky Aurora | `#eff4ff` / `#151f3a` | `#1757bb` / `#9cbcff` | 12 / 20 / 28 px | Avenir Next |
| Sky Tech | `#e9f1ff` / `#0d1b34` | `#154fc5` / `#8db7ff` | 4 / 8 / 8 px | 系统等宽 |
| Sky Warm | `#f8f5f0` / `#1d2333` | `#1366ae` / `#89c6fa` | 12 / 16 / 18 px | Optima |
| Sky Bloom | `#f1f3ff` / `#191f3e` | `#3658bc` / `#a5baff` | 胶囊 / 22 / 32–28 px | Trebuchet MS |

主题配色使用 `light-dark()`，由当前浏览器的 `color-scheme` 解析。字族使用本机字体与字体回退，跨操作系统的字形和截图可能略有变化。

## 逐项试用

- **导航与数据**。从侧栏、顶栏和面包屑进入各区，点击 Tabs 或用方向键切换。统计卡、任务表、文字状态、进度与 Agent 头像使用同一组数据。移动视口保留任务、负责人、状态和进度。
- **按钮矩阵**。查看主操作、次操作、低强调、危险和图标按钮。对比小、中、大尺寸与悬停、按压、键盘焦点、禁用、加载状态。
- **控件测试设置**。编辑工作区名称、搜索代理、选择负责人并修正任务键名。可勾选包含已完成任务，改变接收范围，用开关切换自动恢复，用分段控件在「列表」与「看板」间切换，再保存验证。
- **交互演示**。「打开对话框」测试焦点约束、Escape 和焦点返回；「打开浮层」观察轻量上下文表面；悬停或聚焦「状态说明」显示 Tooltip；「更多操作」可用方向键和 Enter 复制任务摘要或标为待确认；「发送通知」演示可关闭的 Toast。
- **减弱动效**。开启系统的减少动态效果后，观察按钮、分段底板、Tabs、Switch 与弹层。交互状态仍即时可见。

## 组件源码参考

逐一阅读固定提交中的实现。吸收的是控件比例、层次和交互原则，工作台使用本仓库 React 组件和 React Aria 实现。

| 项目 | 实际源码中的做法 | 工作台采用的原则 |
| --- | --- | --- |
| HeroUI | 不同尺寸定义按压比例，图标款用方形触区，Hover、Pressed、Disabled 和 Pending 各有状态样式。 [Button 样式](https://github.com/heroui-inc/heroui/blob/9adb9c89305ed814ff160a7368b7e8575a50f790/packages/styles/components/button.css) | 保持既有按钮尺寸阶梯和按压反馈，为图标提供明确触区。 |
| Magic UI | BentoCard 将边缘、近阴影和远阴影叠在同一表面，Hover 单独改变表面色。 [BentoCard 源码](https://github.com/magicuidesign/magicui/blob/a54d9edd7bd01dfb4fa72641df2b84da449a5e35/apps/www/registry/magicui/bento-grid.tsx) | 让特色与浮动表面的层级清晰，卡片悬停只产生轻微变化。 |
| Motion Primitives | 同一布局标识让选中背景连续移到目标项，标签留在底板上方。 [AnimatedBackground 源码](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/animated-background.tsx) | Segmented Control 使用一个随选择移动的底板，缩短位移并去除回弹。 |
| Coss UI | Select 和 Popover 分离触发器、定位容器和表面，边缘短阴影与焦点、验证错误分别表示。 [Select 源码](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/select.tsx) · [Popover 源码](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/popover.tsx) | 逻辑锚点与主题材质独立，焦点环和错误边界可同时辨认。 |
| shadcn/ui | Tasks 示例分层组合工具栏、表头、表体；空结果占据同一张表。 [Tasks DataTable 源码](https://github.com/shadcn-ui/ui/blob/0e5b2e621a9ee4cf6a604bbe6c5c0d5b70561eb4/apps/v4/app/%28app%29/examples/tasks/components/data-table.tsx) | 共用任务数据和过滤逻辑，使用语义化表格，并在原有任务区展示空态。 |
| Origin UI | Switch 的短轨与圆形滑块分层，缓出曲线突出行程起点，RTL 使用反向位移。 [Switch 源码](https://github.com/meet2aman/originui/blob/76e1d806a1a71df56babd3d526e95e6f98d1b3a2/components/ui/switch.tsx) | 保持滑块移动方向与文档方向一致，选中状态同时改变位置和背景。 |

## 复现与证据

```sh
pnpm verify
pnpm build:workbench
pnpm --filter @mayf3/ui-react test
WORKBENCH_TEST_PORT=4174 pnpm test:browser
```

[自动化验收记录](../verification/sky-blue-visual-calibration.json) 汇总最终命令、通过数量、axe-core 扫描范围、截图矩阵和回归结果。[截图基线目录](../workbench/e2e/sky-blue.spec.ts-snapshots/) 对应六方案 × 两种视口 × Light/Dark。

最终复验通过 `pnpm verify`、Storybook 构建、Vitest 43/43 和 Playwright 53/53。新增的 28 项覆盖 24 张截图、交互与隔离，既有的 25 项覆盖 Seaside 和组件回归。

axe-core 扫描整份画布文档，包括打开后的 Portal。仅 Tooltip 打开期间的专项扫描关闭 axe 最佳实践规则 `region`，因为 React Aria 将提示内容挂载在主要地标外并用 `aria-describedby` 关联触发器。该次扫描保留 WCAG 规则，其他扫描使用完整规则集。

### 截图矩阵

| 方案 | Desktop 浅色 | Desktop 深色 | Mobile 浅色 | Mobile 深色 |
| --- | --- | --- | --- | --- |
| Sky Air | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-air-desktop-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-air-desktop-dark-darwin.png) | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-air-mobile-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-air-mobile-dark-darwin.png) |
| Sky Editorial | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-editorial-desktop-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-editorial-desktop-dark-darwin.png) | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-editorial-mobile-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-editorial-mobile-dark-darwin.png) |
| Sky Aurora | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-aurora-desktop-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-aurora-desktop-dark-darwin.png) | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-aurora-mobile-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-aurora-mobile-dark-darwin.png) |
| Sky Tech | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-tech-desktop-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-tech-desktop-dark-darwin.png) | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-tech-mobile-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-tech-mobile-dark-darwin.png) |
| Sky Warm | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-warm-desktop-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-warm-desktop-dark-darwin.png) | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-warm-mobile-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-warm-mobile-dark-darwin.png) |
| Sky Bloom | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-bloom-desktop-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-bloom-desktop-dark-darwin.png) | [浅色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-bloom-mobile-light-darwin.png) | [深色](../workbench/e2e/sky-blue.spec.ts-snapshots/sky-bloom-mobile-dark-darwin.png) |

### 截图人工复核

逐一查看六套方案在桌面和移动视口的 Light / Dark 全页渲染，共 24 个组合。桌面保留侧栏与并排内容区。390 px 视口中导航重排，活动时间线和控件卡纵向叠放，三个指标与任务的负责人、状态和进度均保留。实测 24 个组合的文档宽度等于视口宽度，页面级横向溢出为 0。字号和边框处理可令全页截图的内容高度略有差异。Chromium 对 24 个组合的特色区和统计卡进行了 312 处前景文字与实际背景取样，最低为 5.27:1。这个取样覆盖渐变表面。

对照中可见 Editorial 的衬线标题与细线、Tech 的网格与隔行表格、Bloom 的胶囊控件与柔和圆角。特色面板的线条也保留各自形态，从 Air 的倾斜弧线、Editorial 的平直椭圆、Aurora 的交叠弧线，到 Tech 的矩形网格、Warm 的圆角胶囊和 Bloom 的花瓣轮廓。六套方案均保留在工作台与基线中。

## 与 Seaside 的隔离

候选的入口、样式及材料保存在 `workbench/stories/visual-directions/`，以工作台为使用边界。七个 Foundation 组件继续从 `@mayf3/ui-react` 复用原有 API。此 Story 的独立画布把主题作用域设在 iframe 的 `body`，React Aria 挂到 `body` 的弹层与页面读取同一组 Token。自动化同时覆盖候选的样式与交互，以及 PR #2 已有组件和 Seaside 截图基线。

```sh
git diff --exit-code 9a6d6c55dd2cd16c570bebc0acf8bfc5c04fddda -- src packages/react releases registry workbench/e2e/visual.spec.ts-snapshots
```
