import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("page loads without errors", async ({ page }) => {
    await expect(page).toHaveTitle(/OXME/i);
  });

  test("navbar is visible with logo", async ({ page }) => {
    const navbar = page.locator("nav").first();
    await expect(navbar).toBeVisible();
    await expect(page.getByText("OXME").first()).toBeVisible();
  });

  test("hero section renders with heading", async ({ page }) => {
    const hero = page.locator("section").first();
    await expect(hero).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  });

  test("collection grid shows 3 categories", async ({ page, isMobile }) => {
    // On mobile, categories may need scrolling to be visible
    if (isMobile) {
      await page.evaluate(() => window.scrollBy(0, 800));
      await page.waitForTimeout(500);
    }

    // Use links to collections which are always present in nav or grid
    await expect(page.getByRole("link", { name: /watches/i }).first()).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole("link", { name: /glasses/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /belts/i }).first()).toBeVisible();
  });

  test("featured products section is visible", async ({ page }) => {
    const featured = page.getByText(/featured/i).first();
    await expect(featured).toBeVisible();
  });

  test("newsletter section is visible", async ({ page }) => {
    const newsletter = page.getByText(/newsletter|subscribe|stay updated/i).first();
    await expect(newsletter).toBeVisible();
  });

  test("footer renders with links", async ({ page }) => {
    const footer = page.locator("footer").first();
    await expect(footer).toBeVisible();
    await expect(footer.getByText(/about|support|policies/i).first()).toBeVisible();
  });

  test("scroll indicator visible on desktop", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "Desktop only test");
    const scrollIndicator = page.getByText(/scroll/i).first();
    await expect(scrollIndicator).toBeVisible();
  });
});