// Set .data to { unit, items: [{ id, name, category, size }] }; size is a
// nonnegative safe integer. The original item order survives removal and undo.
// Listen for mf-assets-change after local edits; the detail contains a snapshot.
(() => {
  'use strict';
  if (customElements.get('mf3-asset-selection')) return;

  const fileMarks = {
    audio: 'M8 17v-4m3 7V10m3 8v-6m3 4v-2',
    video: 'M10 11l7 4-7 4z',
    file: 'M7 12h10M7 15h10M7 18h6'
  };

  function fileIcon(name) {
    const type = /\.(wav|aiff?|flac|m4a|mp3|ogg)$/i.test(name) ? 'audio'
      : /\.(mov|mp4|webm|mkv|avi|m4v)$/i.test(name) ? 'video' : 'file';
    const mark = document.createElement('span');
    mark.className = 'mf3-file-mark mf3-file-' + type;
    mark.setAttribute('aria-hidden', 'true');
    // Only fixed path data is interpolated. Names and categories are text nodes.
    mark.innerHTML = `<svg viewBox="0 0 24 26" fill="none" stroke="currentColor"
        stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 1.5h9l7 7V22a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 22V4a2.5 2.5 0 0 1 2-2.5Z"
        fill="currentColor" fill-opacity=".1" stroke-opacity=".55"/>
      <path d="M14 1.5V7a1.5 1.5 0 0 0 1.5 1.5H21Z" fill="currentColor" opacity=".3"/>
      <path d="${fileMarks[type]}" stroke-width="1.5" fill="${type === 'video' ? 'currentColor' : 'none'}"/>
    </svg>`;
    return mark;
  }

  class Mayf3AssetSelection extends HTMLElement {
    #items = [];
    #unit = 'MB';
    #selected = new Set();
    #removed = new Set();
    #history = [];
    #filter = '';
    #refs;
    #toolbarSize = new ResizeObserver(([entry]) => {
      // Keep keyboard focus visible below a wrapping, sticky toolbar.
      const height = entry.borderBoxSize[0].blockSize;
      this.style.setProperty('--mf-assets-toolbar-size', height + 'px');
    });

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

    disconnectedCallback() {
      this.#toolbarSize.disconnect();
    }

    connectedCallback() {
      if (this.#refs) {
        this.#toolbarSize.observe(this.#refs.tools);
        return;
      }
      if (Object.hasOwn(this, 'data')) {
        const initial = this.data;
        delete this.data;
        this.data = initial;
      }
      this.innerHTML = `
        <div class="mf3-assets-tools" data-part="tools">
          <div class="mf3-assets-filters">
            <label class="mf3-assets-all"><input type="checkbox" data-part="all"> 全选当前列表</label>
            <select class="mf3-select" data-part="filter" aria-label="分类"></select>
          </div>
          <div class="mf3-assets-actions">
            <span data-part="summary" role="status"></span>
            <button class="mf3-btn mf3-btn-quiet" data-part="undo" type="button">撤销移出</button>
            <button class="mf3-btn mf3-btn-primary" data-part="remove" type="button">移出清单</button>
          </div>
          <div class="mf3-assets-columns" aria-hidden="true">
            <span>名称</span><span>分类</span><span>大小</span>
          </div>
        </div>
        <p class="mf3-assets-message" data-part="status" role="status"></p>
        <ul class="mf3-assets-list" data-part="rows"></ul>
        <p class="mf3-assets-empty" data-part="empty" hidden>当前分类没有素材。</p>`;
      this.#refs = Object.fromEntries([...this.querySelectorAll('[data-part]')].map(el => [el.dataset.part, el]));
      this.#toolbarSize.observe(this.#refs.tools);
      const { filter, all, remove, undo } = this.#refs;
      filter.addEventListener('change', () => {
        this.#filter = filter.value;
        this.#refs.status.textContent = '';
        this.#selected.clear();
        this.#refresh();
      });
      all.addEventListener('change', () => {
        this.#refs.status.textContent = '';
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
        info.className = 'mf3-asset-info';
        info.append(name, category);
        const size = document.createElement('span');
        size.className = 'mf3-asset-size';
        size.textContent = item.size.toLocaleString('zh-CN') + ' ' + this.#unit;
        label.append(box, fileIcon(item.name), info, size);
        row.append(label);
        box.addEventListener('change', () => {
          this.#refs.status.textContent = '';
          if (box.checked) this.#selected.add(item.id);
          else this.#selected.delete(item.id);
          this.#updateActions(visible);
        });
        fragment.append(row);
      }
      rows.replaceChildren(fragment);
      empty.hidden = visible.length !== 0;
      empty.textContent = this.#filter ? '当前分类没有素材，可切换分类查看。' : '清单中暂时没有素材。';
      this.#updateActions(visible);
    }

    #updateActions(visible) {
      const { all, summary, remove, undo } = this.#refs;
      const count = this.#selected.size;
      const size = visible.reduce((sum, item) => sum + (this.#selected.has(item.id) ? item.size : 0), 0);
      all.disabled = visible.length === 0;
      all.checked = count > 0 && count === visible.length;
      all.indeterminate = count > 0 && count < visible.length;
      summary.textContent = count
        ? '已选 ' + count + ' 项 · ' + size.toLocaleString('zh-CN') + ' ' + this.#unit
        : '共 ' + visible.length + ' 项';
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
