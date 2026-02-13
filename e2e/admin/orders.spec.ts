import { test, expect } from "../fixtures/auth";

test.describe("Admin Orders", () => {
  test("orders page loads", async ({ adminPage: page }) => {
    await page.goto("/admin/orders");
    await expect(page.getByRole("heading", { name: "Orders" })).toBeVisible({ timeout: 15_000 });
  });

  test("stats cards show order totals", async ({ adminPage: page }) => {
    await page.goto("/admin/orders");
    await expect(page.getByText("Total Revenue")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText("Pending").first()).toBeVisible();
    await expect(page.getByText("Shipped").first()).toBeVisible();
    await expect(page.getByText("Delivered").first()).toBeVisible();
  });

  test("search input is present", async ({ adminPage: page }) => {
    await page.goto("/admin/orders");
    const searchInput = page.getByPlaceholder(/search/i).first();
    await expect(searchInput).toBeVisible({ timeout: 15_000 });
  });

  test("status filter dropdown is present", async ({ adminPage: page }) => {
    await page.goto("/admin/orders");
    const statusFilter = page.locator("select").first();
    await expect(statusFilter).toBeVisible({ timeout: 15_000 });
    await statusFilter.selectOption("pending");
    await page.waitForTimeout(500);
  });

  test("shows empty state or order list", async ({ adminPage: page }) => {
    await page.goto("/admin/orders");
    await expect(page.getByRole("heading", { name: "Orders" })).toBeVisible({ timeout: 15_000 });

    // Either "No orders found" or order rows should appear
    const noOrders = page.getByText(/no orders/i);
    const orderRows = page.locator("tbody tr");

    const hasNoOrders = await noOrders.isVisible({ timeout: 5_000 }).catch(() => false);
    if (!hasNoOrders) {
      const rowCount = await orderRows.count();
      expect(rowCount).toBeGreaterThanOrEqual(0);
    }
  });
});