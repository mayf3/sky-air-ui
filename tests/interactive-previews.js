/* Browser smoke checks using real layout and the same entry points as a consumer. */
(async () => {
  const lines = [];
  const report = document.querySelector('#results');

  function check(value, message) {
    if (!value) throw new Error(message);
  }

  function input(element, value) {
    element.value = value;
    element.dispatchEvent(new Event('input', { bubbles: true }));
  }

  async function studio(doc) {
    const byId = id => doc.getElementById(id);
    const position = byId('tasks').querySelector('.mf3-row');
    const defaultColor = byId('canvas-color').value;
    const defaultRatio = byId('ratio-action').textContent;
    const style = node => doc.defaultView.getComputedStyle(node);
    check(defaultColor === '#f1f6fa', 'Sky Air canvas');
    input(byId('density'), 'compact');
    const compact = position.getBoundingClientRect().height;
    input(byId('density'), 'spacious');
    check(position.getBoundingClientRect().height > compact, 'row height changes');
    const standard = parseFloat(style(byId('detail-body')).fontSize);
    input(byId('type-size'), 'large');
    check(parseFloat(style(byId('detail-body')).fontSize) > standard, 'body font size');
    input(byId('accent-color'), '#ffffff');
    check(byId('ratio-action').dataset.low === 'true', 'low contrast reported');
    input(byId('theme'), 'dark');
    check(byId('accent-color').value !== '#ffffff', 'separate theme drafts');
    input(byId('theme'), 'light');
    check(byId('accent-color').value === '#ffffff', 'edited light color persists');
    input(byId('theme'), 'dark');
    doc.querySelector('button[type="reset"]').click();
    await new Promise(resolve => doc.defaultView.requestAnimationFrame(resolve));
    check(byId('theme').value === 'light' && doc.body.dataset.theme === 'light', 'theme and preview both reset');
    check(byId('specimen').dataset.density === 'comfortable' && byId('specimen').dataset.size === 'standard', 'default typography restored');
    check(byId('ratio-action').textContent === defaultRatio, 'default contrast restored');
    doc.querySelector('[data-task="A-043"]').click();
    byId('evidence-button').click();
    check(!byId('evidence').hidden && byId('evidence').textContent.includes('A-043'), 'selected task evidence');
  }

  async function gallery(doc) {
    const byId = id => doc.getElementById(id);
    const win = doc.defaultView;
    const publish = byId('publish');
    const mobile = win.matchMedia('(max-width: 640px)').matches;
    const main = doc.querySelector('main');
    const jump = async id => {
      doc.querySelector('#directory a[href="#' + id + '"]').click();
      await new Promise(resolve => win.requestAnimationFrame(resolve));
    };
    if (!mobile) {
      byId('openDirectory').click();
      check(!byId('desktopRail').offsetWidth, 'sidebar collapses');
      byId('openDirectory').click();
      check(byId('desktopRail').offsetWidth, 'sidebar expands');
    }
    await jump('fields');
    check(main.scrollTop > 0, 'directory scrolls the workspace');
    await jump('overview');
    check(main.scrollTop === 0, 'overview returns to the top of the workspace');
    byId('preferences').click();
    check(doc.activeElement === byId('autosave'), 'settings opens editable controls');
    byId('find').click();
    check(doc.activeElement === byId('query'), 'component search starts at the input');
    for (const [term, id] of [['Button', '#buttons'], ['Status Badge', '#status'],
      ['StatusBadge', '#status'], ['Form Fields', '#fields'], ['字体', '#type']]) {
      input(byId('query'), term);
      check(byId('choices').firstElementChild?.hash === id, 'search finds ' + term);
    }
    input(byId('query'), '没有这个组件');
    check(!byId('nothing').hidden, 'empty search result');
    byId('menu').close();
    for (const [size, height, font] of [['sm', mobile ? 40 : 28, 13], ['md', mobile ? 40 : 34, 14], ['lg', 42, 14]]) {
      const choice = doc.querySelector('#sizes [data-size="' + size + '"]');
      choice.click();
      const style = win.getComputedStyle(publish);
      check(choice.getAttribute('aria-pressed') === 'true' && publish.offsetHeight === height, size + ' button height');
      check(style.fontSize === font + 'px' && style.fontWeight === '600', size + ' button typography');
    }
    if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      check(win.getComputedStyle(publish).transitionProperty === 'none', 'reduced button motion');
      check(win.getComputedStyle(byId('autosave'), '::before').transitionProperty === 'none', 'reduced switch motion');
    }

    for (const id of ['workspace', 'lookup', 'density', 'endpoint']) {
      const label = byId(id).labels[0];
      check(label && label.textContent.trim() && label.offsetHeight, id + ' has a visible label');
    }
    input(byId('endpoint'), 'https://example.com');
    check(byId('endpoint').getAttribute('aria-invalid') === 'false' && byId('addressHint').hidden, 'URL validation clears');
    const density = byId('density');
    check(density.offsetHeight >= (mobile ? 40 : 34), 'native select keeps its target height');
    const row = byId('taskQueue').tBodies[0].rows[0];
    density.value = 'compact';
    density.dispatchEvent(new Event('change', { bubbles: true }));
    const compact = row.offsetHeight;
    check(doc.querySelector('#densityTabs [data-value="compact"]').getAttribute('aria-pressed') === 'true', 'density select updates tabs');
    doc.querySelector('#densityTabs [data-value="spacious"]').click();
    check(density.value === 'spacious' && row.offsetHeight > compact, 'tabs update density select and table layout');

    // Isolate the copy target in this disposable iframe. Never overwrite a reader's clipboard.
    let copied;
    Object.defineProperty(win.navigator, 'clipboard', { value: { writeText: async text => { copied = text; } } });
    doc.querySelector('#fields .source').click();
    const name = '研发 & "Design"';
    input(byId('workspace'), name);
    doc.querySelector('#fields-code button').click();
    await Promise.resolve();
    check(copied && copied === doc.querySelector('#fields-code pre').textContent, 'copy matches visible example');
    const sample = new DOMParser().parseFromString(copied, 'text/html');
    check(sample.querySelector('.mf3-form-grid'), 'field layout is part of the exported example');
    check(sample.querySelector('.mf3 #workspace').value === name, 'copied field preserves edits and escaping');
    check(sample.querySelector('#density').value === 'spacious' && !sample.querySelector('[aria-controls]'), 'copied selection is standalone');

    const modal = byId('modal');
    publish.focus();
    publish.click();
    check(modal.open && doc.activeElement === byId('cancel'), 'modal opens on safe action');
    byId('cancel').click();
    check(!modal.open && doc.activeElement === publish, 'modal restores focus');
  }

  function trace(doc) {
    const root = doc.querySelector('mf3-trace-inspector');
    const button = (role, key) => root.querySelector('[data-focus-role="' + role + '"]' + (key ? '[data-key="' + key + '"]' : ''));
    button('record', 'RUN-1042').click();
    check(root.querySelector('.trace-evidence').textContent.includes('ACK-1042-02'), 'failed step located');
    button('back').click();
    check(doc.activeElement.dataset.key === 'RUN-1042', 'focus restored to source row');
    button('record', 'RUN-1041').click();
    button('step', 'verify').click();
    const evidence = root.querySelector('.trace-evidence').textContent;
    check(evidence.includes('ACK-1041-02') && !evidence.includes('ACK-1042-02'), 'record-scoped evidence');
    button('back').click();
    button('record', 'RUN-1040').click();
    check(root.querySelector('.trace-empty') && !root.querySelector('.trace-evidence'), 'unknown record has no stale evidence');
  }

  function assets(doc) {
    const list = doc.querySelector('mf3-asset-selection');
    const part = name => list.querySelector('[data-part="' + name + '"]');
    const meter = doc.querySelector('mf3-capacity-meter');
    const before = meter.querySelector('.mf3-capacity-summary').textContent;
    const events = [];
    list.addEventListener('mf-assets-change', event => events.push(event.detail));
    part('filter').value = '代理文件';
    part('filter').dispatchEvent(new Event('change'));
    part('all').click();
    check(part('summary').textContent.includes('1,152'), 'filtered sizes add up');
    part('remove').click();
    check(events[0].affectedIds.length === 2 && events[0].items.length === 3, 'only selected rows removed');
    check(meter.querySelector('.mf3-capacity-summary').textContent !== before, 'capacity follows the change');
    part('undo').click();
    check(events[1].items.length === 5 && meter.querySelector('.mf3-capacity-summary').textContent === before, 'undo restores capacity');
    meter.data = { capacity: 0, unit: 'MiB', segments: [] };
    check(!meter.textContent.includes('NaN') && meter.textContent.includes('0 MiB'), 'zero capacity');
  }

  let failures = 0;
  for (const width of [390, 1440]) {
    for (const [file, run] of [['ui-elements-showcase', gallery], ['studio', studio], ['trace-inspector', trace], ['asset-selection', assets]]) {
      const frame = document.createElement('iframe');
      frame.width = String(width);
      frame.height = '844';
      frame.title = file;
      frame.src = '../docs/' + file + '.html';
      const loaded = new Promise(resolve => { frame.onload = resolve; });
      document.body.append(frame);
      try {
        await loaded;
        const doc = frame.contentDocument;
        check(doc.documentElement.scrollWidth <= doc.documentElement.clientWidth, 'initial horizontal overflow');
        await run(doc);
        check(doc.documentElement.scrollWidth <= doc.documentElement.clientWidth, 'horizontal overflow after input');
        lines.push('PASS ' + file + ' @ ' + width);
      } catch (error) {
        failures++;
        lines.push('FAIL ' + file + ' @ ' + width + ' — ' + error.message);
      } finally {
        frame.remove();
        report.textContent = lines.join('\n');
      }
    }
  }
  report.dataset.result = failures ? 'failed' : 'passed';
})();
