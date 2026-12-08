// Set .data to { unit, items: [{ id, name, category, size }] }; size is a
// nonnegative safe integer. The original item order survives removal and undo.
// Listen for mf-assets-change after local edits; the detail contains a snapshot.
(() => {
  'use strict';
  if (customElements.get('mf3-asset-selection')) return;

  class Mayf3AssetSelection extends HTMLElement {
    #items = [];
    #unit = 'MB';
    #selected = new Set();
    #removed = new Set();
    #history = [];
    #filter = '';
    #refs;

    set data({ unit = 'MB', items }) {
      if (!Array.isArray(items)) throw new TypeError('Expected a list of assets.');
      const seen = new Set();
      let total = 0;
      const entries = items.map(({ id, name, category, size }) => {
        total += size;
        if (typeof id !== 'string' || !id || seen.has(id) || !name || !category
            || !Number.isSafeInteger(size) || size < 0 || !Number.isSafeInteger(total)) {
          throw new TypeError('Assets need unique string IDs, labels and nonnegative integer sizes.');
        }
        seen.add(id);
        return { id, name: String(name), category: String(category), size };
      });
      this.#items = entries;
      this.#unit = String(unit);
      this.#selected.clear();
      this.#removed.clear();
      this.#history = [];
      this.#filter = '';
      if (this.#refs) {
        this.#refs.status.textContent = '';
        this.#refresh();
      }
    }

    connectedCallback() {
      if (this.#refs) return;
      if (Object.hasOwn(this, 'data')) {
        const initial = this.data;
        delete this.data;
        this.data = initial;
      }
      this.innerHTML = `
        <div class="mf3-assets-tools">
          <label>分类 <select class="mf3-select" data-part="filter"></select></label>
          <label class="mf3-assets-all"><input type="checkbox" data-part="all"> 全选当前列表</label>
        </div>
        <ul class="mf3-assets-list" data-part="rows"></ul>
        <p class="mf3-assets-empty" data-part="empty" hidden>当前分类没有素材。</p>
        <div class="mf3-assets-actions">
          <span data-part="summary" role="status"></span>
          <button class="mf3-btn mf3-btn-primary" data-part="remove" type="button">移出清单</button>
          <button class="mf3-btn mf3-btn-secondary" data-part="undo" type="button">撤销移出</button>
        </div>
        <p class="mf3-assets-message" data-part="status" role="status"></p>`;
      this.#refs = Object.fromEntries([...this.querySelectorAll('[data-part]')].map(el => [el.dataset.part, el]));
      const { filter, all, remove, undo } = this.#refs;
      filter.addEventListener('change', () => {
        this.#filter = filter.value;
        this.#selected.clear();
        this.#refresh();
      });
      all.addEventListener('change', () => {
        this.#selected = new Set(all.checked ? this.#visible().map(item => item.id) : []);
        this.#refresh();
      });
      remove.addEventListener('click', () => this.#remove());
      undo.addEventListener('click', () => this.#undo());
      this.#refresh();
    }

    #visible() {
      return this.#items.filter(item => !this.#removed.has(item.id)
        && (!this.#filter || item.category === this.#filter));
    }

    #refresh() {
      const { filter, rows, empty } = this.#refs;
      const categories = [...new Set(this.#items.map(item => item.category))];
      filter.replaceChildren(new Option('全部分类', ''), ...categories.map(label => new Option(label, label)));
      filter.value = this.#filter;
      const visible = this.#visible();
      const fragment = document.createDocumentFragment();
      for (const item of visible) {
        const row = document.createElement('li');
        const label = document.createElement('label');
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = this.#selected.has(item.id);
        const name = document.createElement('strong');
        name.textContent = item.name;
        const category = document.createElement('small');
        category.textContent = item.category;
        const info = document.createElement('span');
        info.append(name, category);
        const size = document.createElement('span');
        size.className = 'mf3-asset-size';
        size.textContent = item.size.toLocaleString('zh-CN') + ' ' + this.#unit;
        label.append(box, info, size);
        row.append(label);
        box.addEventListener('change', () => {
          if (box.checked) this.#selected.add(item.id);
          else this.#selected.delete(item.id);
          this.#updateActions(visible);
        });
        fragment.append(row);
      }
      rows.replaceChildren(fragment);
      empty.hidden = visible.length !== 0;
      this.#updateActions(visible);
    }

    #updateActions(visible) {
      const { all, summary, remove, undo } = this.#refs;
      const count = this.#selected.size;
      const size = visible.reduce((sum, item) => sum + (this.#selected.has(item.id) ? item.size : 0), 0);
      all.disabled = visible.length === 0;
      all.checked = count > 0 && count === visible.length;
      all.indeterminate = count > 0 && count < visible.length;
      summary.textContent = '已选 ' + count + ' 项 · ' + size.toLocaleString('zh-CN') + ' ' + this.#unit;
      remove.disabled = count === 0;
      undo.disabled = this.#history.length === 0;
    }

    #remove() {
      const ids = [...this.#selected];
      if (!ids.length) return;
      for (const id of ids) this.#removed.add(id);
      this.#history.push(ids);
      this.#selected.clear();
      this.#refresh();
      this.#refs.status.textContent = '已移出 ' + ids.length + ' 项。';
      this.#refs.undo.focus();
      this.#notify('remove', ids);
    }

    #undo() {
      const ids = this.#history.pop();
      if (!ids) return;
      for (const id of ids) this.#removed.delete(id);
      this.#refresh();
      this.#refs.status.textContent = '已恢复 ' + ids.length + ' 项。';
      if (this.#refs.undo.disabled) this.#refs.filter.focus();
      this.#notify('undo', ids);
    }

    #notify(action, ids) {
      const items = this.#items.filter(item => !this.#removed.has(item.id)).map(item => ({ ...item }));
      this.dispatchEvent(new CustomEvent('mf-assets-change', {
        bubbles: true, detail: { action, affectedIds: [...ids], items }
      }));
    }
  }

  customElements.define('mf3-asset-selection', Mayf3AssetSelection);
})();
