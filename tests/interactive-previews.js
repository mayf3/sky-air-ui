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
    check(defaultColor === '#eef7ff', 'Sky Air canvas');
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
    byId('settings').reset();
    await Promise.resolve();
    check(byId('ratio-action').textContent === defaultRatio, 'default contrast restored');
    doc.querySelector('[data-task="A-043"]').click();
    byId('evidence-button').click();
    check(!byId('evidence').hidden && byId('evidence').textContent.includes('A-043'), 'selected task evidence');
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
    for (const [file, run] of [['studio', studio], ['trace-inspector', trace], ['asset-selection', assets]]) {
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
