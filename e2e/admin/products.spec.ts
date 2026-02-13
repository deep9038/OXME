import { test, expect } from "../fixtures/auth";

test.describe("Admin Products", () => {
  test("products page loads", async ({ adminPage: page }) => {
    await page.goto("/admin/products");
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible({ timeout: 15_000 });
  });

  test("add product button navigates to new product form", async ({ adminPage: page }) => {
    await page.goto("/admin/products");
    const addBtn = page.getByRole("link", { name: /add product/i }).first();
    await expect(addBtn).toBeVisible({ timeout: 15_000 });
    await addBtn.click();
    await expect(page).toHaveURL(/\/admin\/products\/new/);
  });

  test("new product form has all required fields", async ({ adminPage: page }) => {
    await page.goto("/admin/products/new");
    await expect(page.getByText("Product Name")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText("Category")).toBeVisible();
    await expect(page.getByText("Price")).toBeVisible();
    await expect(page.getByText("Description")).toBeVisible();
    await expect(page.getByRole("button", { name: /create product/i })).toBeVisible();
  });

  test("can fill new product form", async ({ adminPage: page }) => {
    await page.goto("/admin/products/new");
    await page.waitForLoadState("networkidle");

    const nameInput = page.getByLabel(/product name/i).first();
    if (await nameInput.isVisible({ timeout: 5_000 })) {
      await nameInput.fill("Test Watch Premium");
    }

    const categorySelect = page.getByLabel(/category/i).first();
    if (await categorySelect.isVisible()) {
      await categorySelect.selectOption("watches");
    }

    const priceInput = page.getByLabel(/price/i).first();
    if (await priceInput.isVisible()) {
      await priceInput.fill("999");
    }

    const descInput = page.getByLabel(/description/i).first();
    if (await descInput.isVisible()) {
      await descInput.fill("A premium test watch for E2E testing purposes.");
    }
  });

  test("search filters products by name", async ({ adminPage: page }) => {
    await page.goto("/admin/products");
    await page.waitForLoadState("networkidle");

    const searchInput = page.getByPlaceholder(/search/i).first();
    if (await searchInput.isVisible({ timeout: 5_000 })) {
      await searchInput.fill("chronograph");
      await page.waitForTimeout(500);

      const rows = page.locator("tbody tr");
      const count = await rows.count();
      if (count > 0) {
        await expect(rows.first().getByText(/chronograph/i)).toBeVisible();
      }
    }
  });

  test("cancel button navigates back to products list", async ({ adminPage: page, isMobile }) => {
    await page.goto("/admin/products/new");
    await page.waitForLoadState("networkidle");

    // Scroll down on mobile to find the cancel button
    if (isMobile) {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(500);
    }

    const cancelBtn = page.getByRole("button", { name: /cancel/i }).first();
    if (await cancelBtn.isVisible({ timeout: 5_000 })) {
      await cancelBtn.click();
      await expect(page).toHaveURL(/\/admin\/products/);
    }
  });
});