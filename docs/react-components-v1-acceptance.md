# React 组件体系 v1 开发与验收报告

日期：2026-11-27
分支：`codex/react-components-v1`（目标分支 `codex/learn-seaside`，PR #2）
基线：PR #1 合并提交 `1f1a2d3c6c1c5997dc37a90c3941b036e03ec49d`
工作环境：macOS（darwin 25.6.0 arm64）、Node v26.7.0、pnpm 10.28.1
关键依赖：react-aria-components 1.22.1（peer `>=1.12 <2`）、React 19.2（peer `>=18.2 <20`）、TypeScript 5.9、tsup 8.5、Storybook 10.6.9、Vitest 5.1、Playwright 1.65、axe-core 4.11

---

## 1. 审计发现与修复

候选代码（审计时点 head `b6acea4`）存在以下问题，均已修复在源码中：

### 阻断项（全部修复）

1. **组件 CSS 是独立色板**：`styles.css` 含数十处硬编码 hex/rgba（`#347b80`、`#fff`、`rgba(255,255,255,.28)`…），暗色模式完全不可用。→ 重写为全 token 消费（`var(--mf-*)`），并由 `tools/check-tokens.mjs` 静态检查：260 处引用全部有定义、0 个裸色值。
2. **Token 缺失**：`text-on-accent`、`control-highlight`、`scrim`、五个状态色 soft 背景、`status-neutral`、`color-surface-soft`、`radius-pill`、`border-weight(-strong)` 等 token 不存在；`--mf-panel-radius`/`--mf-shadow-card` 仅 expressive 分支定义。→ 全部补进 `src/tokens.json` 与 `foundation.css`（含暗色覆盖）。
3. **foundation.css 自引用 bug**：expressive 块 `--mf-shadow-floating: var(--mf-shadow-floating)` 自引用导致该属性计算失效。→ 删除该行。
4. **密度轴被 expressive 劫持**：expressive 块以同特异性、更靠后的顺序覆盖 `--mf-density-control-height`，compact/spacious 失效（Playwright 实测 compact=spacious=43.6px）。→ expressive 不再改写控制高度；`control-height-md` 提为 40px，使 comfortable 默认符合 design-principles 的"40px-class"。
5. **React 按钮与主题传统样式打架**：foundation 的 `.mf-theme-seaside .mf-button`（0,2,0）压过组件的 `.mf-button--primary`（0,1,0）——四种 intent 在浏览器里渲染成同一种青色、尺寸阶梯失效（截图证据在 PR）。→ React Button 改用独立命名空间 `mf-btn`，与主题为手写页准备的 `.mf-button` 彻底解耦；两者互不影响。
6. **Portal 逃逸主题**：React Aria 的 Modal/Popover 挂载在 body，若主题轴挂在 div 上，弹层/对话框拿不到 dark/expression 覆盖（截图证据：暗色 Dialog 全白）。→ 工作台 decorator 把主题轴挂到 `<body>`；README 明确产品应在 body（或包含 portal 宿主的根）挂主题类。
7. **对比度不达标（axe 实测）**：`text-muted` 浅色 3.75:1、暗色 4.46:1；选中 Tab（expressive accent 落在纸面底）4.42:1；StatusBadge warning 4.08:1、neutral 4.34:1。→ `text-muted` → `#6a706c`/暗 `#9aa7a0`；expressive accent → `#2e6e72`（白字对比升到 5.85:1）；warning → `#8a5a24`；neutral → `#59666a`。axe 全套件复扫通过。
8. **package.json 声明与真实不符**：无 lockfile、无 workspace、无测试脚本。→ 引入 pnpm workspace（仓库原本无 JS 工程结构）、lockfile 提交、`build/typecheck/test` 脚本真实可跑。

### 非阻断项（修复）

- Button：loading 无 `aria-busy`（RAC 会过滤 aria-busy，改为 ref 内联设置）；forwardRef 保持。
- TextField：缺 size、inputRef；必填星号 RAC Label 不渲染（组件自行渲染可见星号）。
- SelectField：缺 required/description/errorMessage/isInvalid/空集合处理；空集合经 `renderEmptyState` 支持。
- Switch：`translateX(15px)` 破坏 RTL → 逻辑尺寸修正 + `[dir="rtl"]` 镜像（e2e 实测 transform 为负向位移）。
- Tabs：`aria-label` 现在落在 TabList（tablist 可命名）。
- Dialog：header/footer 语义化标签；Escape/点遮罩/focus restore 实测可用。

## 2. 最终目录树

```
packages/react/            @mayf3/ui-react（ESM+CJS+DTS）
  src/components/{button,text-field,select-field,dialog,tabs,switch,status-badge}.tsx
  src/components/*.test.tsx         43 个单元测试
  src/styles.css                    全 token 化组件样式
  src/test/setup.ts
  vitest.config.ts / tsconfig.json / package.json / README.md
workbench/                 @mayf3/workbench（Storybook 10 + Playwright）
  .storybook/{main.ts,preview.tsx,preview.css}
  stories/components/*.stories.tsx  7 组件全状态 stories（autodocs + API/适用/反例说明）
  stories/foundation/Overview.stories.tsx
  e2e/{keyboard,a11y,visual}.spec.ts + helpers.ts
  e2e/visual.spec.ts-snapshots/     42 张截图基线（提交入库，darwin 本机基线）
  playwright.config.ts / tsconfig.json / package.json
tools/
  generate-theme-css.mjs            tokens.json → :root { --mf-* }
  check-tokens.mjs                  token 引用完整性 + 裸色值检查
  check-exports.mjs                 exports 路径 + ESM/CJS 导入冒烟
eslint.config.js / package.json / pnpm-workspace.yaml / pnpm-lock.yaml
```

## 3. 组件 API（相对候选的变更）

| 组件 | 变更 |
| --- | --- |
| Button | +`aria-busy`；`mf-btn` 类名；peer 边界收紧；loading 阻断触发、保留 accessible name |
| TextField | +`size(sm/md/lg)`、`inputRef`；可见必填星号；错误语义 aria 关联（实测） |
| SelectField | +`isRequired/isInvalid/errorMessage/description/emptyMessage/size`；`onChange(null\|string)`；空集合 renderEmptyState |
| Dialog | header/footer 语义化；`isDismissable` 可配置；焦点圈闭/恢复/Escape/滚动锁实测 |
| Tabs | aria-label 落 TabList；受控/非受控、方向键导航实测 |
| Switch | RTL 镜像；原生 checked 承载状态 |
| StatusBadge | 无 API 变更；状态色达标两套主题 |

## 4. 命令与结果（最终一轮，本机）

| 命令 | 退出码 | 结果 |
| --- | --- | --- |
| `pnpm install`（lockfile 一致性） | 0 | pnpm 10.28.1，lockfile 已提交 |
| `pnpm verify`（tokens→build→exports→token 检查→typecheck→lint→单测） | 0 | tsup ESM/CJS/DTS Build success；exports 4 项路径 + 14 项导入全过；token 260 引用 0 缺失 0 裸色；tsc 0 错误；eslint 0 错误；**单测 43/43** |
| `pnpm --filter @mayf3/workbench build`（Storybook 静态构建） | 0 | 43 个 story 入口 |
| `npx playwright test`（keyboard + a11y + visual） | 0 | **25/25**，连续两轮通过（含基线稳定性验证） |

## 5. Playwright 覆盖

- 视口：1440×900、768×1024、390×844（handoff 指定三档）
- 主题：light / dark（截图矩阵 6 组件 × 3 视口 × 2 主题 = 36 张基线；dialog/select 开启态各 2 主题）
- 轴组合：expression=quiet、density=compact vs spacious（md 控高 32 vs 44 实测断言）、RTL（switch transform 镜像断言 + 截图）
- 行为：按钮键盘激活与 focus-visible（鼠标不产生键盘描边）、Tabs 方向键/Home/End、Select 打开-导航-选中-Escape-焦点返回、弹层贴边不溢出（390px 实测）、Dialog 焦点圈闭 + Escape + 焦点恢复 + 遮罩关闭、Switch Space 切换、reduced-motion 下动画归零、长内容窄容器不溢出
- 截图回归：42 张基线提交入库（darwin 本机 Chromium 基线，跨机器需重建基线）

## 6. 可访问性结果

- axe-core 自动扫描：7 个组件矩阵 story × light/dark + RTL 扫描，**serious/critical 违规 0**（全文档扫描，含 portal 内容）。扫描在 reduced-motion 下进行以采样最终态颜色。
- 人工键盘检查（e2e 固化）：Tab 顺序、focus-visible 描边、按钮 Enter/Space、Tabs ←→/Home/End、Select Enter/↑↓/Enter/Escape + 焦点返回、Dialog 初始焦点在对话框 + Tab 圈闭 + Escape 关闭 + 焦点回触发器、Switch Space。
- 已知说明：axe 通过 ≠ 完整 WCAG 通过；对比度按 WCAG AA 正文 4.5:1 校验（状态色、accent、muted 已达标）。

## 7. 工作台入口与截图

- 本地预览：`pnpm build:workbench && cd workbench && npx http-server storybook-static -p 4173` → http://127.0.0.1:4173 （本次交付已在本机启动）
- 开发模式：`pnpm --filter @mayf3/workbench dev` → http://localhost:6006 （工具栏可切 theme/density/expression/dir 四轴）
- 截图：`workbench/e2e/visual.spec.ts-snapshots/`（提交入库）；PR 描述中附关键图

## 8. PR 状态

- PR #2：https://github.com/mayf3/mayf3-visual-system/pull/2
- 分支 `codex/react-components-v1`，head 以 push 后 GitHub 显示为准（见 PR 描述中的验证证据）
- 状态：**Ready for review（非 Draft）**——全部 DoD 项通过；**未 merge**，等待独立审阅

## 9. 未完成项与风险

- Toast 仍为 planned（须实现 provider/queue/announcement，不做无感知浮层）；Popover/Tooltip planned。
- 视觉基线绑定本机（macOS + 本机字体回退）；换机器首次运行需 `--update-snapshots` 重建。
- jsdom 下 RAC 空集合 Select 不展开（点击/键盘均不展开，RAC 1.22 行为）；浏览器层的空集合路径已在 stories 提供（Empty story 人工可操作），axe 未报违规。风险低。
- `verification/` 目录内既有 0.1.0 验证资产未动。
- React Server Components 未验证（组件标注 "client-only" 由 RAC 自带）。

## 10. 边界声明

- **未发布** npm package（`@mayf3/ui-react` 未推送 registry）。
- **未升级任何消费者**：Learn / Map / DIY Lab / Podcast Workbench 的 lock 与副本均未改动。
- **未部署**任何网站；本机预览仅为验收用途。
- **未重写** `releases/0.1.0`；未删除既有验证/审计/发布保护。
- **未 merge PR #2**；组件 stable 标记依据本报告第 4–6 节的实测证据。
