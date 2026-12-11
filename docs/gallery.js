(() => {
  const byId = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const paths = {
    menu: 'M3 6h18M3 12h18M3 18h18',
    next: 'm9 6 6 6-6 6', arrow: 'M4 12h16m-6-6 6 6-6 6',
    out: 'M6 18 18 6M7 6h11v11',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    moon: 'M20.8 14a9.2 9.2 0 0 1-11-11A9.2 9.2 0 1 0 20.8 14Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19',
    pointer: 'M4 4 10 21 13 14 20 11Z M14 15l6 6',
    tag: 'M3 4h9l9 9-8 8-10-10Z M9 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
    field: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM7 9v6m3-3h7',
    switch: 'M8 6h8a6 6 0 0 1 0 12H8A6 6 0 1 1 8 6ZM18.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
    list: 'M3 5h18v14H3ZM3 10h18M3 14.5h18M9 10v9',
    trace: 'M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM21 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM8 5h8a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h8',
    folder: 'M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
    palette: 'M12 3a9 9 0 1 0 0 18q3 0 2-3t3-3q4 1 4-3a9 9 0 0 0-9-9ZM7 14h.3M8 9h.3M12 7h.3M16 9h.3',
    type: 'M4 8V5h16v3M12 5v14M8 19h8',
    pulse: 'M2 12h5l3-9 4 18 3-9h5',
    sliders: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7ZM13 10h4v4h-4ZM7 16h4v4H7Z',
    adjust: 'M3 7h6m4 0h8M3 17h10m4 0h4M13 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
    save: 'M4 3h12l5 5v13H3V3ZM8 3v6h8V3M7 21v-8h10v8',
    trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
    code: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  };
  function drawIcon(el, name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'line-icon');
    for (const [key, val] of Object.entries({ d: paths[name], fill: 'none', stroke: 'currentColor',
      'stroke-width': 1.7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })) path.setAttribute(key, val);
    svg.append(path);
    el.prepend(svg);
  }
  all('[data-icon]').forEach(el => drawIcon(el, el.dataset.icon));

  // A static engraving: shared control points fan out into the crests.
  const sea = byId('waves');
  function wave(first, last, lines, color, opacity) {
    for (let i = 0; i < lines; i++) {
      const path = document.createElementNS(sea.namespaceURI, 'path');
      const t = i / (lines - 1);
      const p = first.map((v,j) => (v + (last[j]-v)*t).toFixed(2));
      path.setAttribute('d', 'M' + p.slice(0,2).join(' ') + ' C' + p.slice(2).join(' '));
      path.setAttribute('stroke', color);
      path.setAttribute('opacity', opacity);
      path.setAttribute('stroke-width', narrow.matches ? '2.5' : '1.1');
      sea.append(path);
    }
  }
  const narrow = matchMedia('(max-width: 44rem)');
  function drawSea() {
    sea.replaceChildren();
    wave([3,138,115,142,147,36,257,68,353,96,403,160,577,134],
         [3,138,123,141,164,163,258,149,364,133,416,138,577,134],
         narrow.matches ? 9 : 25,'var(--mf-chart-2)',.42);
    wave([3,150,127,154,165,89,278,113,405,140,425,-43,577,134],
         [3,150,126,151,181,183,278,163,397,138,427,139,577,134],
         narrow.matches ? 14 : 36,'currentColor',.64);
    wave([73,155,193,173,249,90,337,63,439,31,463,164,577,134],
         [73,155,192,175,228,199,336,150,429,108,453,156,577,134],
         narrow.matches ? 9 : 26,'currentColor',.72);
  }
  narrow.addEventListener('change', drawSea);
  drawSea();

  let timeout;
  function notify(message) {
    clearTimeout(timeout);
    const toast = byId('toast');
    toast.textContent = message;
    toast.classList.add('show');
    timeout = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  const palette = { 'surface-canvas':'画布', 'surface-default':'纸面', 'text-primary':'墨色',
    accent:'主操作', info:'信息', attention:'提醒' };
  async function copy(text, fallback) {
    try {
      await navigator.clipboard.writeText(text);
      notify('已复制');
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(fallback);
      selection.removeAllRanges();
      selection.addRange(range);
      notify('浏览器未允许复制，请手动复制所选文字。');
    }
  }
  function refreshPalette() {
    const values = getComputedStyle(document.body);
    byId('palette').replaceChildren(...Object.entries(palette).map(([token, label]) => {
      const node = document.createElement('button');
      const code = document.createElement('code');
      node.style.setProperty('--sample', 'var(--mf-' + token + ')');
      code.textContent = values.getPropertyValue('--mf-' + token).trim().toUpperCase();
      node.append(label, code);
      node.title = '复制 ' + code.textContent;
      node.onclick = () => copy(code.textContent, code);
      return node;
    }));
  }
  refreshPalette();
  byId('themeBtn').onclick = event => {
    const dark = document.body.dataset.theme !== 'dark';
    document.body.dataset.theme = dark ? 'dark' : 'light';
    const toggle = event.currentTarget;
    toggle.title = dark ? '切换到浅色' : '切换到深色';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.replaceChildren();
    drawIcon(toggle, dark ? 'sun' : 'moon');
    refreshPalette();
    notify(dark ? '已切换深色外观' : '已切换浅色外观');
  };
  const measure = () => all('.type-scale code').forEach(el => {
    el.dataset.role ||= el.textContent;
    el.textContent = el.dataset.role + ' · ' + getComputedStyle(el.previousElementSibling).fontSize;
  });
  measure();
  window.addEventListener('resize', measure);

  if (!/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('#find kbd').dataset.shortcut = 'Ctrl K';
  const menu = byId('menu'), query = byId('query');
  const links = all('#directory a');
  const anchors = links.filter(link => link.hash);
  function scrollSpy() {
    const limit = document.querySelector('.mast').offsetHeight + 24;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
    const target = anchors.find(link => link.hash === location.hash);
    const nearEnd = target && document.querySelector(target.hash).getBoundingClientRect().top >= limit - 24;
    const active = atEnd ? (nearEnd ? target : anchors.at(-1)) : anchors.filter(link =>
      document.querySelector(link.hash).getBoundingClientRect().top <= limit).at(-1) || anchors[0];
    for (const link of anchors) {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    byId('current').textContent = active.textContent;
  }
  document.addEventListener('scroll', scrollSpy, { passive: true });
  window.addEventListener('hashchange', scrollSpy);
  window.addEventListener('resize', scrollSpy);
  scrollSpy();
  const normalize = value => value.toLowerCase().replace(/[\s/-]/g, '');
  const index = links.map(link => {
    const title = link.hash && document.querySelector(link.hash + ' > .section-title h2 span');
    return normalize([link.textContent, link.dataset.keywords, link.hash, title?.textContent].join(' '));
  });
  function find() {
    const term = normalize(query.value);
    const choices = links.filter((_, i) => index[i].includes(term));
    byId('choices').replaceChildren(...choices.map(item => {
      const link = item.cloneNode(true);
      link.removeAttribute('aria-current');
      link.onclick = () => menu.close();
      return link;
    }));
    byId('nothing').hidden = choices.length !== 0;
    byId('choices').parentElement.scrollTop = 0;
  }
  function showMenu() {
    query.value = '';
    find();
    menu.showModal();
    query.focus();
  }
  query.oninput = find;
  query.onkeydown = e => {
    if (e.isComposing) return;
    if (e.key === 'Enter') byId('choices').firstElementChild?.click();
    if (e.key === 'Escape') {
      e.preventDefault();
      menu.close();
    }
  };
  byId('find').onclick = byId('openDirectory').onclick = showMenu;
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
      e.preventDefault();
      showMenu();
    }
  });

  const modal = byId('modal');
  function confirmSample(title, detail, label, result, danger = false) {
    byId('dialogTitle').textContent = title;
    byId('dialogDescription').textContent = detail;
    byId('confirm').textContent = label;
    byId('confirm').className = 'mf3-btn ' + (danger ? 'mf3-btn-danger' : 'mf3-btn-primary');
    byId('cancel').textContent = danger ? '取消' : '稍后';
    modal.returnValue = '';
    modal.onclose = () => { if (modal.returnValue === 'confirm') notify(result); };
    modal.showModal();
  }
  byId('save').onclick = byId('preferences').onclick = () => {
    const current = [byId('density').selectedOptions[0].textContent + '布局',
      byId('autosave').checked ? '自动保存' : '手动保存',
      byId('team').checked ? '团队协作' : '个人使用'];
    confirmSample('保存工作区设置？', current.join('，') + '。设置仅用于本页演示，刷新后恢复默认。',
      '保存更改', '已应用本页偏好');
  };
  byId('publish').onclick = () => confirmSample('预览发布更新', '这是发布前的确认示例，只演示交互，不会发布任何内容。',
    '完成演示', '已结束发布演示');
  byId('delete').onclick = () => confirmSample('删除示例项目？', '此操作仅演示二次确认，不会删除真实项目。',
    '模拟删除', '删除演示已完成', true);
  byId('draft').onclick = () => notify('已演示保存草稿');
  byId('cancelSample').onclick = () => notify('已取消本次操作');
  byId('notice').onclick = () => notify('这是一条示例通知');
  for (const id of ['autosave', 'team']) {
    const input = byId(id);
    input.onchange = () => notify(input.labels[0].textContent + (input.checked ? '已开启' : '已关闭'));
  }
  byId('endpoint').oninput = e => {
    const field = e.currentTarget;
    let valid = !field.value;
    try {
      const url = new URL(field.value);
      valid = ['https:', 'http:'].includes(url.protocol) && url.hostname.includes('.');
    } catch { /* Incomplete input. */ }
    field.setAttribute('aria-invalid', String(!valid));
    byId('addressHint').hidden = valid;
  };
  const search = byId('lookup');
  search.oninput = () => {
    let total = 0;
    const term = search.value.trim().toLowerCase();
    for (const row of all('#taskQueue tbody tr')) {
      row.hidden = !row.textContent.toLowerCase().includes(term);
      if (!row.hidden) total++;
    }
    byId('searchHint').hidden = !term;
    byId('searchHint').textContent = !term ? '' : total ? '匹配 ' + total + ' 项，按回车查看' : '没有匹配项，请更换关键词';
    byId('matchCount').textContent = term ? (total ? '匹配 ' + total + ' 项' : '没有匹配的工作项，请查看全部。') : '';
  };
  search.onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing) {
      byId('tasks').focus({ preventScroll: true });
      byId('tasks').scrollIntoView();
    }
  };
  byId('allTasks').onclick = () => {
    search.value = '';
    search.oninput();
    notify('正在显示全部工作项');
  };
  const density = byId('density');
  function setDensity(value) {
    const descriptions = {compact:'紧凑布局，适合集中检查多条记录。', comfortable:'舒适布局，适合日常项目管理与阅读。', spacious:'宽松布局，适合展示较长的工作项。'};
    density.value = byId('taskQueue').dataset.density = value;
    byId('densityCopy').textContent = descriptions[value];
    for (const b of all('#densityTabs button')) b.setAttribute('aria-pressed', String(b.dataset.value === value));
    notify('任务队列已切换为' + density.selectedOptions[0].textContent + '布局');
  }
  density.onchange = () => setDensity(density.value);
  function group(id, action) {
    const buttons = all('#' + id + ' button');
    buttons.forEach((button, index) => {
      button.onclick = () => action(button);
      button.onkeydown = e => {
        const n = buttons.length;
        const next = { ArrowLeft:(index+n-1)%n, ArrowRight:(index+1)%n, Home:0, End:n-1 }[e.key];
        if (next !== undefined) {
          e.preventDefault();
          buttons[next].focus();
          buttons[next].click();
        }
      };
    });
  }
  group('densityTabs', b => setDensity(b.dataset.value));
  group('sizes', current => {
    for (const b of all('#sizes button')) b.setAttribute('aria-pressed', String(b === current));
    for (const b of all('#buttonExamples button')) {
      for (const size of ['sm','lg']) b.classList.toggle('mf3-btn-' + size, current.dataset.size === size);
    }
  });

  // Export the current sample, including edits but excluding catalogue event bindings.
  function example(container) {
    const fragment = container.cloneNode(true);
    const fields = container.querySelectorAll('input, select');
    fragment.querySelectorAll('input, select').forEach((node,i) => {
      const field = fields[i];
      if (field.type === 'checkbox') node.toggleAttribute('checked', field.checked);
      else if (field.tagName === 'SELECT') [...node.options].forEach((o,j) => o.toggleAttribute('selected',j===field.selectedIndex));
      else node.value = node.defaultValue = field.value;
    });
    fragment.querySelectorAll('button').forEach(button => button.type = 'button');
    fragment.querySelectorAll('svg').forEach(svg => {
      svg.removeAttribute('class');
      svg.setAttribute('width', '16');
      svg.setAttribute('height', '16');
    });
    fragment.querySelectorAll('[data-icon]').forEach(el => el.removeAttribute('data-icon'));
    fragment.querySelectorAll('[aria-controls]').forEach(el => el.removeAttribute('aria-controls'));
    fragment.querySelectorAll('a, #searchHint').forEach(el => el.remove());
    const layout = container.classList.contains('examples') ? 'mf3-row-flex' : 'mf3-stack';
    return '<div class="mf3 ' + layout + '">\n  ' + fragment.innerHTML.trim().replace(/\n        /g, '\n') + '\n</div>';
  }
  const samples = [];
  for (const trigger of all('.source')) {
    const section = trigger.closest('section');
    const sample = section.querySelector('[data-sample]');
    const panel = document.createElement('div');
    panel.hidden = true;
    panel.id = section.id + '-code';
    panel.className = 'code-view';
    panel.innerHTML = '<header><span>HTML 示例 · 需加载 V3 基础样式并接入交互</span><button class="mf3-btn mf3-btn-secondary mf3-btn-sm">复制</button></header><pre tabindex="0"></pre>';
    section.append(panel);
    trigger.setAttribute('aria-controls', panel.id);
    const pre = panel.querySelector('pre');
    function refresh() { if (!panel.hidden) pre.textContent = example(sample); }
    trigger.onclick = () => {
      panel.hidden = !panel.hidden;
      trigger.setAttribute('aria-expanded', String(!panel.hidden));
      refresh();
    };
    panel.querySelector('button').onclick = () => copy(pre.textContent, pre);
    samples.push(refresh);
  }
  function refreshExamples() { samples.forEach(refresh => refresh()); }
  byId('sizes').addEventListener('click', refreshExamples);
  byId('densityTabs').addEventListener('click', refreshExamples);
  byId('allTasks').addEventListener('click', refreshExamples);
  document.querySelector('main').addEventListener('input', refreshExamples);
  document.querySelector('main').addEventListener('change', refreshExamples);
})();
