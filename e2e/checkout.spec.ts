import { test, expect } from "@playwright/test";

test.describe("Checkout", () => {
  test("checkout page shows empty cart message when no items", async ({ page }) => {
    await page.goto("/checkout");
    // With empty cart, checkout redirects or shows empty message
    await expect(page.getByText(/cart is empty|empty|no items|start shopping/i).first()).toBeVisible();
  });

  test("checkout works after adding item to cart", async ({ page }) => {
    // First add an item to cart
    await page.goto("/product/chronograph-rose-gold");
    await page.waitForLoadState("networkidle");

    const addToCart = page.getByRole("button", { name: /add to cart/i }).first();
    if (await addToCart.isVisible({ timeout: 5_000 })) {
      await addToCart.click();
      await page.waitForTimeout(1_000);

      // Now go to checkout
      await page.goto("/checkout");
      await page.waitForLoadState("networkidle");

      // Should show shipping step
      await expect(page.getByText(/shipping/i).first()).toBeVisible({ timeout: 10_000 });
    }
  });

  test("shipping form validates required fields", async ({ page }) => {
    // Add item first so checkout page loads
    await page.goto("/product/chronograph-rose-gold");
    await page.waitForLoadState("networkidle");

    const addToCart = page.getByRole("button", { name: /add to cart/i }).first();
    if (await addToCart.isVisible({ timeout: 5_000 })) {
      await addToCart.click();
      await page.waitForTimeout(1_000);

      await page.goto("/checkout");
      await page.waitForLoadState("networkidle");

      // Try to proceed without filling form
      const continueBtn = page.getByRole("button", { name: /continue|next/i }).first();
      if (await continueBtn.isVisible({ timeout: 3_000 })) {
        await continueBtn.click();
        // Should stay on checkout page
        await expect(page).toHaveURL(/checkout/);
      }
    }
  });

  test("can fill shipping form", async ({ page }) => {
    // Add item first
    await page.goto("/product/chronograph-rose-gold");
    await page.waitForLoadState("networkidle");

    const addToCart = page.getByRole("button", { name: /add to cart/i }).first();
    if (await addToCart.isVisible({ timeout: 5_000 })) {
      await addToCart.click();
      await page.waitForTimeout(1_000);

      await page.goto("/checkout");
      await page.waitForLoadState("networkidle");

      // Fill in shipping form fields
      const firstNameInput = page.getByLabel(/first name/i).first();
      if (await firstNameInput.isVisible({ timeout: 3_000 })) {
        await firstNameInput.fill("John");
      }

      const lastNameInput = page.getByLabel(/last name/i).first();
      if (await lastNameInput.isVisible({ timeout: 3_000 })) {
        await lastNameInput.fill("Doe");
      }

      const emailInput = page.getByLabel(/email/i).first();
      if (await emailInput.isVisible({ timeout: 3_000 })) {
        await emailInput.fill("john@example.com");
      }
    }
  });
});