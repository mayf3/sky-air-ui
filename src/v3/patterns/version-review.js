/* Read-only version review. The host owns all assertions, including the
   expected check list. No action in this component grants permission. */
(() => {
  if (customElements.get("mf3-version-review")) return;
  const status = new Map([
    ["pass", ["通过", "success"]], ["fail", ["未通过", "danger"]],
    ["unknown", ["待核实", "unknown"]]
  ]);
  const messages = new Map([
    ["loading", "正在读取版本记录…"],
    ["unauthorized", "暂无查看权限，请联系项目负责人。"],
    ["unconfigured", "尚未配置核对规则，请检查工作台设置。"],
    ["error", "暂时无法核对，请重新读取来源记录。"],
    ["empty", "暂无可核对的版本。"]
  ]);
  const validText = s => typeof s === "string" && s.trim().length > 0;
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (validText(text)) el.textContent = text;
    return el;
  };
  function badge(value) {
    const [label, type] = status.get(value) || status.get("unknown");
    return node("span", "mf3-tag " + type, label);
  }
  function identified(rows) {
    return Array.isArray(rows) && rows.every(r => r && validText(r.id) && validText(r.title)) &&
      new Set(rows.map(r => r.id)).size === rows.length;
  }
  function normalize(required, record) {
    const input = record.checks;
    const expected = new Set(required.map(r => r.id));
    if (!Array.isArray(input) || input.some(c => !c || !expected.has(c.id)) ||
        new Set(input.map(c => c.id)).size !== input.length) return null;
    return required.map(({id, title}) => {
      const result = input.find(c => c.id === id);
      if (!result || !status.has(result.status)) {
        return {id, title, previous:result?.previous, status: "unknown", reason: "未取得这项检查的有效结果。"};
      }
      return {...result, title};
    });
  }

  class VersionReview extends HTMLElement {
    #data;
    #selected;
    connectedCallback() {
      // Allow a snapshot to be set before the deferred script is loaded.
      if (Object.hasOwn(this, "data")) {
        const initial = this.data;
        delete this.data;
        this.data = initial;
      } else this.#draw();
    }
    set data(value) {
      this.#data = undefined;
      this.#selected = undefined;
      this.replaceChildren();
      if (value != null) this.#data = structuredClone(value);
      this.#selected = this.#data?.selectedId ?? this.#data?.versions?.[0]?.id;
      this.#draw();
    }
    get selectedId() { return this.#selected; }

    #message(type, detail) {
      const note = node("p", "vr-message", detail || messages.get(type) || messages.get("error"));
      note.setAttribute("role", "status");
      this.replaceChildren(note);
    }
    #draw() {
      const data = this.#data;
      if (data?.state && data.state !== "ready") return this.#message(data.state, data.message);
      if (!data || !data.versions?.length) return this.#message("empty");
      if (!identified(data.required) || !data.required.length) return this.#message("unconfigured");
      if (!identified(data.versions)) return this.#message("error", "版本标识缺失或重复，无法绑定记录。");
      const item = data.versions.find(v => v.id === this.#selected);
      if (!item) return this.#message("error", "没有找到所选版本，请重新核实来源。");
      const checks = normalize(data.required, item);
      const header = node("div", "vr-head");
      const title = node("div", "vr-title");
      const names = new Map();
      for (const v of data.versions) names.set(v.title, (names.get(v.title) || 0) + 1);
      const displayName = v => names.get(v.title) > 1 ?
        (data.versions.indexOf(v) + 1) + " · " + v.title : v.title;
      title.append(node("h2", "mf3-h2", displayName(item)));
      if (item.meta) title.append(node("p", "vr-meta", item.meta));
      header.append(title);
      if (data.versions.length > 1) {
        const picker = node("select", "mf3-select");
        picker.setAttribute("aria-label", "切换核对版本");
        for (const v of data.versions) picker.add(new Option(displayName(v), v.id, false, v.id === item.id));
        picker.onchange = () => {
          this.#selected = picker.value;
          this.#draw();
          this.querySelector("select")?.focus({preventScroll:true});
          this.dispatchEvent(new CustomEvent("mf-version-change", {
            bubbles:true, composed:true, detail:{id:this.#selected}
          }));
        };
        header.append(picker);
      }
      this.replaceChildren(header);
      if (!checks) {
        this.append(node("p", "vr-message", "检查项重复或与清单不符，无法确认结果。"));
        return;
      }
      const first = checks.findIndex(c => c.status !== "pass");
      const complete = first < 0 && item.confirmed === true;
      const fails = checks.filter(c => c.status === "fail").length;
      const pending = checks.filter(c => c.status === "unknown").length;
      const counts = [fails && fails + " 项未通过", pending && pending + " 项待核实"].filter(Boolean);
      const band = node("div", "vr-band");
      const note = node("div");
      note.setAttribute("role", "status");
      const lead = complete ? "本版检查全部通过" : first < 0 ? "仍需核实总体结论" :
        counts.join(" · ");
      const detail = first >= 0 ?
        "先核对" + checks[first].title + "。" + (checks[first].reason || "") : complete ?
        "此处仅显示核对结果，不授予操作权限。" : "缺少来源方的明确通过结论，请核对原记录。";
      note.append(node("strong", "", lead), node("p", "", detail || "请展开检查项，核对原记录。"));
      const action = node("button", "mf3-btn mf3-btn-primary", first < 0 ? "查看各项依据" : "查看依据");
      action.type = "button";
      band.append(note, action);
      const previous = checks.some(c => status.has(c.previous));
      const column = previous ? "vr-grid vr-pair" : "vr-grid";
      const legend = node("div", column + " vr-legend");
      legend.setAttribute("aria-hidden", "true");
      legend.append(node("span", "", "检查项"));
      if (previous) legend.append(node("span", "", "原记录"));
      legend.append(node("span", "", "本次核对"));
      const list = node("div", "vr-list");
      const rows = checks.map((check, i) => {
        const row = node("details");
        const summary = node("summary", column);
        summary.append(node("span", "vr-name", check.title));
        if (previous) {
          const prior = node("span", "vr-previous", status.get(check.previous)?.[0] || "无记录");
          summary.append(prior);
        }
        summary.append(badge(check.status));
        summary.setAttribute("aria-description", previous ? "状态依次为原记录和本次核对" : "状态为本次核对结果");
        const content = node("div", "vr-evidence");
        content.append(node("p", "", check.reason || "本次没有提供说明。"));
        const facts = node("dl", "mf3-kv");
        if (Array.isArray(check.evidence)) {
          for (const fact of check.evidence) {
            if (validText(fact?.label) && validText(fact.value)) {
              facts.append(node("dt", "", fact.label), node("dd", "", fact.value));
            }
          }
        }
        if (facts.childElementCount) content.append(facts);
        else content.append(node("p", "vr-meta", "没有附加证据。"));
        if (i === first) row.className = "vr-first";
        row.append(summary, content);
        return row;
      });
      list.append(...rows);
      action.onclick = () => {
        if (first < 0) rows.forEach(r => { r.open = true; });
        const row = rows[Math.max(first, 0)];
        row.open = true;
        row.firstElementChild.focus({preventScroll:true});
        row.firstElementChild.scrollIntoView({block:"nearest"});
      };
      this.append(band, legend, list);
    }
  }
  customElements.define("mf3-version-review", VersionReview);
})();
