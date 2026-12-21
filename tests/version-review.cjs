// Run with node tests/version-review.cjs [evidence-directory]. Uses the workbench's
// installed dependencies and local Chrome. No server, network or source rewriting.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const { createRequire } = require('node:module');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const local = createRequire(path.join(root, 'workbench/package.json'));
const { chromium } = local('@playwright/test');
const axePath = createRequire(local.resolve('@axe-core/playwright')).resolve('axe-core/axe.min.js');
const output = process.argv[2] && path.resolve(process.argv[2]);
const sources = ['docs/version-review.html', 'docs/preview.js', 'docs/preview.css',
  'src/v3/foundation.css', 'src/v3/patterns/version-review.js',
  'src/v3/patterns/version-review.css', 'tests/version-review.cjs'];
const hashes = () => Object.fromEntries(sources.map(file => [file,
  createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex')]));
const report = {
  status: 'FAIL', command: 'node tests/version-review.cjs [evidence-directory]',
  axeOptions: { preload: false },
  baseCommit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  workingTreeSha256: hashes(), errors: [], cases: [], screenshots: []
};
const messages = [
  ['暂无记录', /暂无可核对/], ['读取中', /正在读取/], ['未授权', /暂无查看权限/],
  ['读取失败', /暂时无法核对/], ['未配置', /尚未配置/]
];

async function exercise(page, width, height, theme) {
  const review = page.locator('mf3-version-review');
  const action = review.locator('.vr-band button');
  const select = review.locator('select');
  const demo = name => page.getByRole('button', { name, exact: true });
  const result = { width, height, theme, states: [] };
  report.cases.push(result);
  async function capture(name, fullPage = false) {
    if (!output) return;
    const file = `version-review-${name}-${width}-${theme}.png`;
    await page.screenshot({ path: path.join(output, file), fullPage, animations: 'disabled' });
    report.screenshots.push(file);
  }
  async function inspect(state) {
    const check = await page.evaluate(async options => {
      const container = document.querySelector('mf3-version-review');
      // Chrome renders linked file: CSS, but refuses secondary XHRs for the same files.
      // Test the rendered document without trying to preload those assets over XHR.
      const scan = await window.axe.run(options);
      return {
        contrastPassed: scan.passes.some(rule => rule.id === 'color-contrast'),
        overflow: Math.max(document.documentElement.scrollWidth - innerWidth,
          container.scrollWidth - container.clientWidth),
        violations: scan.violations.map(v => ({ rule: v.id, nodes: v.nodes.map(n => n.target) })),
        incomplete: scan.incomplete.map(v => v.id)
      };
    }, report.axeOptions);
    result.states.push({ state, ...check });
    assert.ok(check.contrastPassed, `${width} ${theme} ${state}: contrast not verified`);
    assert.ok(check.overflow <= 1, `${width} ${theme} ${state}: horizontal overflow`);
    assert.deepEqual(check.violations, [], `${width} ${theme} ${state}: axe violations`);
  }

  page.setDefaultTimeout(4000);
  page.on('pageerror', error => report.errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') report.errors.push(msg.text()); });
  page.on('requestfailed', req => report.errors.push(req.url()));
  await page.goto(pathToFileURL(path.join(root, sources[0])).href);
  await page.addScriptTag({ path: axePath });
  report.axe = await page.evaluate(() => window.axe.version);
  if (theme === 'dark') await page.locator('#appearance').click();
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => document.body.dataset.theme || 'light'), theme);
  const status = await review.locator('.vr-band').innerText();
  assert.match(status, /1 项未通过/);
  assert.match(status, /2 项待核实/);
  assert.match(status, /内容审核/);
  assert.equal(await review.locator('summary').count(), 4);
  const metrics = await review.evaluate(el => {
    const btn = el.querySelector('.vr-band button');
    const { bottom, height } = btn.getBoundingClientRect();
    const size = s => parseFloat(getComputedStyle(el.querySelector(s)).fontSize);
    return { bottom, height, select: size('select'), status: size('.vr-band p'),
      badge: size('.mf3-tag'), transition: getComputedStyle(btn).transitionProperty,
      background: getComputedStyle(el).backgroundColor };
  });
  result.metrics = metrics;
  assert.ok(metrics.height >= 40 && metrics.bottom <= height && metrics.status >= 14);
  assert.ok(metrics.badge >= 11 && (width > 390 || metrics.select >= 16));
  assert.equal(metrics.transition, 'none');
  await capture('blocked');
  await inspect('blocked');

  await select.focus();
  await page.keyboard.press('Tab');
  assert.ok(await action.evaluate(b => b.matches(':focus-visible')));
  await page.keyboard.press('Enter');
  const open = review.locator('details[open]');
  assert.match(await open.innerText(), /内容审核[\s\S]*潮汐带/);
  const focused = await open.locator('summary').evaluate(e => ({
    focused: e.matches(':focus-visible'), ring: parseFloat(getComputedStyle(e).outlineWidth),
    top: e.getBoundingClientRect().top, bottom: e.getBoundingClientRect().bottom
  }));
  assert.ok(focused.focused && focused.ring >= 2 && focused.top >= 0 && focused.bottom <= height);
  result.keyboardFocus = focused;
  await inspect('expanded');
  if (width === 1440 || width === 390) await capture('evidence', true);
  await page.keyboard.press('Space');
  assert.equal(await open.count(), 0);
  await action.click();
  await select.selectOption('v2');
  assert.equal(await open.count(), 0);
  assert.equal(await review.locator('.vr-previous').count(), 0);
  assert.doesNotMatch(await review.textContent(), /潮汐带/);
  assert.match(await review.innerText(), /本版检查全部通过/);
  assert.ok(await select.evaluate(s => document.activeElement === s));
  await action.click();
  assert.equal(await open.count(), 4);
  await demo('版本对照').click();
  assert.equal(await select.inputValue(), 'v2');
  await inspect('confirmed');
  if (width === 390 && theme === 'dark') await capture('confirmed', true);

  for (const [name, expected] of messages) {
    await demo(name).click();
    assert.match(await review.innerText(), expected);
    assert.equal(await review.locator('button, select, details').count(), 0);
    assert.doesNotMatch(await review.textContent(), /全部通过|第二版/);
    await inspect(name);
    if (width === 390 && theme === 'light') await capture('state-' + messages.findIndex(m => m[0] === name));
  }
  await demo('版本对照').click();
  assert.equal(await select.inputValue(), 'v2');

  // Adversarial snapshots exercise the public property without changing the fixtures.
  const required = [{ id: 'A', title: '文件' }, { id: 'B', title: '审核' }];
  const a = { id: 'A', status: 'pass' }, b = { id: 'B', status: 'pass' };
  const set = (checks, overrides = {}) => review.evaluate((el, data) => { el.data = data; },
    { required, versions: [{ id: 'v', title: '校样', confirmed: true, checks }], ...overrides });
  await set([a]);
  assert.match(await review.locator('summary').last().innerText(), /待核实/);
  assert.doesNotMatch(await review.innerText(), /全部通过/);
  await inspect('missing-check');
  await set([a, { id: 'B', status: 'incomplete', previous: 'fail' }]);
  assert.equal(await review.locator('summary').last().locator('.vr-previous').innerText(), '未通过');
  assert.equal(await review.locator('summary').last().locator('.mf3-tag').innerText(), '待核实');
  await inspect('invalid-current');
  for (const checks of [[a, b, b], [a, b, { id: 'extra', status: 'pass' }]]) {
    await set(checks);
    assert.match(await review.innerText(), /无法确认/);
    assert.equal(await action.count(), 0);
  }
  await inspect('unexpected-check');

  const pair = [{ id: 'one', title: '同名样本', checks: [a, b] },
    { id: 'two', title: '同名样本', checks: [a, { ...b, status: 'fail' }] }];
  await set([], { versions: pair });
  const options = await select.locator('option').allTextContents();
  assert.notEqual(options[0], options[1]);
  assert.match(await review.innerText(), /仍需核实总体结论/);
  await action.click();
  assert.equal(await open.count(), 2);
  await select.selectOption('two');
  assert.equal(await review.locator('h2').innerText(), options[1]);
  assert.match(await review.innerText(), /1 项未通过/);
  await inspect('same-title');
  await set([], { versions: [pair[0], pair[0]] });
  assert.match(await review.innerText(), /版本标识缺失或重复/);
  await set([a, b], { selectedId: 'unknown' });
  assert.match(await review.innerText(), /没有找到所选版本/);

  const label = 'attachment_'.repeat(14);
  const value = 'abcdef0123456789'.repeat(20);
  await set([], { versions: [{ id: 'long', title: '第三版 · 海岸观察手册与附录'.repeat(4),
    checks: [a, { ...b, status: 'unknown', evidence: [{ label, value }] }] }] });
  await action.click();
  assert.equal(await open.locator('dt').innerText(), label);
  assert.equal(await open.locator('dd').innerText(), value);
  await inspect('long-evidence');
  if (width === 390 && theme === 'light') await capture('long', true);
}

async function main() {
  if (output) fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    report.chrome = browser.version();
    for (const [width, height] of [[1440, 900], [1920, 1080], [768, 1024], [390, 844]]) {
      for (const theme of ['light', 'dark']) {
        const page = await browser.newPage({ viewport: { width, height }, offline: true,
          isMobile: width === 390, hasTouch: width <= 768, reducedMotion: 'reduce' });
        await exercise(page, width, height, theme);
        await page.close();
      }
      assert.notEqual(report.cases.at(-1).metrics.background, report.cases.at(-2).metrics.background);
    }
    assert.equal(report.errors.length, 0, report.errors[0]);
    assert.deepEqual(hashes(), report.workingTreeSha256, 'Sources changed during verification');
    report.status = 'PASS';
    console.log('PASS', report.cases.length, 'viewport/theme pairs,',
      report.cases.flatMap(c => c.states).length, 'axe scans,', report.screenshots.length, 'screenshots');
  } finally {
    await browser.close();
  }
}
main().catch(error => {
  report.errors.push(error.stack);
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  if (output) fs.writeFileSync(path.join(output, 'version-review.json'), JSON.stringify(report, null, 2) + '\n');
});
