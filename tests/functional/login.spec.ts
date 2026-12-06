import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test.beforeEach("Loin to the application", async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
    await page.getByRole("link", { name: "Make Appointment" }).click();
    await page.getByText("Please login to make").click();
  });

  test("Should login successfully", async ({ page }) => {
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("ThisIsNotAPassword");

    await page.getByRole("button", { name: "Login" }).click();
    await expect(
      page.getByRole("heading", { name: "Make Appointment" }),
    ).toBeVisible();

    await page.locator("#menu-toggle").click();
    await page.getByRole("link", { name: "Logout" }).click();

    await expect(page).toHaveTitle("CURA Healthcare Service");

    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
  });

  test("Should Prevent Login with incorrect credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("John Does");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("ThisIsNotAPassword");

    await page.getByRole("button", { name: "Login" }).click();

    await page.waitForTimeout(5000);
    await expect(page.locator("#login")).toContainText(
      "Login failed! Please ensure the username and password are valid.",
    );
  });
});
