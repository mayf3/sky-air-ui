# Sky Air 3.4 控件预览

试着给一门课改标题，选一个课程系列，把时长改成 60 分钟。切换 3.3 与 3.4 后，刚填的字、选中的系列和开关值都应该留下。两套样式共用一份草稿。

[浅色对照](views/controls-3.4/light.png) · [深色对照](views/controls-3.4/dark.png) · [控件样式源文件](../packages/react/src/controls-3.4.css)

这是可选的控件预览。3.3 的基础样式、默认主题、页面布局、海景和已发布的 0.1.0 文件保持原样。3.4 指视觉预览版本，React 包尚未发布这个版本。

## 先选行为，再选外观

| 使用者的意图 | 使用的控件 | 组成与取舍 |
| --- | --- | --- |
| 立即执行一次操作 | `Button` | 图标与动词组成内容。一个操作范围只强调一个主要动作。次操作使用中性底，清空等危险操作保留文字、图标与二次确认。加载保留名称与进度标记。 |
| 输入课时、金额或容量 | `TextField` | 可见标签、可选装饰图标、原生输入、可选单位和说明或错误。单位读给辅助技术，提交值只含输入内容。 |
| 从少量可见值中选一个 | `SegmentedControl` | 每项是一个单选项，可用方向键切换。这里用它选控件样式。选项过多或太长时用 `SelectField`。 |
| 查看同一对象的不同内容 | `Tabs` | 每个页签关联一个内容面板。当前页用文字下方的短线标记，点击区域保留整格。 |
| 打开或关闭独立选项 | `Switch` | 标签、轨道和滑块构成同一个点击目标。开关位置和滑块大小共同表达状态。 |
| 了解任务状态 | `StatusBadge` | 文字表达含义，图形提供第二个线索。完成用勾，执行中用半圆，待确认用时钟，失败用感叹号，待核实用虚线圈。仅失败保留红色底。 |

## 试用

- React 示例可运行 `pnpm --filter @mayf3/workbench dev`，在 **Foundation / Sky Air / Controls Preview** 切换样式。**Controls** 和 **Workspace** 保留 3.3。演示中的「载入中」是固定样本，预览和清空均在本地进行。
- 原生示例可在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，比较[原生 3.3](http://127.0.0.1:8000/docs/ui-elements-showcase.html) 和 [3.4 控件预览](http://127.0.0.1:8000/docs/ui-elements-showcase.html?controls=3.4)。两页使用同一份目录、灯塔和交互逻辑。

## React 接入

使用本工作区源码。先加载项目内固定的 V3 基础样式，再按顺序加载三个包样式。为包含弹层的主题根节点设置 `class="mf3" data-controls="3.4"`，通常使用 `body`。移除 `data-controls` 可以恢复原样式，保留输入值。浅深色、密度和方向仍独立设置。

```tsx
import "./v3/foundation.css";
import "@mayf3/ui-react/styles.css";
import "@mayf3/ui-react/sky-air.css";
import "@mayf3/ui-react/controls-3.4.css";

import { SegmentedControl, TextField } from "@mayf3/ui-react";

export function DurationSettings() {
  return (
    <>
      <SegmentedControl
        aria-label="计时方式"
        name="mode"
        defaultValue="fixed"
        items={[
          { id: "fixed", label: "固定时长" },
          { id: "limit", label: "最长时长" },
        ]}
      />
      <TextField
        label="时长"
        name="minutes"
        inputMode="numeric"
        defaultValue="45"
        leadingIcon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v6l3 2" />
          </svg>
        }
        suffix="分钟"
      />
    </>
  );
}
```

`leadingIcon` 只放装饰图形。可交互的清除、复制或显示密码按钮需要独立名称和焦点。`suffix` 适合短单位，较长说明使用 `description`。`inputMode` 只提示输入法，范围和格式由业务校验。

## 原生 Web 接入

同步时显式增加 `--with-controls`。脚本在 `v3/lock.json` 里逐文件记录基础样式与可选控件样式的摘要。后续 `--check` 会继续核对已选择的控件层。原生使用方无需加载 React。

```sh
python3 tools/sync-v3-preview.py --public <项目静态目录> --with-controls
python3 tools/sync-v3-preview.py --public <项目静态目录> --check
```

```html
<link rel="stylesheet" href="/v3/foundation.css">
<link rel="stylesheet" href="/v3/controls-3.4.css">
<div class="mf3" data-controls="3.4" data-theme="light">
  <button type="button" class="mf3-btn mf3-btn-primary">预览邀请函</button>
  <span class="mf3-tag success">已完成</span>
</div>
```

共享样式匹配原生与 React 对应的视觉角色。原生按钮分组保留原有 HTML 事件与语义，React 的单选组封装由 React Aria 提供。为同一项目选定一种行为实现，避免重复处理键盘事件。

## 设计依据

- [Apple 的按钮指南](https://developer.apple.com/design/human-interface-guidelines/buttons)建议用不同的视觉权重引导选择。预览中主次动作保持同一高度，通过底色和文字区分。
- [Radix Text Field](https://www.radix-ui.com/themes/docs/components/text-field)把输入区和可选内容分开组合。[Base UI Field](https://base-ui.com/react/components/field)把标签、控件、说明和错误分开处理。这里沿用 [React Aria TextField](https://react-aria.adobe.com/TextField) 维护输入与验证关系，只给常用的装饰图标和短单位留出位置。
- [Material 3 按钮组](https://developer.android.com/develop/ui/compose/components/button-group)区分普通动作组合和相连的选择项。这里用分段控件改变一个值，用标签页切换视图，分别保留对应的键盘与读屏行为。
- [Apple 的新设计系统](https://developer.apple.com/videos/play/wwdc2025/356/)将浮动材质用于有层次意义的功能区域。这里把控件状态放在首位，正文和输入面保持清晰，没有增加玻璃背景。
