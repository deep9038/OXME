import { test, expect } from "@playwright/test";

test.describe("Admin Login", () => {
  test("login page renders correctly", async ({ page }) => {
    await page.goto("/admin/login");

    // Should show admin portal heading
    await expect(page.getByText("Admin Portal")).toBeVisible();

    // Should have email and password fields
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();

    // Should have sign in button
    await expect(page.getByRole("button", { name: "Sign In" })).toBeVisible();
  });

  test("shows error with wrong credentials", async ({ page }) => {
    await page.goto("/admin/login");

    await page.getByLabel("Email").fill("wrong@email.com");
    await page.getByLabel("Password").fill("wrongpassword");
    await page.getByRole("button", { name: "Sign In" }).click();

    // Should show error message
    await expect(page.getByText(/invalid|error|failed/i)).toBeVisible({ timeout: 10_000 });
  });

  test("successful login redirects to dashboard", async ({ page }) => {
    await page.goto("/admin/login");

    const email = process.env.TEST_ADMIN_EMAIL || "admin@oxme.com";
    const password = process.env.TEST_ADMIN_PASSWORD || "admin123";

    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Sign In" }).click();

    // Should redirect to dashboard
    await expect(page).toHaveURL(/\/admin\/dashboard/, { timeout: 15_000 });
  });

  test("forgot password link toggles form", async ({ page }) => {
    await page.goto("/admin/login");

    // Click forgot password
    await page.getByText("Forgot password?").click();

    // Should show reset form
    await expect(page.getByText("Reset your password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Send Reset Link" })).toBeVisible();

    // Click back to sign in
    await page.getByText("Back to Sign In").click();
    await expect(page.getByRole("button", { name: "Sign In" })).toBeVisible();
  });

  test("unauthenticated access to dashboard redirects to login", async ({ page }) => {
    await page.goto("/admin/dashboard");

    // Should redirect to login page
    await expect(page).toHaveURL(/\/admin\/login/, { timeout: 10_000 });
  });

  test("back to store link works", async ({ page }) => {
    await page.goto("/admin/login");

    const backLink = page.getByText("Back to store");
    await expect(backLink).toBeVisible();
    await backLink.click();
    await expect(page).toHaveURL("/");
  });
});