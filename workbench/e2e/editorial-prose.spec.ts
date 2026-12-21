import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const REPO_ROOT = resolve(process.cwd(), "..");
const FOUNDATION_CSS = readFileSync(resolve(REPO_ROOT, "src/v3/foundation.css"), "utf8");
const EDITORIAL_PROSE_CSS = readFileSync(
  resolve(REPO_ROOT, "src/v3/patterns/editorial-prose.css"),
  "utf8",
);
const EDITORIAL_PROSE_JS = readFileSync(
  resolve(REPO_ROOT, "src/v3/patterns/editorial-prose.js"),
  "utf8",
);

function buildFixtureHtml(theme: "light" | "dark"): string {
  const themeAttr = theme === "dark" ? ' data-theme="dark"' : "";
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>EditorialProse regression fixture</title>
  <style>
    ${FOUNDATION_CSS}
    ${EDITORIAL_PROSE_CSS}
    /* Simulate consumer stylesheet writing .mf3 a without :where() */
    .mf3 a { color: var(--mf-accent); }
    body { margin: 0; }
    .fixture-page { max-width: 760px; margin: 0 auto; padding: 24px 16px; }
  </style>
</head>
<body class="mf3"${themeAttr}>
  <main class="fixture-page">
    <article class="mf3-prose">
      <h1>双头玩具剑：零胶水打印与装配指南</h1>
      <p>面向读者的首屏只展示核心体验与关键规格，工程明细折叠在下方。</p>

      <p>
        <a id="primary-cta" class="mf3-btn mf3-btn-primary" href="#steps">开始装配步骤</a>
        <a id="secondary-cta" class="mf3-btn mf3-btn-secondary" href="#specs">查看关键规格</a>
      </p>

      <h2 id="steps">验收清单（混合行内元素防挤压）</h2>
      <ul class="task-list">
        <li id="task-item-1" class="task-list-item">
          <span class="mf3-task-badge">待验</span>
          <strong>第 1 步 · 内芯横放</strong>：使用 <code>0.20mm</code> 层高与 <code>brim</code> 防吹倒，确保卡扣顺滑无毛刺。
        </li>
      </ul>

      <h2 id="specs">5 列工程参数表（390px 下不可撑爆或压扁成单字列）</h2>
      <table id="wide-table">
        <thead>
          <tr>
            <th>零件编号与名称</th>
            <th>推荐摆向</th>
            <th>耗材材质</th>
            <th>支撑策略</th>
            <th>实测装配公差</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Core-01 手柄加固内芯长条</td>
            <td>水平横放 + 5mm Brim</td>
            <td>PLA Matte 浅蓝</td>
            <td>树状自动支撑</td>
            <td>0.18 mm 顺滑卡入</td>
          </tr>
          <tr>
            <td>Guard-02 双侧护手定位环</td>
            <td>平面朝下直打</td>
            <td>PLA Basic 象牙白</td>
            <td>无需支撑</td>
            <td>0.15 mm 紧配零晃动</td>
          </tr>
        </tbody>
      </table>

      <details id="audit-disclosure" class="mf3-disclosure">
        <summary>展开工程切片与完整审计日志</summary>
        <div class="mf3-disclosure-body">
          <p>原始工程记录归档在 <code>source-data/double-headed-toy-sword/workflow.json</code>，默认折叠不干扰首屏阅读。</p>
        </div>
      </details>
    </article>
  </main>
  <script>
    ${EDITORIAL_PROSE_JS}
  </script>
</body>
</html>`;
}

test.describe("EditorialProse pattern guardrails", () => {
  test("editorial-prose.css contains zero raw hex or rgba color literals", () => {
    expect(EDITORIAL_PROSE_CSS).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(EDITORIAL_PROSE_CSS).not.toMatch(/\brgba?\s*\(/i);
  });

  for (const theme of ["light", "dark"] as const) {
    for (const vp of [
      { name: "desktop-1440", width: 1440, height: 900 },
      { name: "mobile-390", width: 390, height: 844 },
    ]) {
      test(`${theme} / ${vp.name}: zero overflow, anti-squish table, anchor CTA contrast, block task item, disclosure & axe`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.setContent(buildFixtureHtml(theme), { waitUntil: "domcontentloaded" });

        // 1. Zero horizontal page overflow
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, "document should not overflow viewport horizontally").toBeLessThanOrEqual(
          0,
        );

        // 2. Task-list item uses block flow (never flex) so inline runs stay together
        const taskDisplay = await page
          .locator("#task-item-1")
          .evaluate((el) => getComputedStyle(el).display);
        expect(taskDisplay).toBe("block");

        // 3. Anchor primary CTA preserves inverse text color (never overridden by .mf3 a)
        const ctaColors = await page.locator("#primary-cta").evaluate((el) => {
          const s = getComputedStyle(el);
          return { color: s.color, bg: s.backgroundColor };
        });
        expect(ctaColors.color).not.toBe(ctaColors.bg);

        // 4. Multi-column table cells stay >= 65px wide (never squished into 1-char columns)
        const minCellWidth = await page.locator("#wide-table th, #wide-table td").evaluateAll(
          (cells) => Math.min(...cells.map((c) => c.getBoundingClientRect().width)),
        );
        expect(minCellWidth, "table cells must not collapse below 65px").toBeGreaterThanOrEqual(65);

        // 4b. Scroll-locked table must stay keyboard reachable (WCAG 2.1.1)
        await expect(page.locator("#wide-table")).toHaveAttribute("tabindex", "0");

        // 5. Progressive disclosure toggles cleanly
        const disclosure = page.locator("#audit-disclosure");
        await expect(disclosure).not.toHaveAttribute("open", "");
        await disclosure.locator("summary").click();
        await expect(disclosure).toHaveAttribute("open", "");

        // 6. Axe accessibility check (WCAG 2.1 AA, zero serious/critical violations)
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        const serious = axe.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
      });
    }
  }
});
