# Premium Agent UI 源码审计

以 PR #4 的 Sky Precision 为参照。审计覆盖实际组件、样式、依赖清单和许可证。下面的 Token 映射说明视觉角色如何进入 Mayf3，具体值由 Mayf3 主题定义。三套对照共用相同的组件、内容和业务状态。外部组件、图标、字体、运行时和配色值的引入量均为零。

| Repository | 固定的源码快照 | License |
| --- | --- | --- |
| [untitleduico/react](https://github.com/untitleduico/react) | [bff7606f3ce7](https://github.com/untitleduico/react/tree/bff7606f3ce705f0ba5984f383f11f865024e1f7) | [MIT](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/LICENSE) |
| [slev12397/beautiful-ui](https://github.com/slev12397/beautiful-ui) | [44a274e59839](https://github.com/slev12397/beautiful-ui/tree/44a274e598395ab61e7c96c26fda2758780253b7) | [MIT](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/LICENSE) |
| [irsyadadl/intentui](https://github.com/irsyadadl/intentui) | [2d272426eafe](https://github.com/irsyadadl/intentui/tree/2d272426eafe8fd9d3be8d39334ca824db09f4b2) | [MIT](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/LICENSE) |
| [cosscom/ui](https://github.com/cosscom/ui) | [106c20b698ca](https://github.com/cosscom/ui/tree/106c20b698cad8f7a3f549fd55747a641c8cfd40) | [MIT](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/LICENSE) |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | [120f64f6ca60](https://github.com/ibelick/motion-primitives/tree/120f64f6ca60348e251f929e9c81f11ccbe45eda) | [MIT](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md) |
| [barvian/number-flow](https://github.com/barvian/number-flow) | [c5906cf35c86](https://github.com/barvian/number-flow/tree/c5906cf35c86583e756a6b91e043291c10b416e0) | [MIT](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/LICENSE.md) |
| [emilkowalski/sonner](https://github.com/emilkowalski/sonner) | [8e4662b39255](https://github.com/emilkowalski/sonner/tree/8e4662b39255120b62138312058f5d77c0139a5e) | [MIT](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/LICENSE.md) |


## Token 名称

表中点号表示语义角色。落实到生成后的 CSS，冷调底板、表面和墨色对应 `--mf-premium-neutral-*` 并进入已有 `--mf-surface-*` 与 `--mf-color-*` 的消费路径。品牌原型 `--mf-blue-50` 至 `--mf-blue-900` 由主题映射，业务组件只读角色。

| 角色 | Mayf3 定义 |
| --- | --- |
| chip、control、card、panel、window、pill | `--mf-premium-radius-*` |
| 细边、操作控件、普通表面、抬高表面、覆盖层 | `--mf-premium-elevation-{hairline,button,card,raised,overlay}` |
| display、heading、body、caption、label、mono、numeric | `--mf-premium-type-*` 与 `--mf-premium-numeric-variant` |
| 输入边界和滑动指示器时长 | `--mf-premium-field-edge` 与 `--mf-premium-tab-duration` |

现有原语合同和组合语义继续由 Mayf3 维护。RAC 自带 SelectionIndicator 是 Intent UI 的源码做法，Mayf3 保持现有 React Aria peer 范围，采用自己的展示层处理移动底板。

## A. Untitled UI React

检查的是公开 Git 树中的 React Free 源码。表面结构与交互细节均可从公开实现复核，商业 Pro 区域的条款单独列在依赖审计中。


| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| Button | [实体层与尺寸](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/buttons/button.tsx#L12-L79)、[Loading](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/buttons/button.tsx#L185-L260) | 尺寸分别调节内边距、图标与文字间距。主按钮以 inset ring、轻阴影和遮罩内缘形成薄高光。默认加载保留内容占位，图标绝对覆盖。 | control.primary.paint、control.light.top、control.shadow.rest、control.focus.outline、radius.control | React Aria Pending、焦点、禁用和链接语义。 | 参考。保留 Mayf3 Button API。独立 hover 与 pressed，加载不扩宽，避免引入该库的图标与工具类。 |
| Input / Textarea | [Input](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/input/input.tsx#L80-L172)、[Label](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/input/label.tsx)、[HintText](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/input/hint-text.tsx)、[Textarea](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/textarea/textarea.tsx#L23-L117) | 将文字、前置图标、快捷键放进同一边缘体系。Focus 与错误各有环，禁用使用低调表面。多行输入保留独立标签和提示。 | edge.strong、surface.raised、surface.sunken、control.focus.glow、color.status.danger、label/caption | TextField 与原生输入相关联，提示、错误和可访问名称保留。 | 参考。查询入口优先复用输入组件。若快捷键可见，须实际绑定并避开 IME 合成。 |
| Select / Dropdown | [Select](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/select/select.tsx)、[SelectItem](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/select/select-item.tsx#L67-L127)、[Popover](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/select/popover.tsx)、[Dropdown](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/dropdown/dropdown.tsx) | 打开后触发器保持视觉关联。选项的检查标记与 focus ring 分开。菜单按语义安置图标、说明及方向。 | elevation.2、radius.window、color.accent.soft、color.text.secondary、control.focus.outline | React Aria 集合、方向键、选择和焦点。 | 参考。保留现有主题 Portal。长选项允许换行，避免把原实现的单行截断当作默认。 |
| Badge / Avatar | [Badge](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/badges/badges.tsx)、[Avatar](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/avatar/avatar.tsx#L91-L197) | 小号标签用受控内边界保留形状。颜色与状态标记分离，头像的图像、姓名首字母和状态饰件是独立槽。 | badge.edge、radius.chip、color.status.*、color.status.*-soft | 配图失效时切换到首字母，交互焦点依托外部控件。 | 参考。Agent 首字母和名称配对，状态文字仍可独立说明含义。 |
| Modal / Table | [Modal](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/application/modals/modal.tsx)、[Table](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/application/table/table.tsx#L43-L236) | Overlay、窗口、内容是三层，窄屏改变定位。表格只有外层 panel，一行一条细边，动作及排序放进专门列。 | color.scrim、elevation.3、radius.window、edge.subtle、space.* | React Aria Modal、Table、Column 管理焦点、列和交互。 | 参考。精修保留轻遮罩和宽度约束，避免引入全屏模糊或把每条任务做成大卡片。 |
| Tabs / Form / Theme | [Tabs](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/application/tabs/tabs.tsx#L19-L53)、[Form](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/components/base/form/form.tsx)、[主题](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/styles/theme.css)、[排版](https://github.com/untitleduico/react/blob/bff7606f3ce705f0ba5984f383f11f865024e1f7/styles/typography.css) | Tabs 分别表达 selected、hover、focus-visible。Form 薄封装矩阵。文字按尺寸、行高和字距建立层次，浅深配色通过语义角色映射。 | color.accent.soft、motion.duration.fast、type.display/heading/body/label/caption、color.surface.* | 现有 React Aria 选择和 Form 验证。 | 参考。方向间只切视觉参数。沿用 Mayf3 React、TypeScript 和样式生成机制。 |

## B. Beautiful UI

冷调背景、近中性的墨色与信息区实线边建立可扫描的底面，状态色只在有语义的地方出现。源站的 Inter 与 JetBrains Mono 分别负责界面和技术文本，数据列显式启用等宽数字。五级影分别表示实线环、按钮、普通表面、抬高表面和遮罩上的窗。Mayf3 保留既有 Edge Light、Contact、Ambient 分工，将连续运行细节排入一套工作台而非聊天演示。

| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| Foundation / Registry | [全局 CSS](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/app/globals.css#L1-L173)、[字体加载](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/app/layout.tsx#L1-L17)、[预览 Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/lib/registry.tsx)、[组件元数据](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/lib/meta.ts)、[Registry 生成器](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/scripts/build-registry.mjs) | 基础层和组件专属 CSS 在发布时拆分。源站的组件映射与安装 Registry 各有职责。 | color.surface.*、color.text.*、color.border.*、radius.*、elevation.*、font.mono、type.numeric | 样式轴与所有 Agent 原语共享。 | 参考。原色值、字体下载、shadow-plugin 和 shadcn 安装器不进入项目。 |
| TaskRows / RecordsTable | [TaskRows](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/TaskRows.tsx#L75-L249)、[RecordsTable](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/RecordsTable.tsx)、[Records Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/records-table.json) | 任务行先显示名称和状态，再展开子步骤。RecordsTable 用语义表头、固定首列、逐行信息与受限列宽，表头配置和排序各占独立触发区域。 | edge.subtle、color.status.*、type.caption、type.numeric | 可展开行、排序和可选行，各有明确操作区域。 | 参考。Mayf3 采用命名进度、owner 与时间两级信息、窄屏约束。仅在有实际数据需求时才加列调整。 |
| ApprovalCard | [审批源](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/ApprovalCard.tsx)、[审批 Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/approval-card.json) | 把批准前的信息收集、已选项与最终提交分成明确状态。上一步和下一步各有操作名。 | color.status.warning、color.status.danger、control.primary.paint、elevation.3 | 本地选项、前后步骤、确认反馈。 | 参考。Mayf3 额外展示提出者、决策人、风险及后果。高风险确认必须明确。原演示的自动推进不用于实际授权语义。 |
| ToolChips | [工具源](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/ToolChips.tsx#L107-L276)、[工具 Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/tool-chips.json) | 运行内工具明细先压缩为摘要，展开时才出现具体输入、工具输出和差异。 | radius.chip、color.status.*、surface.sunken、font.mono | 分组展开、行内 disclosure、差异预览。 | 参考。采用原生或已批准的 disclosure，输出是可公开摘要。失败工具保持明确可见。 |
| ThinkingState / StreamingText / StreamLine | [ThinkingState](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/ThinkingState.tsx)、[StreamingText](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/StreamingText.tsx)、[StreamLine](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/site/IceCreamHarness.tsx#L43-L89) | 短阶段说明和结果工件分开，来源在稳定后可查看。演示有计时器逐词展示和动态状态。 | type.caption、color.text.secondary、color.status.info、motion.duration.normal | 扩展状态与实时反馈。 | 参考。公开步骤和任务结果才可显示。避免私有推理链、自动循环阶段、逐字读屏公告和延迟显示关键内容。 |
| DiffTable | [DiffTable](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/DiffTable.tsx#L45-L208)、[Diff Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/diff-table.json) | 按材料记录逐条呈现前后差异，可展开更新明细。 | edge.subtle、surface.sunken、font.mono、color.status.* | 展开差异、审阅相关操作。 | 参考。Mayf3 把影响范围和审批状态放入同一数据行。正负或状态文字独立于颜色。 |
| PromptBar | [PromptBar](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/PromptBar.tsx)、[Prompt Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/prompt-bar.json) | 编排器把草案与附件、上下文和选择器放进同一区域。原实验的高亮用 glimm Canvas。 | surface.raised、surface.sunken、radius.control、edge.subtle、control.focus.outline | 草案输入、选择、附件和提交。 | 参考。Mayf3 使用任务表单语义和现有控件，工具与附件保有位置。无需麦克风、着色器或自定义弹层。 |
| IceCreamHarness / SidebarNav | [组合工作台](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/site/IceCreamHarness.tsx)、[SidebarNav](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/components/primitives/SidebarNav.tsx#L3-L16)、[侧栏 Registry](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/sidebar-nav.json) | 一条运行中混排任务、审批、工具、结果和输入。侧栏提供稳定导航。 | color.surface.canvas、color.surface.default、edge.subtle、type.heading、space.* | 演示用本地状态串接工件。 | 参考。数据来自同一工作区，复用 Mayf3 Icon 与导航语义。Central Icons 商业包不进入依赖。 |

### Registry 安装闭包

直接安装的入口是 `public/r/registry.json` 下组件项。生成器给每个组件加入 `foundation.json`。Foundation 的安装目标内容源自 `app/globals.css`，包括 Tailwind 与 `shadow-plugin/unprefixed`，后者没有列在该 JSON 的 `dependencies` 中，却在项目清单出现。仅查看单个 registry 对象会漏掉这些 CSS 前提。[Registry 索引](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/public/r/registry.json) · [项目依赖](https://github.com/slev12397/beautiful-ui/blob/44a274e598395ab61e7c96c26fda2758780253b7/package.json)

| Registry 项 | 除 Foundation 外的依赖 |
| --- | --- |
| TaskRows、ToolChips、ThinkingState、StreamingText | 各自项未声明额外 npm 或 registry 依赖。 |
| ApprovalCard | Button 与 GlideMenu。Button 又声明 class-variance-authority。 |
| RecordsTable | GlideMenu 与单项 CSS。 |
| DiffTable | Button。 |
| PromptBar | glimm。 |
| SidebarNav | GlideMenu、单项 CSS 与商业 Central Icons。 |

这轮仅复用设计思路。完整许可证、授权边界和项目包差异检查见 [依赖与许可证审计](DEPENDENCY_LICENSE_AUDIT.md)。


## C. Intent UI

固定仓库的默认分支为 4.x。源码为 React Aria 原语映射的证据。对于正在运行的 Mayf3，仍以本地已安装的原语与版本为行为依据。


| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| Button / Input | [Button](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/button.tsx#L8-L101)、[Input](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/input.tsx#L10-L33) | 按钮把背景、前景、边、ring 设为独立语义变量，pressed 不取消 focus-visible。输入叠加 invalid 与 focus 状态。 | control.primary.*、control.focus.*、color.status.danger、surface.sunken | RAC 样式状态和输入语义。 | 参考。键盘焦点不可仅由底色决定。 |
| Select / Menu / Dialog | [Select](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/select.tsx#L42-L105)、[Menu](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/menu.tsx#L48-L118)、[Dialog](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/dialog.tsx#L32-L112) | Select 的 open 与 invalid 分别进入边缘样式。Menu 使用 Popover 和语义项，Dialog 分层配置遮罩和可滚区域。 | elevation.2/3、control.focus.outline、color.scrim、edge.subtle | RAC ListBox、Menu、Dialog 提供键盘、层级和焦点。 | 参考。保留既有 Portal 与无障碍行为，避免装第二组样式工具。 |
| Tabs / Table | [Tabs](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/tabs.tsx#L103-L155)、[Table](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/src/components/ui/table.tsx#L339-L454) | RAC SelectionIndicator 可以在 Tab 上显示独立的共享底板。表格按 selected、disabled、focus 拆分渲染。 | color.accent.soft、motion.duration.normal、control.focus.outline、edge.subtle | 选中、键盘焦点、表格行语义。 | 参考。优先利用本地可用的 RAC 与 CSS。不得因滑动指示器改变焦点或选中次序。 |
| Agent Skills | [Intent UI](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/skills/intentui/SKILL.md)、[Design 入口](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/skills/intentui-design/SKILL.md)、[组件选择](https://github.com/irsyadadl/intentui/blob/2d272426eafe8fd9d3be8d39334ca824db09f4b2/skills/intentui/rules/component-families.md) | 先以本地源、注册表与依赖界定可用，再组合组件。开源与商业入口分别维护。 | 语义 Token、Agent 治理 | 依本地组件合同和交互状态验证。 | 参考。Mayf3 更新自身技能和注册表，组件设计能力不与远程安装权限绑定。 |

Intent UI 用 React Aria 的 render props 和 Tailwind 状态变体表达四个独立信号。Mayf3 的 CSS 以对应原语属性区分其任务。

| React Aria 属性 | Mayf3 视觉责任 |
| --- | --- |
| `data-hovered` | 有指针进入时给表面轻变色。 |
| `data-pressed` | 控件短暂下压，替换接触影。 |
| `data-focus-visible` | 采用独立焦点轮廓，并与错误描边或选中底板共存。 |
| `data-selected` | 标示稳定选择，驱动移动底板或列表勾选。 |
| `data-disabled` | 采用禁用表面与禁用语义。 |

## D. Coss UI

| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| Button / Input / Field | [Button](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/button.tsx#L10-L91)、[Input](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/input.tsx#L16-L65)、[Field](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/field.tsx) | 实体按钮轻高光，按压改凹影，禁用移除投影。输入采用独立焦点与错误轮廓，Field 独立分 label、control、description、error。 | control.light.top、control.shadow.pressed、control.focus.glow、edge.strong、type.caption | 原库以 Base UI 实现控件行为。 | 参考。Mayf3 延续 React Aria。粗指针有足够命中区，简洁次级按钮保留轮廓。 |
| Dialog / Table / Surface / Form | [Dialog](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/dialog.tsx)、[Table](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/table.tsx)、[Card / CardFrame](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/card.tsx)、[Form](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/packages/ui/src/components/form.tsx)、[表单组合示例](https://github.com/cosscom/ui/blob/106c20b698cad8f7a3f549fd55747a641c8cfd40/apps/ui/content/docs/components/form.mdx) | 浮层拆出 backdrop、viewport 和 popup。卡片框允许包含多块内容，从而共享边缘。表单按字段和动作分节。 | elevation.1/3、edge.light.top、space.*、color.scrim、radius.panel | Dialog 与 Form 行为来自 Base UI，表格保留语义元素。 | 参考。避免迁移行为层、带模糊遮罩或把整行都变成点击热区。 |

## E. Motion Primitives

| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| Animated Background / Sliding Tabs | [共享背景](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/animated-background.tsx#L24-L90)、[点击 Tabs](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/app/docs/animated-background/animated-tabs.tsx)、[Hover Tabs](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/app/docs/animated-background/animated-tabs-hover.tsx)、[Hover 卡片](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/app/docs/animated-background/animated-card-background-hover.tsx) | 共同 layoutId 让一块底板跟随活跃项。点击与 hover 展示分别定义同一类反馈。点击示例包含 0.3 秒轻弹簧。 | motion.duration.fast/normal、motion.ease.standard、color.accent.soft | 指针经由视觉状态触发共享底板。 | 参考。用已批准的行为和有限 CSS 过渡，保留无动画路径。省去示例弹簧和 motion 依赖。 |
| Spotlight / Layout Transition | [Spotlight](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/spotlight.tsx)、[TransitionPanel](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/transition-panel.tsx)、[面板示例](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/app/docs/transition-panel/transition-panel-tabs.tsx) | Spotlight 的径向层跟随手势位置，TransitionPanel 分离面板内容与进入、退出生命周期。 | surface.focal-light、motion.duration.normal、motion.ease.standard | 原例使用 Motion 指针和 Presence 生命周期。 | 参考。只有选中与真实状态变动会改变 Mayf3 视觉。常驻 spotlight、跨区大位移和第二套动画运行时成本不合适。 |

## F. NumberFlow

| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| NumberFlow React / 核心数字 | [React 封装](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/packages/react/src/NumberFlow.tsx)、[Intl 格式化](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/packages/number-flow/src/formatter.ts)、[动画和无障碍](https://github.com/barvian/number-flow/blob/c5906cf35c86583e756a6b91e043291c10b416e0/packages/number-flow/src/lite.ts#L176-L253) | 数值格式化为位置稳定的部分，避免位数变化时布局跳动。支持 reduced motion、页面可见性和元素可见性判定，连续数字通过逐位动画实现。 | type.numeric、font.mono、motion.duration.normal、motion.ease.standard | 更新真实数值并同步可访问文本。 | 参考。68%、94.2%、18/21 与任务数保留稳定文本及等宽数字，进度条用短位移。逐位滚动、重复轨迹与置换格式不适用。 |

## G. Sonner

| 组件 | 源码路径 | 设计决定 | Mayf3 Token 映射 | 行为 | 复用决定与风险 |
| --- | --- | --- | --- | --- | --- |
| Toaster / Toast | [手势和停留时长](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/src/index.tsx#L190-L383)、[无障碍容器](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/src/index.tsx#L759-L845)、[堆叠与进入退出](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/src/styles.css#L288-L380)、[队列与更新](https://github.com/emilkowalski/sonner/blob/8e4662b39255120b62138312058f5d77c0139a5e/src/state.ts) | Toaster 区分队列、可见条数、浮层高度与位移。关闭可用手势或按钮。焦点/悬停和实时播报用途不同，离开后可返回此前焦点。 | elevation.2、color.status.*、motion.duration.fast/normal | 有顺序的通知、键盘、焦点恢复和 reduced motion。 | 参考。现有工作台的状态反馈能满足单个操作的可见与读屏反馈。批准、拒绝和执行结果持续留在对应业务组件。无需为手势或堆叠替换现有实现。 |
