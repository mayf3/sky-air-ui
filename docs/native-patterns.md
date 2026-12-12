# V3 原生交互组件接入

[组件展示页](ui-elements-showcase.html) 提供 Sky Air 3.3 Mac 海景版的交互入口。[试用台](studio.html)和[密度对照](density-comparison.html)是设计工具，执行追踪、容量分解与批量选择是可以嵌入产品的独立 Web 组件。当前状态为 preview，示例使用本地数据。

## 加载

当前预览为 `3.3.0-preview.1`。在共享仓库运行以下命令，其中 `public` 为消费方的静态目录。首次只需样式时省略 `--with-patterns`。

```sh
python3 tools/sync-v3-preview.py --public ../my-product/public --with-patterns
python3 tools/sync-v3-preview.py --public ../my-product/public --check
```

静态资源写入 `public/v3/`。默认同步仅包含主题。已选择组件的副本会在后续同步时保留组件，并通过同一份 lock 校验。各组件使用原生脚本，在 `.mf3` 主题节点下加载，可按需选用。在同一主题节点设置 `data-theme="dark"` 可启用深色。脚本不复制文档页、海景图或灯塔插画，不改动项目入口。

从 3.2 升级时，先在独立静态目录试用，比较原副本与新文件。已有文件不同会拒绝覆盖，确认保留了项目定制后才在同步命令中追加 `--force`。随后运行 `--check` 核对版本与文件哈希，将 `v3/lock.json` 和对应文件一起纳入消费项目的版本管理。回退时一并恢复旧文件和旧锁。

```html
<link rel="stylesheet" href="./v3/foundation.css">
<link rel="stylesheet" href="./v3/patterns/trace-inspector.css">
<script defer src="./v3/patterns/trace-inspector.js"></script>

<section class="mf3">
  <mf3-trace-inspector id="trace" role="region" aria-label="执行追踪"></mf3-trace-inspector>
</section>
<script>
  document.getElementById("trace").records = [{
    id: "RUN-1", title: "核对附件", status: "failed",
    steps: [{
      id: "verify", title: "核对预览图", status: "failed",
      evidence: [{label: "回执编号", value: "ACK-1"}]
    }]
  }];
</script>
```

## 任务执行追踪

宿主给 `records` 赋新的数组快照。每条记录含唯一字符串 `id`、`title`、`status`、可选 `summary` 和 `steps`。步骤 ID 在该记录内唯一。步骤接受相同的标题、状态、摘要及可选的文本证据 `[{label, value}]`。状态支持 `succeeded`、`running`、`failed`、`blocked`、`pending`、`unknown`，未识别状态显示为待核实。

打开记录会优先选中失败或受阻步骤。切换任务会读取该任务的证据，返回时键盘焦点回到原记录。空记录、未上报步骤、缺少证据分别显示各自的提示。产品负责提供可回读的执行结果。[任务追踪示例](trace-inspector.html)

## 素材容量和批量选择

两个组件共用 `v3/patterns/assets.css`，脚本分别为 `capacity-meter.js` 和 `asset-selection.js`。下面的文件名和大小都由宿主提供。

```js
const items = [
  { id: "clip-01", name: "访谈代理.mp4", category: "代理文件", size: 288 },
  { id: "audio-01", name: "原始录音.wav", category: "原始素材", size: 768 }
];
const list = document.querySelector("mf3-asset-selection");
const meter = document.querySelector("mf3-capacity-meter");
list.data = { unit: "MiB", items };

function updateCapacity(current) {
  const grouped = new Map();
  for (const { category, size } of current) grouped.set(category, (grouped.get(category) ?? 0) + size);
  meter.data = {
    capacity: 4096, unit: "MiB",
    segments: Array.from(grouped, ([label, amount]) => ({ label, amount }))
  };
}
updateCapacity(items);
list.addEventListener("mf-assets-change", event => updateCapacity(event.detail.items));
```

- **容量条** 接受唯一分类名和相同单位下的非负安全整数。分类用量超过容量时显示超出的数值。图例可用键盘选择，并能定位到多个同色段中的具体分类。
- **批量选择** 接受唯一的素材 ID。全选作用于当前分类，切换分类清空当前勾选。移出和连续撤销仅更新视图状态。每次编辑发送 `mf-assets-change`，含 `action`（`remove` 或 `undo`）、`affectedIds` 和当前 `items` 快照。重新赋 `data` 会以宿主的新快照重建选择和撤销历史。

完整用例见[素材清单示例](asset-selection.html)。

## 设计试用与回归

[配色与排版试用](studio.html) 可直接打开。调色仅作用于本页预览。恢复默认会重新读取共享主题。四组数字来自当前样例的文字和背景；浅色和深色试用各自保留本次打开期间的修改。

从仓库根目录启动静态服务器后，打开 [tests/interactive-previews.html](../tests/interactive-previews.html) 运行组件目录、试用台、执行追踪和素材清单的桌面与手机检查。
