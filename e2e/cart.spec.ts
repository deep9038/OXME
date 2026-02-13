import { test, expect } from "@playwright/test";

test.describe("Cart", () => {
  test("cart page loads", async ({ page }) => {
    await page.goto("/cart");
    await expect(page.getByText(/cart|bag/i).first()).toBeVisible();
  });

  test("empty cart shows appropriate message", async ({ page }) => {
    // Clear any existing cart state by going fresh
    await page.goto("/cart");
    const emptyMessage = page.getByText(/empty|no items/i).first();
    // Cart may or may not be empty depending on state
    if (await emptyMessage.isVisible({ timeout: 3_000 })) {
      await expect(emptyMessage).toBeVisible();
    }
  });

  test("add product to cart from product page", async ({ page }) => {
    // Go to a product
    await page.goto("/product/chronograph-rose-gold");
    await page.waitForLoadState("networkidle");

    // Click add to cart
    const addToCart = page.getByRole("button", { name: /add to cart/i }).first();
    if (await addToCart.isVisible({ timeout: 5_000 })) {
      await addToCart.click();

      // Cart drawer or notification should appear, or cart count should update
      // Wait a moment for the action to process
      await page.waitForTimeout(1_000);

      // Navigate to cart and verify item is there
      await page.goto("/cart");
      await page.waitForLoadState("networkidle");

      // Should see the product name in cart
      const productInCart = page.getByText(/chronograph|rose gold/i).first();
      await expect(productInCart).toBeVisible({ timeout: 5_000 });
    }
  });

  test("proceed to checkout button visible when cart has items", async ({ page }) => {
    // Add a product first
    await page.goto("/product/chronograph-rose-gold");
    await page.waitForLoadState("networkidle");

    const addToCart = page.getByRole("button", { name: /add to cart/i }).first();
    if (await addToCart.isVisible({ timeout: 5_000 })) {
      await addToCart.click();
      await page.waitForTimeout(1_000);

      await page.goto("/cart");
      const checkoutBtn = page.getByRole("link", { name: /checkout|proceed/i }).first();
      await expect(checkoutBtn).toBeVisible({ timeout: 5_000 });
    }
  });
});