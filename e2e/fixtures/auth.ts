import { test as base, type Page, expect } from "@playwright/test";

const ADMIN_EMAIL = process.env.TEST_ADMIN_EMAIL || "admin@oxme.com";
const ADMIN_PASSWORD = process.env.TEST_ADMIN_PASSWORD || "admin123";

async function adminLogin(page: Page) {
  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    await page.goto("/admin/login");
    await page.waitForLoadState("networkidle");

    // Fill credentials
    await page.getByLabel("Email").fill(ADMIN_EMAIL);
    await page.getByLabel("Password").fill(ADMIN_PASSWORD);

    // Wait for Sign In button to be enabled before clicking
    const signInBtn = page.getByRole("button", { name: "Sign In" });
    await expect(signInBtn).toBeEnabled({ timeout: 5_000 });
    await signInBtn.click();

    // Wait for either: successful redirect OR error message
    const result = await Promise.race([
      page.waitForURL("**/admin/dashboard", { timeout: 25_000 }).then(() => "success" as const),
      page.getByText(/invalid|error|failed/i).waitFor({ state: "visible", timeout: 25_000 }).then(() => "error" as const),
    ]).catch(() => "timeout" as const);

    if (result === "success") {
      return; // Login succeeded
    }

    if (attempt < maxRetries) {
      // Wait a bit before retrying (helps with Firebase rate limiting)
      await page.waitForTimeout(2_000);
    }
  }

  // If all retries failed, throw a clear error
  throw new Error(`Admin login failed after ${maxRetries + 1} attempts. Firebase may be rate-limiting.`);
}

export const test = base.extend<{ adminPage: Page }>({
  adminPage: async ({ page }, use) => {
    await adminLogin(page);
    await use(page);
  },
});

export { expect };
