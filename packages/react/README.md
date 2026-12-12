# @mayf3/ui-react

React implementation of the Mayf3 UI Foundation. React Aria Components owns accessible interaction behavior; Mayf3 owns the visual layer, which consumes shared `--mf-*` semantic tokens only.

## Status

Seven components are **stable** (implemented, unit-tested, browser-tested, accessibility-scanned, visually regression-checked): Button, TextField, SelectField, Dialog, Tabs, Switch, StatusBadge. See `docs/react-components-v1-acceptance.md` for the verification evidence. The package itself is **not published**; consumers adopt it by explicit decision.

## Source identity and adoption

This directory in `mayf3/mayf3-visual-system` is the shared component source
provider. The source baseline reviewed for this clarification is
[`9154df48fd406d2627f3c786f39ff03a2340036d:packages/react`](https://github.com/mayf3/mayf3-visual-system/tree/9154df48fd406d2627f3c786f39ff03a2340036d/packages/react).
The package is **not published to npm** and is marked `private: true`.

[`mayf3-hybrid-workbench/packages/react`](https://github.com/mayf3/mayf3-hybrid-workbench/tree/21ef42bd6ab6a58a24307477608eb0c47ee8c612/packages/react)
is a local workbench copy with the same `@mayf3/ui-react@0.1.0` label, not a
second provider release. It does not export this provider's `./sky-air.css`.
The matching label is not evidence of identical content or compatibility.

Consumers explicitly select a source snapshot or a locally built package.
Record the repository, full commit, `packages/react` path and the checksum of
the selected package/archive alongside the existing consumer lock. A future
registry publication needs its own immutable release and consumer upgrade;
the source label does not provide an installable npm release. Existing
workspace names, imports, versions and consumer locks are retained.

## Workspace usage

Peer requirements: `react` / `react-dom` `>=18.2 <20`, `react-aria-components` `>=1.12 <2`.

Import the styles once at the application entry point, **after** the theme CSS:

```ts
import "@mayf3/ui-react/styles.css";
```

## Sky Air · Mac 海景预览

如需让七个 React 控件和原生页面共用 V3 的颜色、字号、圆角和焦点样式，先固定一份 V3 `3.3.0-preview.1` 样式副本，再按以下顺序加载。第一行路径替换为项目内的实际位置。

```ts
import "./v3/foundation.css";
import "@mayf3/ui-react/styles.css";
import "@mayf3/ui-react/sky-air.css";
```

在 `body` 设置 `class="mf3"` 和 `data-theme="light"` 或 `data-theme="dark"`。React Aria 的弹窗与下拉列表默认挂在这里。中号按钮与表单默认高 34px，可在同一元素上设置 `data-density="compact"` 或 `data-density="spacious"`，分别调整为 28px 或 42px。宽度不超过 640px 或使用粗指针时，按钮、表单、标签页和开关的点击区域至少高 40px。

映射文件 `src/sky-air.css` 只在 `.mf3` 内生效，直接使用 V3 变量。此路径无需旧版主题和变量生成步骤。保留原有海景主题的项目无须改动。

在 Storybook 的 **Foundation / Sky Air** 下切换两个示例，用工具栏切换明暗外观。

- **Workspace** 可编辑 Learn 课程邀请函，实时查看海景版式，导出纯文本。
- **Controls** 展示七个组件。用方向键选择所属系列、切换标签页，按空格键操作开关。点击「预览邀请函」或「清空标题」检查对话框，按 Esc 取消。

示例使用本地数据，不连接 Learn 服务。对应测试见 `workbench/e2e/sky-air.spec.ts`。

## Seaside theme contract

Load order: tokens (`:root { --mf-* }`, generated from `src/tokens.json`) → theme (`src/foundation.css`) → `@mayf3/ui-react/styles.css`.

Choose theme axes at the product boundary; the axes are orthogonal:

```html
<div class="mf-theme-seaside" data-theme="light" data-density="comfortable" data-expression="expressive">
  <!-- product-owned page structure -->
</div>
```

- `data-theme`: `light | dark`
- `data-density`: `compact | comfortable | spacious`
- `data-expression`: `quiet | neutral | expressive`

The default expression is `quiet`/neutral unless set; the Mayf3 visual baseline is `expressive + comfortable`. Component CSS never hardcodes colors — dark mode, density and expression come entirely from tokens.

## Components

| Component | Key props | Notes |
| --- | --- | --- |
| `Button` | `intent`, `size`, `loading`, `isDisabled`, plus native button props | `loading` sets `aria-busy`, blocks re-trigger, keeps the accessible name |
| `TextField` | `label` (required), `description`, `errorMessage`, `size`, `inputRef`, plus React Aria field props (`value/defaultValue/onChange`, `isRequired`, `isDisabled`, `isReadOnly`) | error text is wired via `aria-describedby` + `aria-invalid` |
| `SelectField` | `label` (required), `items: {id,label}[]`, `value/defaultValue/onChange(null\|string)`, `placeholder`, `emptyMessage`, `size` | keyboard selection and popover placement by React Aria; empty state rendered in-listbox |
| `Dialog` | `isOpen/onOpenChange`, `title` (required), `description`, `footer`, `isDismissable`, `size` | focus trap/restore, Escape, scroll lock by React Aria |
| `Tabs` | `items: {id,label,content}[]`, `selectedKey/defaultSelectedKey/onSelectionChange`, `aria-label` | panels stay mounted so inner state survives tab switches |
| `Switch` | `children` (visible label), `isSelected/defaultSelected/onChange`, `isDisabled` | state via native `checked`; RTL mirrors the thumb |
| `StatusBadge` | `intent: success\|info\|warning\|danger\|neutral`, children (status text) | the dot is decorative; the text is the content |

All components accept `className` and `style`; class names compose after the built-in classes. Refs: `Button` forwards a `ref` to the native `<button>`; `TextField` exposes `inputRef` for the `<input>`.

## Product independence

The package exports components, not an AppShell or a prescribed page layout. Projects own navigation, information architecture, page composition, content, chart palettes, and product-specific patterns. Use shared components only where they fit the product task.

## Anti-patterns

- Do not bypass semantic props (`intent`, `size`) with raw CSS overrides in consumers.
- Do not use `placeholder` as a label; every field has a visible label.
- Do not place more than one `intent="primary"` Button per view.
- Do not use StatusBadge without visible status text.
- Do not reimplement focus management, keyboard navigation, or modal semantics in consumer applications.

## SSR

Components are client components built on React Aria and render fine with SSR frameworks when imported from a client entry (the package marks `"type": "module"` and ships ESM + CJS + declarations). Styles are a plain CSS import; no runtime style injection, so SSR HTML needs the same stylesheet link as the client.

## Development

```bash
pnpm install
pnpm build              # tokens + package build (tsup: esm/cjs/dts)
pnpm verify             # build + exports + token integrity + typecheck + lint + unit tests
pnpm build:workbench    # static Storybook build
pnpm --filter @mayf3/workbench test        # Playwright: keyboard/a11y/visual
pnpm --filter @mayf3/workbench dev         # live Storybook on :6006
```
