/**
 * A read-only view of execution records, for use inside a .mf3 theme root.
 * Set element.records to [{id, title, status, summary?, steps: [
 *   {id, title, status, summary?, evidence?: [{label, value}]}
 * ]}]. IDs are nonempty strings, unique within their respective lists.
 * Assign a new snapshot to update the view. Evidence values are plain text.
 */
(() => {
  if (customElements.get("mf3-trace-inspector")) return;

  const statuses = new Map([
    ["succeeded", ["已完成", "success"]],
    ["running", ["执行中", "info"]],
    ["failed", ["失败", "danger"]],
    ["blocked", ["受阻", "warning"]],
    ["pending", ["待执行", "unknown"]],
    ["unknown", ["待核实", "unknown"]],
  ]);
  const statusOf = item => statuses.get(item.status) ?? statuses.get("unknown");

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function badge(item) {
    const [label, tone] = statusOf(item);
    return node("span", "mf3-tag " + tone, label);
  }

  function validateRows(rows, kind) {
    if (!Array.isArray(rows)) throw new TypeError(kind + " must be an array");
    const ids = new Set();
    for (const row of rows) {
      if (!row || typeof row.id !== "string" || !row.id.trim() || ids.has(row.id) ||
          typeof row.title !== "string" || !row.title.trim()) {
        throw new TypeError(kind + " entries require a unique id and a title");
      }
      ids.add(row.id);
    }
  }

  function preferredStep(steps) {
    return steps.find(s => s.status === "failed" || s.status === "blocked") ??
      steps.find(s => s.status === "running") ?? steps[0];
  }

  class TraceInspector extends HTMLElement {
    #records = [];
    #recordId = null;
    #stepId = null;
    #lastRowId = null;

    constructor() {
      super();
      this.addEventListener("keydown", event => {
        if (event.defaultPrevented || event.isComposing || event.key !== "Escape") return;
        const reader = event.target.closest(".trace-reader");
        if (!reader) return;
        event.preventDefault();
        this.#returnToList(reader.dataset.recordId);
      });
    }

    connectedCallback() {
      // Upgrade records assigned by a host before this element was defined.
      if (Object.hasOwn(this, "records")) {
        const records = this.records;
        delete this.records;
        this.records = records;
      } else {
        this.#render();
      }
    }

    get records() { return this.#records; }

    set records(records) {
      validateRows(records, "records");
      for (const record of records) {
        validateRows(record.steps, "steps");
        for (const step of record.steps) {
          if (step.evidence !== undefined && (!Array.isArray(step.evidence) ||
              step.evidence.some(item => !item || typeof item.label !== "string" ||
                typeof item.value !== "string"))) {
            throw new TypeError("Evidence requires an array of text label/value pairs");
          }
        }
      }
      const active = this.contains(document.activeElement) ? document.activeElement : null;
      const focusRole = active?.dataset.focusRole;
      const focusKey = active?.dataset.key;
      const readerId = active?.closest(".trace-reader")?.dataset.recordId;
      this.#records = records;
      if (!this.isConnected) return;
      this.#render();
      if (focusRole) {
        const targets = [...this.querySelectorAll("[data-focus-role]")];
        const visible = targets.filter(el => el.getClientRects().length);
        const target = visible.find(el => el.dataset.focusRole === focusRole &&
          el.dataset.key === focusKey && el.closest(".trace-reader")?.dataset.recordId === readerId)
          ?? visible.find(el => el.dataset.focusRole === "heading");
        target?.focus();
      }
    }

    #heading(text, level = "h2") {
      const heading = node(level, "mf3-h2", text);
      heading.tabIndex = -1;
      heading.dataset.focusRole = "heading";
      return heading;
    }

    #render() {
      const active = this.#records.find(item => item.id === this.#recordId);
      if (!active) {
        this.#recordId = null;
        this.#stepId = null;
      }
      // At desktop widths the reader previews the most urgent item. On a
      // narrow screen it opens only when the user activates a record.
      const preview = active ?? this.#records.find(item => item.id === this.#lastRowId)
        ?? preferredStep(this.#records);
      const split = node("div", "trace-split");
      split.classList.toggle("has-detail", Boolean(active));
      split.append(this.#list(preview));
      if (preview) split.append(this.#detail(preview));
      this.replaceChildren(split);
    }

    #returnToList(id) {
      this.#recordId = null;
      this.#stepId = null;
      this.#render();
      [...this.querySelectorAll('[data-focus-role="record"]')]
        .find(row => row.dataset.key === id)?.focus();
    }

    #list(preview) {
      const rail = node("div", "trace-rail");
      const heading = this.#heading("执行记录");
      const head = node("div", "trace-heading");
      head.append(heading, node("span", "mf3-meta", this.#records.length + " 条"));
      const rows = node("ul", "mf3-rows trace-records");
      for (const record of this.#records) {
        const li = node("li");
        const button = node("button", "mf3-row trace-record");
        button.type = "button";
        button.dataset.focusRole = "record";
        button.dataset.key = record.id;
        if (record === preview) button.classList.add("is-preview");
        if (record.id === this.#recordId) button.setAttribute("aria-current", "true");
        if (record.id === this.#lastRowId) button.classList.add("is-selected");
        const copy = node("span", "mf3-row-main");
        copy.append(node("span", "mf3-row-title", record.title),
          node("span", "mf3-row-sub mf3-mono", record.id));
        const arrow = node("span", "trace-arrow");
        arrow.setAttribute("aria-hidden", "true");
        button.append(copy, badge(record), arrow);
        button.addEventListener("click", () => {
          this.#recordId = record.id;
          this.#lastRowId = record.id;
          this.#stepId = null;
          this.#render();
          this.querySelector('.trace-reader [data-focus-role="heading"]').focus();
        });
        li.append(button);
        rows.append(li);
      }
      rail.append(head, this.#records.length ? rows :
        node("p", "trace-empty", "当前没有执行记录。"));
      return rail;
    }

    #detail(record) {
      const reader = node("div", "trace-reader");
      reader.dataset.recordId = record.id;
      const back = node("button", "mf3-btn mf3-btn-quiet mf3-btn-sm trace-back", "返回执行记录");
      back.type = "button";
      back.dataset.focusRole = "back";
      back.addEventListener("click", () => this.#returnToList(record.id));
      const head = node("header", "trace-detail-head");
      const heading = this.#heading(record.title);
      const meta = node("div", "trace-meta");
      meta.append(node("span", "mf3-mono mf3-meta", record.id), badge(record));
      head.append(meta, heading);
      if (record.summary) head.append(node("p", "mf3-secondary", record.summary));
      reader.append(back, head);
      if (!record.steps.length) {
        this.#stepId = null;
        reader.append(node("p", "trace-empty", "这次执行尚无步骤记录。"));
        return reader;
      }
      const selectedStep = record.steps.find(step => step.id === this.#stepId) ??
        preferredStep(record.steps);
      this.#stepId = selectedStep.id;
      const layout = node("div", "trace-layout");
      const rail = node("section", "trace-steps");
      rail.append(node("h3", "mf3-h3", "执行步骤"));
      const items = node("ol");
      const evidence = node("section", "trace-evidence mf3-stack");
      const message = node("p", "mf3-sr");
      message.setAttribute("role", "status");
      for (const [index, step] of record.steps.entries()) {
        const li = node("li");
        const button = node("button", "mf3-row trace-step");
        button.type = "button";
        button.dataset.focusRole = "step";
        button.dataset.key = step.id;
        button.setAttribute("aria-pressed", String(step.id === this.#stepId));
        const mark = node("span", "trace-number mf3-mono", String(index + 1).padStart(2, "0"));
        mark.setAttribute("aria-hidden", "true");
        button.append(mark, node("span", "mf3-row-title", step.title), badge(step));
        button.addEventListener("click", () => {
          // Choosing a step in the wide preview opens that record too. Keep it
          // open if the container narrows or a fresh snapshot arrives.
          if (!this.#recordId) {
            this.#recordId = this.#lastRowId = record.id;
            reader.parentElement.classList.add("has-detail");
            this.querySelector(".trace-record.is-preview").setAttribute("aria-current", "true");
          }
          this.#stepId = step.id;
          for (const b of items.querySelectorAll("button")) {
            b.setAttribute("aria-pressed", String(b === button));
          }
          this.#evidence(evidence, step);
          message.textContent = "已显示" + step.title + "的记录，证据 " + (step.evidence?.length ?? 0) + " 项。";
        });
        li.append(button);
        items.append(li);
      }
      rail.append(items);
      this.#evidence(evidence, selectedStep);
      layout.append(rail, evidence);
      reader.append(layout, message);
      return reader;
    }

    #evidence(panel, step) {
      const title = node("h3", "mf3-h3", step.title + " · 步骤记录");
      panel.replaceChildren(title);
      if (step.summary) panel.append(node("p", "mf3-body", step.summary));
      if (!step.evidence?.length) {
        panel.append(node("p", "mf3-meta", "此步骤尚无证据。"));
        return;
      }
      const pairs = node("dl", "mf3-kv");
      for (const item of step.evidence) {
        pairs.append(node("dt", "", item.label), node("dd", "", item.value));
      }
      panel.append(pairs);
    }
  }
  customElements.define("mf3-trace-inspector", TraceInspector);
})();
