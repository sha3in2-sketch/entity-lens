import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({
	channel: process.env.CHANNEL || "chromium",
	reducedMotion: "reduce",
});
const url = process.env.TARGET || "http://localhost:4173/";
test.beforeEach(async ({ page }) => {
	await page.goto(url);
	await expect(page.getByText("600 companies")).toBeVisible();
});
test("filters, keyboard, details, clipboard and recovery", async ({
	page,
	context,
}) => {
	const input = page.getByRole("textbox");
	await page.keyboard.press("Tab");
	await expect(input).toBeFocused();
	await input.fill("Manthan Logistics Private Limited");
	await page.getByLabel("State", { exact: true }).selectOption("Telangana");
	await page.getByLabel("Status", { exact: true }).selectOption("Active");
	await expect(page.getByText("Current name", { exact: true })).toHaveCount(2);
	const row = page.locator(".row").first();
	await row.press("Enter");
	await expect(page.getByRole("dialog")).toBeVisible();
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.getByLabel("Copy company number").click();
	await expect(page.getByText("Copied")).toBeVisible();
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		await row.locator("code").innerText(),
	);
	await page.keyboard.press("Escape");
	await expect(row).toBeFocused();
	await input.fill("U63241UP2023PTC100000");
	await expect(page.getByText("No companies match your filters")).toBeVisible();
	await page.locator(".empty button").click();
	await expect(page.locator(".row")).toHaveCount(1);
	await expect(input).toHaveValue("U63241UP2023PTC100000");
	await input.fill("Indrayani Healthcare Private Limited");
	await expect(page.getByText(/Former name · Indrayani/)).toHaveCount(2);
	await input.fill("Chandkia Textiles");
	await expect(page.locator(".row").first()).toContainText("Approximate name");
	await input.fill("<img src=x onerror=alert(1)>");
	await expect(page.locator("img[src=x]")).toHaveCount(0);
	await expect(page.getByText("No companies found")).toBeVisible();
	await input.fill("x".repeat(5000));
	await expect(page.getByText("Search is too long")).toBeVisible();
	await page.reload();
	await expect(page.getByText("600 companies")).toBeVisible();
});
for (const width of [320, 390, 768, 1024, 1440])
	test(`layout ${width}`, async ({ page }, info) => {
		await page.setViewportSize({ width, height: 850 });
		const input = page.getByRole("textbox");
		for (const query of [
			"",
			"Orchidale Electricals (India) Private Limited",
			"Indrayani Healthcare Private Limited",
			"zxqvbrt",
		]) {
			await input.fill(query);
			await page.evaluate(() => document.fonts.ready);
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth),
			).toBeLessThanOrEqual(width);
			await page.screenshot({
				path: info.outputPath(`${query.slice(0, 4)}screen.png`),
			});
		}
	});
test("axe checks", async ({ page }) => {
	for (const step of ["browse", "detail", "filtered", "empty"]) {
		if (step === "detail") await page.locator(".row").first().click();
		if (step === "filtered") {
			await page.keyboard.press("Escape");
			await page.getByLabel("State", { exact: true }).selectOption("Telangana");
		}
		if (step === "empty") await page.getByRole("textbox").fill("zzz");
		const { violations } = await new AxeBuilder({ page }).analyze();
		expect
			.soft(
				violations.map((v) => [v.id, v.nodes[0].html.slice(0, 120)]),
				step,
			)
			.toEqual([]);
	}
});
test("bottom pagination brings the new results into view", async ({ page }) => {
	await page.getByLabel("Next page").last().click();
	await expect(page.locator(".summary")).toBeInViewport();
	await expect(page.locator(".summary")).toContainText("13–24");
	await page.getByLabel("Previous page").first().click();
	await expect(page.locator(".summary")).toContainText("1–12");
});

test("spacing variants preserve the five distinct Chandika Textiles records", async ({
	page,
}) => {
	const input = page.getByRole("textbox");
	const codes = page.locator(".row code");
	await input.fill("Chandika Textiles");
	await expect(codes).toHaveCount(5);
	const expected = await codes.allTextContents();
	for (const query of ["ChandikaTextiles", "Ch andika Textiles"]) {
		await input.fill(query);
		await expect(codes).toHaveText(expected);
		await expect(input).toHaveValue(query);
	}
	await page.getByLabel("State", { exact: true }).selectOption("Karnataka");
	await expect(codes).toHaveText(["U48131KA2018PTC181652"]);
});
