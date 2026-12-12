// Set .data to { capacity, unit, segments: [{ label, amount }] }.
// Pass nonnegative safe integers in the same unit, for example bytes or MB.
(() => {
  'use strict';
  if (customElements.get('mf3-capacity-meter')) return;

  class Mayf3CapacityMeter extends HTMLElement {
    #activeLabel = null;
    #data = { capacity: 0, unit: 'MB', segments: [] };

    set data({ capacity, unit = 'MB', segments }) {
      if (!Number.isSafeInteger(capacity) || capacity < 0 || !Array.isArray(segments)) {
        throw new TypeError('Expected a nonnegative integer capacity and a segment list.');
      }
      let total = 0;
      const labels = new Set();
      const entries = segments.map(({ label, amount }) => {
        total += amount;
        if (typeof label !== 'string' || !label || labels.has(label) || !Number.isSafeInteger(amount) || amount < 0 || !Number.isSafeInteger(total)) {
          throw new TypeError('Each segment needs a label and a nonnegative integer amount.');
        }
        labels.add(label);
        return { label, amount };
      });
      if (!labels.has(this.#activeLabel)) this.#activeLabel = null;
      this.#data = { capacity, unit: String(unit), segments: entries };
      this.#render();
    }

    connectedCallback() {
      if (Object.hasOwn(this, 'data')) {
        const initial = this.data;
        delete this.data;
        this.data = initial;
      } else {
        this.#render();
      }
    }

    #render() {
      const focused = this.contains(document.activeElement) ? document.activeElement.dataset.category : null;
      const { capacity, unit, segments } = this.#data;
      const used = segments.reduce((sum, entry) => sum + entry.amount, 0);
      const amount = n => n.toLocaleString('zh-CN') + ' ' + unit;
      const summary = document.createElement('p');
      summary.className = 'mf3-capacity-summary';
      const total = document.createElement('strong');
      total.textContent = amount(used);
      const limit = document.createElement('span');
      limit.textContent = '已用 / 总量 ' + amount(capacity);
      summary.append(total, ' ', limit);
      if (capacity) {
        const percentage = document.createElement('span');
        percentage.className = 'mf3-capacity-percent';
        percentage.textContent = (used / capacity).toLocaleString('zh-CN', { style: 'percent', maximumFractionDigits: 1 });
        summary.append(percentage);
      }

      const bar = document.createElement('div');
      bar.className = 'mf3-capacity-track';
      bar.setAttribute('aria-hidden', 'true');
      const legend = document.createElement('ul');
      legend.className = 'mf3-capacity-legend';
      const denominator = Math.max(used, capacity);
      for (const [index, entry] of segments.entries()) {
        const segment = document.createElement('span');
        const swatch = document.createElement('i');
        segment.dataset.tone = swatch.dataset.tone = String(index % 4);
        segment.style.inlineSize = denominator ? (entry.amount / denominator * 100) + '%' : '0%';
        bar.append(segment);
        swatch.setAttribute('aria-hidden', 'true');
        const detail = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.category = entry.label;
        button.className = 'mf3-capacity-key';
        const name = document.createElement('span');
        name.textContent = entry.label;
        const count = document.createElement('span');
        count.textContent = amount(entry.amount);
        button.append(swatch, name, count);
        button.addEventListener('click', () => {
          this.#activeLabel = this.#activeLabel === entry.label ? null : entry.label;
          this.#highlight();
        });
        segment.dataset.category = entry.label;
        detail.append(button);
        legend.append(detail);
      }
      const remaining = document.createElement('li');
      remaining.className = 'mf3-capacity-available';
      const amountLeft = document.createElement('span');
      amountLeft.textContent = amount(Math.abs(capacity - used));
      remaining.append(used > capacity ? '超出容量' : '可用', amountLeft);
      remaining.classList.toggle('is-over', used > capacity);
      legend.append(remaining);
      this.replaceChildren(summary, bar, legend);
      this.#highlight();
      if (focused) {
        const buttons = [...legend.querySelectorAll('button')];
        buttons.find(button => button.dataset.category === focused)?.focus({ preventScroll: true });
      }
    }
    #highlight() {
      for (const segment of this.querySelectorAll('.mf3-capacity-track span')) {
        segment.classList.toggle('is-muted', Boolean(this.#activeLabel && segment.dataset.category !== this.#activeLabel));
      }
      for (const button of this.querySelectorAll('.mf3-capacity-key')) {
        button.setAttribute('aria-pressed', String(button.dataset.category === this.#activeLabel));
      }
    }
  }

  customElements.define('mf3-capacity-meter', Mayf3CapacityMeter);
})();
