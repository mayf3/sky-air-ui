import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { openStory } from "./helpers";

test("the controls layer resolves against V3 without legacy tokens", () => {
  const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");
  const css = read("../../packages/react/src/controls-3.4.css");
  const sources = read("../../src/v3/foundation.css") + css;
  const declared = new Set([...sources.matchAll(/(--mf-[\w-]+)\s*:/g)].map(match => match[1]));
  const roles = [...css.matchAll(/var\((--mf-[\w-]+)/g)].map(match => match[1]);
  expect(roles.filter(role => !declared.has(role))).toEqual([]);
  expect(css).not.toMatch(/#[\da-f]{3,8}\b|\brgba?\(/i);
});

for (const [width, theme] of [[390, "light"], [1440, "dark"]] as const) {
  test(`controls preview keeps one draft and independent interaction states at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openStory(page, "foundation-sky-air--controls-preview", { theme });
    const button = page.getByRole("button", { name: "预览邀请函" });
    const value = page.getByRole("textbox", { name: "课程时长" });
    const version = page.getByRole("radiogroup", { name: "控件版本" });
    const next = version.getByRole("radio", { name: "3.4" });
    await expect(next).toBeChecked();
    await expect(value).toHaveAccessibleDescription("分钟");
    await value.fill("60");
    await expect(page.getByRole("tabpanel")).toContainText("60 分钟");
    await expect(button).toHaveCSS("border-radius", "10px");
    await expect(button).toHaveCSS("box-shadow", "none");
    await expect(button).toHaveCSS("transition-property", "none");
    await next.press("ArrowLeft");
    await expect(version.getByRole("radio", { name: "3.3" })).toBeChecked();
    await expect(button).toHaveCSS("border-radius", "999px");
    await expect(value).toHaveValue("60");
    await page.keyboard.press("ArrowRight");
    await expect(next).toBeChecked();
    await expect(next).toBeFocused();
    await expect(button).toHaveCSS("border-radius", "10px");
    const badges = page.locator(".mf-status-badge");
    const marks = await badges.locator(".mf-status-badge__dot")
      .evaluateAll(items => items.map(item => getComputedStyle(item).maskImage));
    expect(new Set(marks).size).toBe(5);
    expect(marks).not.toContain("none");
    const rows = await badges.evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
    expect(new Set(rows).size).toBe(1);
    const audit = await new AxeBuilder({ page }).analyze();
    expect(audit.violations.filter(v => ["critical", "serious"].includes(v.impact ?? ""))).toEqual([]);

    await button.press("Enter");
    await expect(page.getByRole("dialog")).toContainText("60 分钟");
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    const title = page.getByRole("textbox", { name: /课程标题/ });
    await title.fill("");
    await expect(title).toHaveAttribute("aria-invalid", "true");
    await expect(button).toBeDisabled();
    await title.fill("蓝色海岸 Sky Air ".repeat(16));
    await page.getByRole("tab", { name: "邀请内容" }).press("ArrowRight");
    await expect(page.getByRole("tab", { name: "对话框" })).toHaveAttribute("aria-selected", "true");
    await expect(next).toBeChecked();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  });
}
