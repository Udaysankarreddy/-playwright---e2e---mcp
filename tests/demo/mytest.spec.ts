import { test, expect } from "@playwright/test";

test("Should load the correct title of the page", async ({ page }) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  await expect(page).toHaveTitle("CURA Healthcare Service");

  await page.screenshot({ path: "screenshot.png" });

  await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
});
