import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { openStory } from "./helpers";

const story = "foundation-sky-air--workspace";

test("React Sky Air uses only the V3 foundation and package styles", () => {
  // Storybook also loads the old :root variables for older stories. Verify
  // the CSS entry independently so legacy tokens cannot hide drift.
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
  const theme = read("../../src/v3/foundation.css");
  const alias = read("../../packages/react/src/sky-air.css");
  const controls = read("../../packages/react/src/styles.css");
  const declared = new Set(Array.from((theme + alias).matchAll(/(--mf-[\w-]+)\s*:/g), m => m[1]));
  const referenced = Array.from((controls + alias).matchAll(/var\((--mf-[\w-]+)/g), m => m[1]);
  expect([...new Set(referenced.filter(role => !declared.has(role)))]).toEqual([]);
  expect(alias).not.toMatch(/#[\da-f]{3,8}\b|\brgba?\(/i);
});

for (const { theme, width, height } of [
  { theme: "light", width: 1440, height: "34px" },
  { theme: "dark", width: 390, height: "40px" },
] as const) {
  test(`Sky Air: themed controls and portals, ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openStory(page, story, { theme });
    const primary = page.getByRole("button", { name: "导出邀请文字" });
    const body = page.locator("body");
    await expect(body).toHaveClass(/\bmf3\b/);
    await expect(body).not.toHaveClass(/mf-theme-seaside/);
    const surface = await body.evaluate(el => getComputedStyle(el).getPropertyValue("--mf-surface-raised").trim());
    await expect(primary).toHaveCSS("font-size", "14px");
    await expect(primary).toHaveCSS("font-weight", "600");
    await expect(primary).toHaveCSS("border-radius", "999px");
    await expect(primary).toHaveCSS("height", height);
    await expect(primary).toHaveCSS("padding-inline-start", "16px");
    const [actual, native] = await primary.evaluate(el => {
      const sample = document.createElement("button");
      sample.className = "mf3-btn mf3-btn-primary";
      document.body.append(sample);
      const styles = [el, sample].map(button => {
        const { backgroundColor, backgroundImage, boxShadow, height, borderRadius } = getComputedStyle(button);
        return { backgroundColor, backgroundImage, boxShadow, height, borderRadius };
      });
      sample.remove();
      return styles;
    });
    expect(actual).toEqual(native);
    const scan = async () => {
      const audit = await new AxeBuilder({ page }).analyze();
      expect(audit.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
    };
    await scan();

    const title = page.getByRole("textbox", { name: /课程标题/ });
    await title.fill("  ");
    await expect(primary).toBeDisabled();
    await expect(title).toHaveAttribute("aria-invalid", "true");
    const longTitle = "课程标题" + "X".repeat(100);
    await title.fill(longTitle);
    await expect(page.getByRole("article")).toContainText(longTitle);
    expect(await body.evaluate(el => el.scrollWidth <= innerWidth)).toBeTruthy();
    await page.getByRole("tab", { name: "接入说明" }).click();
    await page.keyboard.press("Home");
    await expect(title).toHaveValue(longTitle);
    await title.fill("阅读的方法");

    const select = page.getByRole("button", { name: /所属系列/ });
    await select.press("Enter");
    const popover = page.locator(".mf-select__popover");
    await expect(popover).toBeVisible();
    await scan();
    expect(await popover.evaluate(el => getComputedStyle(el).getPropertyValue("--mf-color-surface-raised").trim())).toBe(surface);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("article")).toContainText("学术写作");
    await expect(select).toBeFocused();
    await page.keyboard.press("Tab");
    const toggle = page.getByRole("switch", { name: "附上课前提示" });
    await expect(toggle).toBeFocused();
    await expect(page.locator(".mf-switch__track")).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Space");
    await expect(toggle).not.toBeChecked();
    await primary.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText("阅读的方法");
    await expect(dialog).not.toContainText("带上一个");
    expect(await dialog.evaluate(el => getComputedStyle(el).getPropertyValue("--mf-color-surface-raised").trim())).toBe(surface);
    await scan();
    await page.keyboard.press("Escape");
    await expect(primary).toBeFocused();
    await primary.press("Enter");
    const downloaded = page.waitForEvent("download");
    await page.getByRole("button", { name: "下载文本" }).click();
    const file = await downloaded;
    expect(file.suggestedFilename()).toBe("课程邀请函.txt");
    expect(readFileSync(await file.path(), "utf8")).toBe("阅读的方法\n\nLearn · 学术写作");
    await expect(dialog).toBeHidden();
    await page.getByRole("button", { name: "重置" }).click();
    await expect(toggle).toBeChecked();
    await expect(title).toHaveValue("从一个好问题开始");
  });
}

test("Sky Air: control states, dialog actions and mirrored switch", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openStory(page, "foundation-sky-air--controls", { dir: "rtl", theme: "dark" });
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  const dialog = page.getByRole("dialog");
  const title = page.getByRole("textbox", { name: /课程标题/ });
  const toggle = page.getByRole("switch", { name: "附上课前提示" });
  await expect(button("已禁用")).toBeDisabled();
  await expect(button("载入中")).toHaveAttribute("aria-busy", "true");
  await expect(page.getByRole("switch", { name: "同步到云端" })).toBeDisabled();
  await expect(page.locator(".mf-status-badge")).toHaveCount(5);
  const thumb = page.locator(".mf-switch__thumb").first();
  const selected = await thumb.boundingBox();
  await toggle.press("Space");
  await expect(toggle).not.toBeChecked();
  expect((await thumb.boundingBox())!.x).toBeGreaterThan(selected!.x);

  await title.fill("海岸与潮汐");
  await page.getByRole("tab", { name: "对话框" }).click();
  await button("打开对话框").press("Enter");
  await expect(dialog).toContainText("海岸与潮汐");
  await expect(dialog).not.toContainText("带上一个");
  await page.keyboard.press("Escape");
  await expect(button("打开对话框")).toBeFocused();

  await button("清空标题").press("Enter");
  await expect(dialog.locator("footer").getByRole("button", { name: "取消" })).toBeFocused();
  await button("清空").click();
  await expect(title).toBeFocused();
  await expect(title).toHaveAttribute("aria-invalid", "true");
  await expect(button("预览邀请函")).toBeDisabled();
  await button("重置").click();
  await expect(title).toHaveValue("从一个好问题开始");
  await expect(toggle).toBeChecked();
  await expect(button("预览邀请函")).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  const audit = await new AxeBuilder({ page }).analyze();
  expect(audit.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
});
