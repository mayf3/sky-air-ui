(() => {
  const byId = id => document.getElementById(id);
  const form = byId("settings");
  const specimen = byId("specimen");
  const theme = byId("theme");
  const canvasPicker = byId("canvas-color");
  const accentPicker = byId("accent-color");
  const action = byId("evidence-button");
  const evidence = byId("evidence");
  const rows = Array.from(byId("tasks").querySelectorAll("[data-task]"));
  const edits = { light: {}, dark: {} };
  const swatches = form.querySelectorAll("[data-tone]");
  let selected = rows[0];

  const records = {
    "A-042": {
      body: "窄屏预览中，第二行标题遮住了记录入口。复核人员需重新查看失败时的任务行。",
      evidence: "样例记录 A-042 / 布局检查。390 px 视口中，标题与入口的点击区域相交。"
    },
    "A-043": {
      body: "正在核对用户从任务列表移动到主要操作时，键盘焦点是否依次可见。",
      evidence: "样例记录 A-043 / 键盘检查。任务列表已通过，详情区等待复核。"
    },
    "A-044": {
      body: "画布、表面和主按钮已读取共享主题。对照两种外观时，任务数据保持一致。",
      evidence: "样例记录 A-044 / 配色检查。浅色模式下的画布、面板和动作色均与共享样式一致。"
    }
  };

  // Inputs, shared V3 tokens and the specimen's color-mix(in srgb, …)
  // all resolve to opaque sRGB. Report other color spaces without guessing.
  function luminance(color) {
    const match = /^(rgba?\(|color\(srgb\s+)([^)]+)\)$/i.exec(color.trim());
    if (!match) return null;
    const unitScale = match[1].toLowerCase().startsWith("rgb") ? 255 : 1;
    const parts = match[2].trim().split(/[\s,/]+/);
    if (parts.length !== 3 && parts.length !== 4) return null;
    const numeric = value => /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?%?$/i.test(value);
    if (!parts.every(numeric)) return null;
    if (parts.length === 4 && !["1", "1.0", "100%"].includes(parts[3])) return null;
    const [r, g, b] = parts.slice(0, 3).map(part => {
      const encoded = parseFloat(part) / (part.endsWith("%") ? 100 : unitScale);
      const value = Math.max(0, Math.min(1, encoded));
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function measure(id, foreground, surface) {
    const fg = luminance(getComputedStyle(foreground).color);
    const bg = luminance(getComputedStyle(surface).backgroundColor);
    const target = byId(id);
    if (fg === null || bg === null) {
      delete target.dataset.low;
      if (target.textContent !== "当前颜色无法测量") target.textContent = "当前颜色无法测量";
      return;
    }
    const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
    const number = document.createElement("strong");
    number.textContent = ratio.toFixed(2) + "∶1";
    const verdict = document.createElement("small");
    verdict.textContent = ratio < 4.5 ? "低于参考值" : "达到参考值";
    target.dataset.low = String(ratio < 4.5);
    if (target.textContent !== number.textContent + verdict.textContent) {
      target.replaceChildren(number, verdict);
    }
  }
  function refreshMetrics() {
    measure("ratio-canvas", byId("sample-heading"), specimen);
    measure("ratio-body", byId("detail-body"), byId("detail"));
    measure("ratio-selected", selected.querySelector(".row-title"), selected);
    measure("ratio-action", action, action);
  }
  function applySettings() {
    document.body.dataset.theme = theme.value;
    const values = edits[theme.value];
    const tokens = getComputedStyle(document.body);
    // Picker previews are scoped to the specimen. Shared controls keep the repo defaults.
    for (const [role, input, label, key] of [
      ["surface-canvas", canvasPicker, "canvas-value", "canvas"],
      ["accent", accentPicker, "accent-value", "accent"]
    ]) {
      if (values[key]) {
        specimen.style.setProperty("--mf-" + role, values[key]);
      } else {
        specimen.style.removeProperty("--mf-" + role);
      }
      const color = values[key] || tokens.getPropertyValue("--mf-" + role).trim();
      input.value = color;
      byId(label).textContent = color.toUpperCase();
    }
    specimen.toggleAttribute("data-custom-accent", Boolean(values.accent));
    for (const swatch of swatches) {
      const token = "--mf-" + swatch.dataset.tone;
      const value = tokens.getPropertyValue(token).trim();
      swatch.setAttribute("aria-pressed", String(value.toLowerCase() === accentPicker.value));
      swatch.style.setProperty("--tone", "var(" + token + ")");
      swatch.title = swatch.getAttribute("aria-label") + " · " + value.toUpperCase();
    }
    specimen.dataset.size = byId("type-size").value;
    specimen.dataset.face = byId("typeface").value;
    specimen.dataset.density = byId("density").value;
    byId("preview-description").textContent = ["theme", "typeface", "density"]
      .map(id => byId(id).selectedOptions[0].textContent).join(" · ");
    refreshMetrics();
  }

  function setEvidence(open) {
    evidence.hidden = !open;
    action.setAttribute("aria-expanded", String(open));
    action.textContent = open ? "收起样例记录" : "查看样例记录";
  }
  function selectRow(button) {
    selected = button;
    for (const row of rows) {
      row.classList.toggle("is-selected", row === button);
      row.setAttribute("aria-pressed", String(row === button));
    }
    const id = button.dataset.task;
    byId("detail-id").textContent = id + " · " + button.querySelector(".mf3-tag").textContent;
    byId("detail-title").textContent = button.querySelector(".row-title").textContent;
    byId("detail-body").textContent = records[id].body;
    evidence.textContent = records[id].evidence;
    setEvidence(false);
    refreshMetrics();
  }

  for (const swatch of swatches) {
    swatch.addEventListener("click", () => {
      const tone = swatch.dataset.tone;
      // Default blue uses the foundation's matching hover and selection tokens.
      edits[theme.value].accent = tone === "accent" ? null :
        getComputedStyle(swatch).getPropertyValue("--mf-" + tone).trim();
      applySettings();
    });
  }

  form.addEventListener("input", event => {
    if (event.target === canvasPicker) edits[theme.value].canvas = canvasPicker.value;
    if (event.target === accentPicker) edits[theme.value].accent = accentPicker.value;
    applySettings();
  });
  // Keep the native reset inside the click handler. Otherwise the reset
  // microtask can read the old select values before the browser restores them.
  document.querySelector('button[form="settings"][type="reset"]').addEventListener("click", event => {
    event.preventDefault();
    form.reset();
  });
  form.addEventListener("reset", () => {
    edits.light = {};
    edits.dark = {};
    queueMicrotask(applySettings);
  });
  for (const row of rows) row.addEventListener("click", () => selectRow(row));
  action.addEventListener("click", () => setEvidence(evidence.hidden));
  for (const event of ["pointerenter", "pointerleave"]) {
    action.addEventListener(event, () => requestAnimationFrame(refreshMetrics));
  }
  applySettings();
  selectRow(selected);
  window.addEventListener("load", applySettings, { once: true });
})();
