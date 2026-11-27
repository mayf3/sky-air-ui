# Sky Precision 视觉精修

## Visual Audit

审计基线为 PR #3 提交 2a8c3974716a3a15e3550fc75a357c0ec3759714。逐项核对 Token、主题、七个组件的 CSS 与 React Aria 接口、Storybook 作用域、验收用例，并检查 Sky Air 的桌面截图。以下位置均指基线。

| 等级 | 观察与源码证据 | 修改方向 | 现有主题影响 |
| --- | --- | --- | --- |
| 主要 | 特色区的轨道与浮块全部置于 aria-hidden，轮廓描述不了当前 Agent 的工作。[Workspace.tsx:115–137](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/workbench/stories/visual-directions/Workspace.tsx#L115-L137) | 换成来自任务数据的进度、交付与待确认摘要，让主操作直接打开执行中任务。 | 精修对照采用新 Hero 编排。PR #3 入口沿用原内容。 |
| 主要 | 基础面板、统计卡与控件卡密集使用近似圆角和阴影。按钮已有内高光，部分主题也有复合投影，但 Token 未区分光源、接触影与环境影。[themes.css:51–87](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/workbench/stories/visual-directions/themes.css#L51-L87) | 用边、内高光、接触影和环境影组合出层级。统计项共享底板，次要区域减少卡片边缘。 | 新材质规则显式选择后生效。 |
| 主要 | TextField 和 SelectField 共用较深的默认边线。输入默认、悬停与焦点的层次较接近。[styles.css:169–219](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/packages/react/src/styles.css#L169-L219) | 区分静止轮廓、悬停、焦点、错误、只读和不可用。 | 保留 React Aria 的状态与事件。 |
| 主要 | React 组件 CSS 已用语义色，PR #3 的主题文件负责具体色值。校验脚本只检查共享 CSS 的十六进制和 RGB 字面量，未覆盖新增工作台 CSS 与复合投影。[check-tokens.mjs](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/tools/check-tokens.mjs) | 扩展对材质 Token、引用和 raw color 的验证。 | 差异检查覆盖已发布制品。 |
| 细节 | 页面与特色区共用展示标题模型。数值和进度已使用等宽数字，时间线尚未统一。[workspace.css:282–312](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/workbench/stories/visual-directions/workspace.css#L282-L312) · [数据区](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/workbench/stories/visual-directions/workspace.css#L400-L494) | 分别校准标题字重、说明行高与数据字距。时间与数值统一等宽数字。 | 排版改动只服务精修页面。 |
| 主要风险 | Dark 和 Portal 已通过 PR #3 的 body 作用域和浏览器验收。把精修 Token 只放在局部工作区将令 React Aria Portal 失去主题。[Comparison.stories.tsx:63–82](https://github.com/mayf3/mayf3-visual-system/blob/2a8c3974716a3a15e3550fc75a357c0ec3759714/workbench/stories/visual-directions/Comparison.stories.tsx#L63-L82) | 精修开关与色彩模式同挂独立画布的 body。检查展开后的浮层主题与焦点。 | 新旧 Story 各有画布，并回归 PR #3 的全量基线。 |

## 对照工作台

从仓库根目录启动工作台。

```sh
pnpm install --frozen-lockfile
pnpm tokens:build
pnpm --filter @mayf3/workbench dev
```

- [本机 Storybook 对照](http://127.0.0.1:6006/?path=/story/visual-directions-sky-precision--comparison) 提供「精修前」「精修后」「并排」和明暗切换。单画布视图中，1440、768、390 是最大内容宽度。并排时两个画布按可用空间等宽布局，各自保有操作状态。切换色彩模式会重载画布。
- [全宽精修画布](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-precision--workspace&viewMode=story&args=variant:after) 将整个窗口给工作区。[控件状态](http://127.0.0.1:6006/iframe.html?id=visual-directions-sky-precision--control-states&viewMode=story&args=variant:after) 便于逐一查看鼠标和键盘状态。
- 这组对照的精修前使用 PR #3 的 Sky Air 表面语言，并补上与精修后相同的业务摘要。原始六套 Story 及基线仍可单独打开。[六方案对照](http://127.0.0.1:6006/?path=/story/visual-directions-sky-blue--comparison)

## 组件及工作区变化

| 对象 | 校准 |
| --- | --- |
| Button | 主按钮垂直亮度渐变、顶边内亮、接触影。悬停上移 1 px，按压下移 1 px 并切换为凹入影。焦点单独描边，减弱动效时取消位移。 |
| TextField | 较轻的默认边界和凹入层次。悬停、Focus、只读、Disabled 和 Invalid 分用角色。 |
| SelectField | 与 TextField 共享边缘体系。打开后的表面、列表焦点与已选项通过不同角色区分。 |
| Dialog | 使用层级最高的复合投影，提升阅读聚焦。Focus、Escape、回焦及根节点状态仍由 React Aria 控制。 |
| Tabs | 选中底色和短标线承担不同指示，Focus 独立。 |
| Switch | 凹入轨道和有接触影的滑块表达层次。开关状态同时改变位置和色面，RTL 镜像。 |
| StatusBadge | 状态文字、点与细轮廓形成稳定紧凑的识别面。 |
| AppShell、PageHeader | 侧栏、顶栏与内容层明确分开。标题字号、字重、字距与辅助信息分开校准。 |
| Hero | 唯一 L2 采用静态局部亮面，阅读顺序为执行进度、交付、人工确认。Agent 名称、任务和数据源与表格一致。 |
| Metric、Progress、Timeline、DataTable | 三个统计项共享同一表面。任务、状态、进度按列阅读。时间与数值应用等宽数字，移动端保留原数据。 |
| EmptyState | 搜索无匹配时，保留在任务区内并提供清除筛选。 |

[新增 Token、组合规则与治理](SURFACE_LIGHTING_SYSTEM.md) · [九个组件库的真实源码与许可证分析](../references/component-source-analysis.md)

## 验收与复现

```sh
pnpm verify
pnpm build:workbench
WORKBENCH_TEST_PORT=4184 pnpm test:browser
```

最终通过 `pnpm verify`、Storybook 构建、Vitest 43/43 与 Playwright 73/73。新增 20 个浏览器用例和 26 张截图，13 次新增 axe-core 审计均无违规。

剖析使用构建后的静态 Storybook。在独立终端启动本机静态服务，再从根目录运行剖析脚本。

```sh
pnpm --dir workbench exec http-server storybook-static -a 127.0.0.1 -p 4186 --silent
node tools/profile-sky-precision.mjs
```

每个组合执行 3 次，单次做 6 次真实输入和一次滚轮滚动。报告给出从输入到后续一帧的 P95、CDP 主线程 TaskDuration/LayoutDuration/ScriptDuration 的中位数，以及交互窗口长任务数量。390 px 采用 4× CPU 降速；这是一轮本机 Chromium 合成测试，数值受宿主负载和刷新节奏影响。

| 视口 | 输入后续帧 P95（前 / 后） | CDP 主线程任务中位数（前 / 后） |
| --- | --- | --- |
| 1440 | 30.8 / 33.1 ms | 86.83 / 110.86 ms |
| 768 | 30.8 / 31.6 ms | 83.98 / 71.39 ms |
| 390 · 4× CPU 降速 | 33.5 / 34.7 ms | 242.04 / 244.76 ms |

精修后的每个采样窗口均未出现 50 ms 以上长任务，工作区未观察到 Canvas、视频或持续动画。桌面样本的主线程任务中位数增加约 24 ms，数据为整批六次输入和一次滚动的累积耗时。采用三次采样描述这组浏览器场景，未将结果外推为设备性能结论。

## 截图前后对照

| 视口与色彩 | 精修前 | 精修后 |
| --- | --- | --- |
| 1440 Light | [Sky Air](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-before-desktop-light-darwin.png) | [Sky Precision](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-desktop-light-darwin.png) |
| 1440 Dark | [Sky Air](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-before-desktop-dark-darwin.png) | [Sky Precision](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-desktop-dark-darwin.png) |
| 768 Light | [Sky Air](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-before-tablet-light-darwin.png) | [Sky Precision](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-tablet-light-darwin.png) |
| 768 Dark | [Sky Air](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-before-tablet-dark-darwin.png) | [Sky Precision](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-tablet-dark-darwin.png) |
| 390 Light | [Sky Air](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-before-mobile-light-darwin.png) | [Sky Precision](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-mobile-light-darwin.png) |
| 390 Dark | [Sky Air](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-before-mobile-dark-darwin.png) | [Sky Precision](../workbench/e2e/sky-precision.spec.ts-snapshots/workspace-after-mobile-dark-darwin.png) |

[按钮、输入和浮层截图目录](../workbench/e2e/sky-precision.spec.ts-snapshots/) · [机器可读验收记录](../verification/surface-lighting-v1.json)

桌面先读任务进度，再读横向指标和共享面板里的任务与时间线。768 px 把侧栏折为顶部导航，精修后仍保留紧凑的双栏特色区。390 px Dark 使用纯色底板，68% 进度、待人工确认和主操作在可见层次上彼此分开。已在 Chromium 打开这些渲染和控件状态截图。

## 剩余风险

- 截图基线来自 macOS Chromium。不同系统字体回退和浏览器的次像素绘制会影响字形与细线，当前证据未覆盖 Safari、Firefox 或实体低端机。
- 性能数据只覆盖固定工作区示例和搜索、滚动。当前实现使用静态 CSS 和浮层纯色回退，未引入 Shader 或 GPU 滤镜。
- 按钮、字段及组件源码保留原 API 和 React Aria 适配。精修的颜色和复合深度受独立画布属性控制，旧预览和正式 Seaside 通过回归覆盖。
