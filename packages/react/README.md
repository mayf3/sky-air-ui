# @mayf3/ui-react

React implementation of the Mayf3 UI Foundation. The package uses React Aria Components for accessible interaction behavior and owns only the Mayf3 visual layer.

## Install

```bash
pnpm add @mayf3/ui-react react-aria-components
```

Import the styles once in the application entry point:

```ts
import "@mayf3/ui-react/styles.css";
```

Load the matching Mayf3 token/theme CSS before component styles. Choose theme axes at the product boundary:

```html
<div class="mf-theme-seaside" data-expression="expressive" data-density="comfortable">
  <!-- product-owned page structure -->
</div>
```

## Components

- `Button`: intent, size, loading, disabled.
- `TextField`: label, description, validation error, controlled/uncontrolled input props.
- `SelectField`: label, item collection, controlled value and change callback.
- `Dialog`: controlled open state, title, description, content and optional footer.
- `Tabs`: accessible tab list and associated panels.
- `Switch`: accessible binary preference.
- `StatusBadge`: semantic status with text and a redundant dot indicator.

Complex interaction behavior is delegated to React Aria Components. Do not recreate focus management, keyboard navigation, or modal semantics in consumer applications.

## Product independence

The package exports components, not an AppShell or a prescribed page layout. Projects own navigation, information architecture, page composition, content, chart palettes, and product-specific patterns. Use shared components only where they fit the product task.

## Status

Initial implementation candidate. Run package build, typecheck, browser interaction tests, and accessibility checks before marking components stable or publishing.
