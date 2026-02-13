import { test, expect } from "@playwright/test";

test.describe("Product Detail Page", () => {
  const testSlug = "chronograph-rose-gold";

  test.beforeEach(async ({ page }) => {
    await page.goto(`/product/${testSlug}`);
    await page.waitForLoadState("networkidle");
  });

  test("product page loads with name and price", async ({ page }) => {
    const heading = page.getByRole("heading").first();
    await expect(heading).toBeVisible();

    const price = page.getByText(/\$[\d,]+/).first();
    await expect(price).toBeVisible();
  });

  test("product images display", async ({ page }) => {
    const images = page.locator("img");
    await expect(images.first()).toBeVisible();
  });

  test("add to cart button is visible", async ({ page }) => {
    const addToCart = page.getByRole("button", { name: /add to cart/i }).first();
    await expect(addToCart).toBeVisible();
  });

  test("quantity picker works", async ({ page }) => {
    const incrementButton = page.getByRole("button", { name: /\+|increment/i }).first();
    if (await incrementButton.isVisible({ timeout: 3_000 })) {
      await incrementButton.click();
      const quantityDisplay = page.getByText("2").first();
      await expect(quantityDisplay).toBeVisible();
    }
  });

  test("description section exists", async ({ page }) => {
    // Scope to main content to avoid matching nav links like "About"
    const mainContent = page.locator("main");
    const description = mainContent.getByText(/description|details|specifications|materials/i).first();
    await expect(description).toBeVisible();
  });
});