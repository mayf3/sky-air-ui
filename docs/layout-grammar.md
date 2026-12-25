# Mayf3 Layout Grammar

Status: **Draft for design acceptance** · Version 3.2.0-preview.1
Companion to `docs/product-archetypes.md`. This file defines the reusable spatial language; it does not define page templates.

---

## 0. 基本单位

- **间距网格**：4px。按 `--mf-space-*` 取值，细节可用 2px、6px。
- **间距语义**：
  - `gap-inline: 8`（图标与文字、状态点与标签）
  - `gap-group: 12`（同一组内的行、字段）
  - `gap-section: 32`（区块之间）
  - `gap-page: 56–72`（页面主区块之间）
- **圆角**：`2`（规则线）、`8`（控件）、`12`（面板）、`16`（模态）。不使用胶囊（999）作为默认按钮。
- **描边**：1px；只用于控件边界、可点击整块对象、浮层。分隔线 1px，颜色低于边框。
- **阴影**：只有两级——
  - `shadow-float: 0 8px 24px rgba(20,24,21,.08), 0 1px 2px rgba(20,24,21,.06)`
  - `shadow-modal: 0 24px 64px rgba(20,24,21,.18)`
- **层级**：`z-sticky 100 / z-toast 500 / z-modal 600 / z-dropdown 610`。
- **内容宽度**：阅读 60–72ch；工作台主列不限宽但需有最大 1440–1600 容器；表单 520–640；检查器 320–420。

---

## 1. 页面骨架

### 1.1 标准工作台（App Shell）

```
┌─────────────────────────────────────────────────────────────┐
│ Topbar 56–64px: 品牌 / 环境 · 全局状态 · 低频操作            │
├──────────┬──────────────────────────────────────────────────┤
│ Rail     │ Main                                             │
│ 200–280  │ max 1600, padding 24–40                          │
│ 可折叠   │                                                  │
└──────────┴──────────────────────────────────────────────────┘
```

- Topbar 不是导航；导航在 Rail。Topbar 最多 4 个动作，其中最多 1 个实心。
- Rail 分组不超过 3 组；当前项用左侧 2px 强调条 + 浅底，不用整块高亮。
- 移动端：Rail → 顶部横向标签或底部 Sheet；Topbar 保留品牌 + 状态 + 更多。

### 1.2 三分区（决策/内容工作台）

```
grid-template-columns: var(--rail) minmax(0,1fr) var(--inspector);
```

- `rail: 240–280px`；`inspector: 320–420px`；主列 `minmax(0,1fr)`。
- 1200px 以下：inspector 变覆盖抽屉（宽 min(420px, 92vw)）。
- 768px 以下：单列；列表与详情切换；动作条 `position: sticky; bottom: 0`。

### 1.3 列表 + 阅读面（收件箱）

```
grid-template-columns: minmax(320px, 420px) minmax(0,1fr);
```

- 列表行高 48–64；选中行左侧 2px 条；列表与阅读面之间 1px 线，不用卡片。
- 阅读面内容宽度 60–72ch，左对齐；动作条固定在阅读面底部。

### 1.4 内容包 + 矩阵（发布工作台）

```
grid-template-columns: 220px minmax(0,1fr) minmax(360px, 480px);
grid-template-areas: "queue package matrix";
```

- 内容包主面可以跨两列（`queue` + `package`），矩阵在右；或上下堆叠。
- 矩阵是表格，不是卡片网格；行高 44–52。

---

## 2. 行（Row）语法

列表/表格的行是 V3 的主要信息单位，**优先于卡片**。

```
[状态点] [主标题 ............] [辅助信息] [相对时间] [责任人] [›]
```

- 主标题 14–15px，500–600；辅助 12–13px，次级色。
- 状态点 6px，只作为冗余；状态文字必须在。
- 行内最多 2 个操作；更多进 `…` 菜单。
- hover 背景 `surface-hover`；选中背景 `surface-selected` + 左条。
- 数字列右对齐，使用 `font-variant-numeric: tabular-nums`。

---

## 3. 状态带（State Band）

用于替代零值 KPI 卡：

```
┌──────────────────────────────────────────────────────────┐
│ ● 3 项待决策   ·   1 项阻塞 2 小时   ·   最近回传 08:41    │ 40–48px
└──────────────────────────────────────────────────────────┘
```

- 一条 40–48px 高的行，放在页面标题下方或 topbar 下。
- 只放**驱动动作**的数字：待决策、阻塞、失败、未知。
- 零值时变成一句事实 + 一个链接；不保留空带。
- 不使用六个等宽大卡。

---

## 4. 对象头（Object Header）

用于内容包/事项详情：

```
EP59                                   [状态: 待审批]
第 59 期 · 47 分钟 · 授权人 马艳峰
─────────────────────────────────────────────────
```

- 对象 ID/期号：32–64px，衬线或紧字距无衬线；只用于**主对象**。
- 标题 20–24px；元数据 13px 一行，用 `·` 分隔。
- 1px 线在元数据下；不再加卡片。

---

## 5. 检查器（Inspector）

```
┌──────────────────────────────┐
│ 标题 + 状态                   │ 56
│ 为什么需要你（证据/风险/影响） │ auto
│ 关键字段（定义列表）           │ auto
│ 证据（折叠）                  │ auto
├──────────────────────────────┤
│ [主操作]   [次操作] [更多]     │ 64 sticky
└──────────────────────────────┘
```

- 检查器背景 `surface-raised`，左边 1px 线；不加阴影（不是浮层）。
- 动作条优先作为检查器 flex 列的最后一项（正常文档流），详情区独立滚动；只有确认不会遮挡内容时才用 sticky/fixed。
- 若动作条 sticky/fixed：内容容器必须预留“动作条高度 + safe-area”底部内边距；滚动到底部时，最后一行时间线/证据/按钮必须完整可见。
- 主操作只有一个实心；危险操作放 `更多` 或独立行，需确认。
- 长 hash、URL、错误串在检查器内必须 `overflow-wrap:anywhere`；检查器不得出现横向滚动。

---

## 6. 表格（Matrix / Ledger）

- 表头 12px，次级色，`text-transform` 不强制大写。
- 行高 44–52；单元格 padding 12 16。
- 状态列：文字 + 6px 点；证据列：`已回读 / 未验证 / 未知`。
- 表格不外包卡片；用通栏 + 1px 上下线。
- 窄屏优先保留可读的短表，列数过多时转为定义列表，保留状态和进度。

---

## 7. 表单

- 标签在输入上方，13px，500；必填用 `*` + `aria-required`。
- 输入框默认高 40px，边框 1px，焦点环 2px，下方错误文字 13px。
- 一行最多 3 个字段；主表单宽度 520–640。
- 主提交与取消同一行，主在右；危险操作不在同一行。

---

## 8. 按钮语法

| 层级 | 用途 | 视觉 |
|---|---|---|
| Primary | 当前范围唯一主操作 | 实心品牌色，1px 同色边，反色文字 |
| Secondary | 次要但明确 | 默认面 + 1px 边 |
| Quiet | 低优先/行内 | 纯文字，hover 浅底 |
| Danger | 不可逆/高风险 | 透明底 + 危险色文字和描边，确认时保留危险语义 |

- 高度使用 `--mf-control-sm/md/lg`，依次为 32、40、48px，窄屏最小 40px。
- 圆角 8px，字重 500–600，字号 13–14px。
- 同屏实心按钮 ≤ 1/操作范围；跨区域各 1 个可以。
- 图标按钮必须有 `aria-label` + tooltip；图标 16px，描边 1.5。


---

## 8.1 操作栏安全（Action Bar Safety）

移动端底部操作栏不是“浮在内容上的装饰”，而是布局的一部分：

```
┌──────────────────────────────┐
│ 可滚动内容                    │
│ ...                          │
│ 最后一行证据                  │  ← 必须能滚到操作栏上方
├──────────────────────────────┤
│ [主操作]        [次操作]      │ 56–72px
│ + env(safe-area-inset-bottom)│
└──────────────────────────────┘
```

- 必须：`position:fixed/sticky` 时给滚动容器加 `padding-bottom: calc(bar-height + env(safe-area-inset-bottom) + 12px)`。
- 必须：操作栏高度用实际测量，不写死小于内容高度的值；测试滚动到底部后最后一行 `getBoundingClientRect().bottom <= bar.top`。
- 必须：390px 首屏能看到主操作，或能看到操作栏；不能把主操作放在详情最底部、依赖用户长滚动。
- 禁止：操作栏遮挡 QA blocker、发布证据、检查器后果说明或错误文本。
- 禁止：为了“贴底”把桌面检查器动作条改成 fixed 覆盖证据。
- 禁止：移动端字号缩小到 11px 以下来塞进操作栏；优先截短标签或换行。

### 发布台（Content Release Desk）补充

- 首屏顺序：对象头 → 平台摘要 → 当前决定 → QA/资产；矩阵在右侧或下方，不抢主对象。
- 证据表列：平台、任务状态、内容 ID/链接、回读时间/实际状态、证据来源、完整度；缺列即证据不完整。
- 质量门禁行使用 `通过 / 未通过 / 未知` 三态；不能把“未取得 QA 文件”显示成“无需 QA”。

---

## 9. 空态 / 加载 / 错误

- 空态：`padding: 32 0`，一句事实 + 一个动作；不用大插画、不用虚线大框。
- 加载：3 行骨架，行高与真实行一致；超过 1s 显示“正在读取…”。
- 错误：行内 `callout`，左侧 2px 危险色（仅此处允许侧条），保留数据。
- UNKNOWN：中性灰蓝 + “未知”文字 + 核对入口；不得用成功色。

---

## 10. 响应式断点

| 断点 | 行为 |
|---|---|
| ≥1440 | 三分区，容器 1440–1600 |
| 1200–1439 | 三分区，rail 收窄 200–240，inspector 360 |
| 1024–1199 | inspector 变抽屉；rail 图标+文字 |
| 768–1023 | rail 折叠为顶部标签；主列单列；矩阵转行卡 |
| <768 | 单列；动作条吸底并预留 safe-area；复杂表格转定义列表；字号不缩小到 12 以下 |

**不得**通过缩小字号来适配窄屏；通过重排、折叠、横向滚动（带提示）解决。

---

## 11. 中文排版细则

- 标题与正文左边缘对齐到 2–3 条锚线。
- 中文段落 `text-wrap: pretty`；标题 `text-wrap: balance`；数字单位 `nowrap`。
- 中英混排：英文/数字前后各 0.25em 间距（可用 `margin-inline` 或手工空格）。
- 标点：中文全角；英文括号用于代码/ID。
- 禁止：`letter-spacing` 小于 `-0.02em` 用于中文；`line-height` 小于 1.2 用于多行中文标题。
- 表格数字：`font-variant-numeric: tabular-nums`；金额/时长右对齐。

---

## 12. 动效

- 时长：`120ms`（hover/press）、`180ms`（展开/切换）、`240ms`（浮层/模态）。
- 缓动：`cubic-bezier(.2,.8,.2,1)`；不使用 bounce/elastic。
- 只动 `transform/opacity`；不动 layout 属性。
- 一个产品一个记忆点：例如“批准后状态条从待决策滑入已完成”，其余克制。
- `prefers-reduced-motion`: 全部降为 0ms。

---

## 13. Token 映射（V3）

共享浅色主题采用 Sky Air。完整配色在 [tokens.json](../src/v3/tokens.json)，组件通过 [foundation.css](../src/v3/foundation.css) 读取。

| 语义 | Token | 亮色 | 暗色 |
|---|---|---|---|
| 画布 | `--mf-surface-canvas` | `#eef7ff` | `#0d131f` |
| 默认面 | `--mf-surface-default` | `#ffffff` | `#131b29` |
| 抬升面 | `--mf-surface-raised` | `#ffffff` | `#1a2434` |
| 凹陷面 | `--mf-surface-sunken` | `#edf1f7` | `#0b101b` |
| 悬停 | `--mf-surface-hover` | `rgba(34, 89, 209, 0.055)` | `rgba(157, 190, 255, 0.09)` |
| 选中 | `--mf-surface-selected` | `#e8f0ff` | `#1f355a` |
| 主文字 | `--mf-text-primary` | `#152239` | `#eef3fc` |
| 次文字 | `--mf-text-secondary` | `#45546c` | `#c2cedf` |
| 弱文字 | `--mf-text-muted` | `#5e6c80` | `#9eaec6` |
| 线 | `--mf-line` | `#e0e6ee` | `#2b374c` |
| 强线 | `--mf-line-strong` | `#8291a6` | `#7385a0` |
| 品牌 | `--mf-accent` | `#205bd7` | `#91b7ff` |
| 品牌深 | `--mf-accent-strong` | `#1749b3` | `#b6d1ff` |
| 品牌浅底 | `--mf-accent-soft` | `#e8f0ff` | `#1f355a` |
| 注意 | `--mf-attention` | `#9a4b22` | `#ffbb8e` |
| 成功 | `--mf-success` | `#10734e` | `#76dbad` |
| 警告 | `--mf-warning` | `#92530a` | `#f6c36c` |
| 危险 | `--mf-danger` | `#b82d44` | `#ff9fb2` |
| 信息 | `--mf-info` | `#1b57b5` | `#92bcff` |
| 待核实 | `--mf-unknown` | `#4d6176` | `#c1ccde` |
| 次要控件边界 | `--mf-control-border` | `#c7d1df` | `#50607b` |

字体：

| 角色 | Token | 值 |
|---|---|---|
| 展示 | `--mf-font-display` | `"Source Han Serif SC","Noto Serif SC","Songti SC",Georgia,serif` |
| 正文 | `--mf-font-body` | `"PingFang SC","Noto Sans SC","Source Han Sans SC",system-ui,sans-serif` |
| 等宽 | `--mf-font-mono` | `"SF Mono","JetBrains Mono",ui-monospace,Menlo,monospace` |

---

## 14. 反模式

1. 每个区块一个白卡 + 圆角 + 阴影。
2. 卡片里套卡片；面板里放 5 个以上加框小块。
3. 零值大 KPI；空态保留固定高度。
4. 同屏多个实心主按钮。
5. 用颜色单独表达状态；用绿色表示“已提交未验证”。
6. 9–11px 功能文字；低对比灰字营造“精致”。
7. 侧边彩色条（side-tab）用于装饰；一屏多处。
8. 渐变文字、玻璃拟态、彩色光晕作为默认。
9. 中文标题用 0.9 行高；负字距小于 -0.02em。
10. 列表裸显 UUID/ISO/哈希/英文枚举。
11. 用插画/图标块填充空态。
12. 全站同一套三栏模板，不区分认知任务。

以上任一项出现，视为 SOFT 失败；影响可读性/权限/状态语义的升级为 HARD。

---

## 15. 感知延迟、动效预算与防抖动（同步自 design 0.4.0）

对应 `primitives/domains/design 0.4.0` 的顶层不变量与 `APPLICATION.md §6`，以下规则适用于所有消费 V3 Foundation 的工作台：

1. **四档延迟反馈**：
   - `< 100 ms`：即时按压微反馈（例如 `.mf3-btn:active { transform: scale(0.975); }`、`.mf3-nav-item:active { transform: scale(0.99); }`）。
   - `0.1–1 s`：保持界面稳定，允许轻量状态提示，禁止闪烁 loading。
   - `2–10 s`：使用确定性进度条（`.mf3-progress`）与分段百分比文案，禁止仅用无限转圈。
   - `> 10 s`：必须提供可取消动作（Abort / 取消按钮），并保证取消后回到稳定可用状态。
2. **明确过渡属性**：禁止 `transition: all`，只过渡具体属性（`background`、`border-color`、`color`、`transform`、`opacity`、`width`），并尊重 `prefers-reduced-motion: reduce`。
3. **动态数字与防抖动**：进度百分比、计数、时长、时间戳统一使用 `font-variant-numeric: tabular-nums`（`.mf3-num` / `.mf3-mono`）；禁止 hover / active 时改变 `font-weight` 引起同行宽度抖动。
4. **导航字阶单调递减**：侧栏层级应满足 `品牌标题 ≥ 主线导航 ≥ 子列表项 ≥ 分组标题 ≥ 副标题说明 ≥ 分区标签/徽章`，避免通配选择器（如 `.nav-item span`）覆盖子元素字号造成视觉倒挂。
