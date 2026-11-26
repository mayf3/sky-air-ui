# React UI Foundation 本地实施交接单

日期：2026-11-27
仓库：`mayf3/mayf3-visual-system`
目标分支：`codex/react-components-v1`
当前 PR：[#2 feat(react): add accessible expressive component package](https://github.com/mayf3/mayf3-visual-system/pull/2)

## 0. 任务目标

请在本地真实工作树中接管并完成 PR #2 的 React 组件实现与验收。目标是把当前 Candidate 源码变成可安装、可构建、可测试、可供其他 Coding Agent 复用的 React package，并建立组件工作台和回归测试。

**当前实现只是 Candidate。不得声称已通过构建、A11y、浏览器测试或已可发布。**

## 1. Git 基线与安全边界

- PR #1 已合并，基线提交：`1f1a2d3c6c1c5997dc37a90c3941b036e03ec49d`。
- PR #2 分支：`codex/react-components-v1` → `codex/learn-seaside`，当前 Draft。
- 开始前先 `git status --short --branch`、fetch，核对远端 PR head；不覆盖本地未提交修改，不 force push。
- 在 PR #2 分支继续工作；如远端 head 变化，先协调 rebase。
- 不修改 Learn、Map、DIY Lab、播客工作台等 consumer 仓库。
- 不部署、不升级消费者 lock、不发布 npm package。
- 不重写 `releases/0.1.0`。
- 不删除现有验证、审计和发布保护。
- 不要自行 merge PR #2；验收后停在 PR 等独立审阅。

## 2. 必须先审计

先读：
- `AGENTS.md`、`README.md`
- `docs/design-principles.md`、`docs/agent-contract.md`
- `registry/components.json`
- `src/tokens.json`、`src/foundation.css`
- `skills/mayf3-visual-style/SKILL.md`
- `packages/react/README.md`、`package.json`、`tsconfig.json`、`src/**`

检查 PR #2 完整 diff，不要只看摘要。记录：
- Node / React / package manager 版本；
- 是否已有 workspace、lockfile、CI、测试框架；
- package 真实文件清单；
- 类型/API/React Aria 使用风险；
- token 与 CSS variables 缺失；
- 阻断项和非阻断项。

## 3. React package 工程化

候选 package：`packages/react`，名称 `@mayf3/ui-react`。

先遵循仓库现有包管理结构，不要擅自迁移 monorepo 工具。

要求：
- React / React DOM 为 peerDependencies，不打入 library bundle；
- React Aria Components 作为行为层 peer dependency，明确兼容范围；
- TypeScript strict；
- ESM / CJS（按仓库生态需要）和 declaration 输出；
- CSS 独立导入，exports / files / sideEffects 与真实产物一致；
- 提供 build、typecheck 脚本；
- 不发布 package。
- 不允许 package.json 声明不存在的脚本、输出文件或错误路径。

重点核对候选实现：
- Button：React Aria 的 disabled / isDisabled 属性、forwardRef 类型、loading、aria-disabled 和 accessible name；
- TextField：isInvalid、FieldError、description/error 关联，controlled/uncontrolled；
- SelectField：SelectValue render props 类型、受控/非受控、空值、键盘选择、长选项；
- Dialog：ModalOverlay / Modal / Dialog 组合、focus trap、initial focus、focus restore、Escape、dismissable、滚动锁；
- Tabs：selectedKey/defaultSelectedKey 互斥、受控/非受控、键盘导航；
- Switch：selected/defaultSelected/onChange 和 disabled；
- React 18/19 类型兼容及 SSR。
不要用大面积 `any`、类型断言或忽略检查掩盖错误。

## 4. 组件 API 与视觉契约

视觉基准：`expression=expressive`、`density=comfortable`。海蓝绿为主强调色，珊瑚/淡紫只作次级强调；清楚排版、细腻表面层次、有目的的交互反馈。Expressive 不等于满屏渐变、光效或动效。

首批组件：
1. Button：intent `primary|secondary|quiet|danger`，size `sm|md|lg`，loading、disabled、原生 button props；loading 阻止重复触发且保留 accessible name。
2. TextField：label 必须真实关联；支持 description、errorMessage、isInvalid、required、disabled、readOnly、controlled/uncontrolled；错误语义关联输入。
3. SelectField：基于 React Aria Select/ListBox/Popover；支持 label、items、受控/非受控、disabled、required、空集合、长选项和窄屏。
4. Dialog：正确 modal semantics、focus trap/restore、Escape、dismissable、标题和描述关联；footer 操作由调用方提供。
5. Tabs：tablist/tab/tabpanel 语义正确；键盘导航由 React Aria 管理；受控/非受控。
6. Switch：可访问 label、selected、disabled；不只靠颜色表达状态。
7. StatusBadge：success/info/warning/danger/neutral；状态文字必须可见，圆点只是冗余提示。

Toast 可作为后续项；除非同时实现 provider/queue/announcement，否则不要只做一个屏幕阅读器无法感知的视觉浮层。

## 5. Token 与主题接线

React CSS 不能成为另一套独立色板：
- 消费 `--mf-*` semantic tokens；缺 token 补进 `src/tokens.json`，不在组件 CSS 中随意硬编码。
- theme axes 独立：`data-theme=light|dark`、`data-density=compact|comfortable|spacious`、`data-expression=quiet|neutral|expressive`。
- 默认展示 expressive + comfortable，但其他组合不得损坏。
- 检查主题 CSS 与 package CSS 的加载顺序。
- 写测试/脚本扫描 `var(--mf-...)`，识别缺失 token（允许显式白名单）。
- 验证 dark 下输入、弹层、dialog、按钮、badge 的对比。
- 使用 logical properties：padding-inline / margin-inline / inset-inline；支持 RTL。

## 6. 组件工作台 / Storybook

先审计是否已有 Storybook。没有时选稳定版本并说明选择理由。每个组件至少提供：
- Default；
- variants / sizes；
- disabled / invalid / loading 等适用状态；
- long content / narrow container；
- light / dark；
- expressive / comfortable 默认，并检查 quiet / neutral 不崩坏。

展示页要易比较、可操作，避免所有内容套大圆角卡片。每个 story 说明 API、用途、反例和 A11y 行为。工作台是组件参考，不是所有业务项目必须采用的 AppShell。

## 7. 自动化验收

### 静态与构建
- install / lockfile consistency；
- typecheck；
- lint（若仓库已有）；
- build；
- package exports smoke test；
- token reference integrity test。

### 组件测试
- Button：intent、disabled、loading、键盘触发、accessible name；
- TextField：label、description、invalid/error association、controlled value；
- Select：键盘打开、上下选择、Enter 选中、Escape 关闭、disabled；
- Dialog：打开、初始焦点、Tab trap、Escape、关闭后焦点返回；
- Tabs：键盘导航、selected state、panel association；
- Switch：Space 切换、label、disabled；
- StatusBadge：文本语义与 intent class。

### 浏览器与视觉
使用 Playwright 或仓库现有框架：
- Desktop 1440×900；
- Tablet 768px；
- Mobile 390×844；
- light / dark；
- reduced motion；
- 长中文标题、长英文单词、窄屏、表格溢出、弹层靠近 viewport 边缘。
截图基线固定浏览器和字体环境。Axe 自动检查通过不等于完整 WCAG 通过，还要做键盘人工检查。

## 8. Registry 与文档

- 更新 `registry/components.json`：只有实现、测试通过的组件才能标 stable；未验收的保持 candidate/planned。
- 文档列出导入方式、props、示例、禁用场景、A11y 行为。
- 说明 CSS 导入顺序、theme root、SSR 注意事项、React Aria peer dependency 范围。
- 先支持 package import；未来可增加 Agent Registry。不要为“像 shadcn”而盲目 copy/paste。
- 不升级消费者项目。

## 9. 执行顺序

1. `git status --short --branch`，fetch，核对 PR head SHA；
2. checkout `codex/react-components-v1`，保护未提交修改；
3. 按 lockfile 安装依赖；
4. 跑现有 checks，记录 baseline；
5. 修 package、类型、CSS token；
6. 接入 Storybook / playground；
7. 补齐组件测试；
8. Playwright 截图、A11y、键盘验收；
9. 更新文档、registry、验收报告；
10. 再跑全量检查，记录命令、exit code、测试数量；
11. 小步提交并 push PR #2 分支，更新 PR 描述和验证证据；
12. 停在 Draft 或标记 Ready（只有所有 DoD 通过才可 Ready），等待独立审阅，不 merge。

## 10. Definition of Done

组件只有同时满足以下条件才可标 stable：
- install / build / typecheck 通过；
- exports 和 CSS 导入真实可用；
- API 不暴露内部 primitive 实现细节；
- keyboard / focus / screen-reader semantics 正确；
- light/dark、expressive/comfortable、responsive、long content 通过；
- Storybook 覆盖主要状态；
- Playwright 关键路径通过；
- A11y 无未解释 serious/critical；
- token 引用无缺失；
- 文档与 registry 一致；
- 无 consumer 修改、无发布、无部署。

## 11. 最终回报

请提交：
1. 审计发现与修复；
2. 最终目录树；
3. 组件 API 变更；
4. 运行命令、exit code、测试数量；
5. Playwright viewport/theme/state 覆盖；
6. A11y 结果及人工键盘检查；
7. 截图/Storybook 真实访问入口；
8. PR #2 最新链接、head SHA、Draft/Ready 状态；
9. 未完成项和风险；
10. 明确声明是否发布、升级消费者、部署（默认均否）。

不要把源码写入、构建通过、浏览器验证和生产部署混为一谈。
