import { test, expect } from "@playwright/test";

test.describe("Collection Pages", () => {
  const categories = ["watches", "glasses", "belts"];

  for (const category of categories) {
    test(`${category} collection page loads`, async ({ page }) => {
      await page.goto(`/collections/${category}`);

      // Page should have the category name in heading
      const heading = page.getByRole("heading", { level: 1 }).first();
      await expect(heading).toBeVisible();
      await expect(heading).toContainText(new RegExp(category, "i"));
    });
  }

  test("watches collection shows product cards", async ({ page }) => {
    await page.goto("/collections/watches");

    // Wait for content to load
    await page.waitForLoadState("networkidle");

    // Should have at least one product card/link
    const productLinks = page.locator("a[href*='/product/']");
    await expect(productLinks.first()).toBeVisible({ timeout: 10_000 });
  });

  test("clicking product card navigates to product detail", async ({ page }) => {
    await page.goto("/collections/watches");
    await page.waitForLoadState("networkidle");

    const firstProduct = page.locator("a[href*='/product/']").first();
    if (await firstProduct.isVisible({ timeout: 5_000 })) {
      await firstProduct.click();
      await expect(page).toHaveURL(/\/product\//);
    }
  });
});