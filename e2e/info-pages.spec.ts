import { test, expect } from "@playwright/test";

test.describe("Info Pages", () => {
  test("about page loads", async ({ page }) => {
    await page.goto("/about");
    const heading = page.getByRole("heading").first();
    await expect(heading).toBeVisible();
  });

  test("brand story page loads", async ({ page }) => {
    await page.goto("/brand-story");
    const heading = page.getByRole("heading").first();
    await expect(heading).toBeVisible();
  });

  test("support page loads with FAQ", async ({ page }) => {
    await page.goto("/support");
    const heading = page.getByRole("heading").first();
    await expect(heading).toBeVisible();
    // Match the actual heading on support page
    await expect(page.getByRole("heading", { name: /frequently asked questions/i })).toBeVisible();
  });

  test("policies page loads", async ({ page }) => {
    await page.goto("/policies");
    const heading = page.getByRole("heading").first();
    await expect(heading).toBeVisible();
    await expect(page.getByText(/shipping|returns|policy/i).first()).toBeVisible();
  });

  test("AR try-on page shows coming soon", async ({ page }) => {
    await page.goto("/ar-try-on");
    await expect(page.getByText(/coming soon|ar|try.on/i).first()).toBeVisible();
  });
});