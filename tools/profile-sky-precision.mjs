/* global window, document, PerformanceObserver, performance, requestAnimationFrame, getComputedStyle */
import { createRequire } from "node:module";

const { chromium } = createRequire(new URL("../workbench/package.json", import.meta.url))("@playwright/test");
const baseUrl = process.env.SKYPRECISION_PROFILE_URL ?? "http://127.0.0.1:4186";

const median = values => {
  const sorted = [...values].sort((a, b) => a - b);
  return Number(sorted[Math.floor(sorted.length / 2)].toFixed(2));
};
const p95 = values => {
  const sorted = [...values].sort((a, b) => a - b);
  return Number(sorted[Math.ceil(sorted.length * 0.95) - 1].toFixed(2));
};
const metrics = async session => Object.fromEntries((await session.send("Performance.getMetrics")).metrics.map(({ name, value }) => [name, value]));

(async () => {
  const browser = await chromium.launch();
  const rows = [];
  for (const [width, height, cpuRate] of [[1440, 900, 1], [768, 900, 1], [390, 844, 4]]) {
    for (const variant of ["before", "after"]) {
      const runs = [];
      for (let iteration = 0; iteration < 3; iteration++) {
        const page = await browser.newPage({ viewport: { width, height } });
        try {
          await page.addInitScript(() => {
            window.precisionInputFrames = [];
            window.precisionLongTasks = [];
            new PerformanceObserver(list => {
              window.precisionLongTasks.push(...list.getEntries().map(entry => entry.duration));
            }).observe({ type: "longtask", buffered: true });
            document.addEventListener("input", event => {
              if (event.target.type !== "search") return;
              const start = performance.now();
              requestAnimationFrame(() => requestAnimationFrame(() => {
                window.precisionInputFrames.push(performance.now() - start);
              }));
            }, true);
          });
          const cdp = await page.context().newCDPSession(page);
          await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpuRate });
          await cdp.send("Performance.enable");
          const url = new URL(`/iframe.html?id=visual-directions-sky-precision--workspace&viewMode=story&args=variant:${variant}`, baseUrl);
          await page.goto(url.href);
          await page.getByTestId("precision-hero").waitFor();
          await page.waitForTimeout(850);
          const start = await metrics(cdp);
          await page.evaluate(() => { window.precisionLongTasks.length = 0; });
          const search = page.getByRole("searchbox", { name: "搜索任务" });
          const table = page.getByRole("table", { name: "工作区任务" });
          for (const [index, query] of ["Agent B", "", "Agent C", "", "Agent A", ""].entries()) {
            await search.fill(query);
            await table.getByRole("row").last().waitFor();
            await page.waitForFunction(count => window.precisionInputFrames.length === count, index + 1);
          }
          const scrollStart = await page.evaluate(() => window.scrollY);
          await page.mouse.move(width / 2, height / 2);
          await page.mouse.wheel(0, 620);
          await page.waitForFunction(y => window.scrollY > y + 100, scrollStart);
          await page.evaluate(() => new Promise(resolve => {
            requestAnimationFrame(() => requestAnimationFrame(resolve));
          }));
          const end = await metrics(cdp);
          const observed = await page.evaluate(() => ({
            latencies: window.precisionInputFrames,
            longTasks: window.precisionLongTasks.length,
            activeInfiniteAnimations: document.getAnimations().filter(animation =>
              animation.playState === "running" && !Number.isFinite(animation.effect.getComputedTiming().endTime),
            ).length,
            effects: document.querySelectorAll("canvas, video").length,
            focalBackground: getComputedStyle(document.querySelector("[data-testid='precision-hero']")).backgroundImage,
          }));
          runs.push({
            ...observed,
            interactionTaskMs: (end.TaskDuration - start.TaskDuration) * 1000,
            layoutMs: (end.LayoutDuration - start.LayoutDuration) * 1000,
            scriptMs: (end.ScriptDuration - start.ScriptDuration) * 1000,
          });
        } finally {
          await page.close();
        }
      }
      rows.push({
        viewport: { width, height },
        variant,
        cpuRate,
        samples: runs.length,
        inputToFollowingFrameP95Ms: p95(runs.flatMap(run => run.latencies)),
        interactionTaskMedianMs: median(runs.map(run => run.interactionTaskMs)),
        layoutMedianMs: median(runs.map(run => run.layoutMs)),
        scriptMedianMs: median(runs.map(run => run.scriptMs)),
        interactionLongTasks: runs.reduce((sum, run) => sum + run.longTasks, 0),
        activeInfiniteAnimations: Math.max(...runs.map(run => run.activeInfiniteAnimations)),
        canvasOrVideoElements: Math.max(...runs.map(run => run.effects)),
        focalBackground: runs[0].focalBackground === "none" ? "solid" : "gradient",
      });
    }
  }
  console.log(JSON.stringify({ browser: browser.version(), rows }, null, 2));
  await browser.close();
})().catch(error => {
  console.error(error);
  process.exit(1);
});
