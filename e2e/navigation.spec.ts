import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("navbar links navigate to correct pages", async ({ page }) => {
    await page.goto("/");

    const collectionsLink = page.locator("nav").getByRole("link", { name: /collections/i }).first();
    if (await collectionsLink.isVisible()) {
      await collectionsLink.click();
      await expect(page).toHaveURL(/collections/);
      await page.goBack();
    }
  });

  test("logo links to homepage", async ({ page }) => {
    await page.goto("/about");
    const logo = page.locator("nav").getByText("OXME").first();
    if (await logo.isVisible()) {
      await logo.click();
      await expect(page).toHaveURL("/");
    }
  });

  test("mobile menu opens and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile only test");
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /menu/i }).first();
    if (await menuButton.isVisible({ timeout: 3_000 })) {
      await menuButton.click();
      await page.waitForTimeout(500);

      // After clicking menu, nav links should become visible
      await expect(page.getByRole("link", { name: /watches/i }).first()).toBeVisible({ timeout: 5_000 });
    }
  });

  test("footer links work", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");

    const aboutLink = footer.getByRole("link", { name: /about/i }).first();
    if (await aboutLink.isVisible()) {
      await aboutLink.click();
      await expect(page).toHaveURL(/about/);
    }
  });

  test("cart icon is visible in navbar", async ({ page }) => {
    await page.goto("/");
    const cartLink = page.locator("nav").getByRole("link", { name: /cart/i }).first();
    await expect(cartLink).toBeVisible();
  });
});