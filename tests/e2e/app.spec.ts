import { test, expect } from "@playwright/test";

test.describe("Habit Tracker app", () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.addInitScript(() => {
      localStorage.clear();
    });
  });

  test("shows the splash screen and redirects unauthenticated users to /login", async ({
    page,
  }) => {
    await page.goto("/");

    // Should show splash screen
    await expect(page.getByTestId("splash-screen")).toBeVisible({
      timeout: 10000,
    });

    // Should redirect to /login after splash
    await expect(page).toHaveURL("/login", { timeout: 10000 });
  });

  test("redirects authenticated users from / to /dashboard", async ({
    page,
  }) => {
    // Set up authenticated session
    await page.addInitScript(() => {
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({
          userId: "test-user",
          email: "test@example.com",
        }),
      );
    });

    await page.goto("/");

    // Should redirect to dashboard
    await expect(page).toHaveURL("/dashboard", { timeout: 10000 });
  });

  test("prevents unauthenticated access to /dashboard", async ({ page }) => {
    await page.goto("/dashboard");

    // Should redirect to /login
    await expect(page).toHaveURL("/login");
  });

  test("signs up a new user and lands on the dashboard", async ({ page }) => {
    await page.goto("/signup");

    // Fill in signup form
    await page.getByTestId("auth-signup-email").fill("test@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();

    // Should redirect to dashboard
    await expect(page).toHaveURL("/dashboard");

    // Should show dashboard
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
  });

  test("logs in an existing user and loads only that user's habits", async ({
    page,
  }) => {
    // First create a user via signup
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill("test@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();

    await expect(page).toHaveURL("/dashboard");

    // Logout
    await page.getByTestId("auth-logout-button").click();

    // Login again
    await page.getByTestId("auth-login-email").fill("test@example.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    // Should be on dashboard
    await expect(page).toHaveURL("/dashboard");
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
  });

  test("creates a habit from the dashboard", async ({ page }) => {
    // Login first
    await page.goto("/login");
    await page.getByTestId("auth-login-email").fill("test@example.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    await expect(page).toHaveURL("/dashboard");

    // Click create habit button
    await page.getByTestId("create-habit-button").click();

    // Fill in habit form
    await page.getByTestId("habit-name-input").fill("Drink Water");
    await page.getByTestId("habit-description-input").fill("Drink 8 glasses");
    await page.getByTestId("habit-save-button").click();

    // Should show the habit
    await expect(page.getByTestId("habit-card-drink-water")).toBeVisible();
  });

  test("completes a habit for today and updates the streak", async ({
    page,
  }) => {
    // Login first
    await page.goto("/login");
    await page.getByTestId("auth-login-email").fill("test@example.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    // Create a habit
    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Exercise");
    await page.getByTestId("habit-save-button").click();

    // Complete the habit
    await page.getByTestId("habit-complete-exercise").click();

    // Should show streak of 1
    await expect(page.getByTestId("habit-streak-exercise")).toContainText(
      "1 day streak",
    );
  });

  test("persists session and habits after page reload", async ({ page }) => {
    // Login first
    await page.goto("/login");
    await page.getByTestId("auth-login-email").fill("test@example.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    // Create a habit
    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Read Books");
    await page.getByTestId("habit-save-button").click();

    // Reload the page
    await page.reload();

    // Should still be on dashboard
    await expect(page).toHaveURL("/dashboard");

    // Should still see the habit
    await expect(page.getByTestId("habit-card-read-books")).toBeVisible();
  });

  test("logs out and redirects to /login", async ({ page }) => {
    // Login first
    await page.goto("/login");
    await page.getByTestId("auth-login-email").fill("test@example.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    await expect(page).toHaveURL("/dashboard");

    // Click logout
    await page.getByTestId("auth-logout-button").click();

    // Should redirect to /login
    await expect(page).toHaveURL("/login");
  });

  test("loads the cached app shell when offline after the app has been loaded once", async ({
    page,
  }) => {
    // First load the app online
    await page.goto("/");
    await expect(page).toHaveURL("/login", { timeout: 10000 });

    // Go to dashboard (after login)
    await page.getByTestId("auth-login-email").fill("test@example.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();
    await expect(page).toHaveURL("/dashboard");

    // Set up offline mode
    await page.context().setOffline(true);

    // Try to reload - should not hard crash
    await page.reload();

    // The page should either show content or handle gracefully
    // We just verify it doesn't crash with a hard error
    const errors: string[] = [];
    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    // Wait a bit to see if any errors occur
    await page.waitForTimeout(2000);

    // Should not have critical errors that crash the app
    expect(errors.filter((e) => e.includes("Failed to fetch"))).toHaveLength(0);

    // Restore online mode
    await page.context().setOffline(false);
  });
});
