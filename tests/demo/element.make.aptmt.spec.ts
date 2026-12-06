import { test, expect } from "@playwright/test";

test.describe("Make Appointment", () => {
  test.beforeEach("Login to the application", async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

    // await page.getByRole("link", { name: "Make Appointment" }).click();
    // await page.getByRole("link", { name: "Make Appointment" }).press("Enter")
    // await page.getByRole("link", { name: "Make Appointment" }).dblclick({delay: 1000});
    // await page
    //   .getByRole("link", { name: "Make Appointment" })
    //   .click({ button: "right" });
    // await page.getByRole("link", { name: "Make Appointment" }).hover();
    await page
      .getByRole("link", { name: "Make Appointment" })
      .click({ timeout: 5000 });
    await page.getByText("Please login to make").click();

    // login to the application
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("ThisIsNotAPassword");

    await page.getByRole("button", { name: "Login" }).click();
    await expect(
      page.getByRole("heading", { name: "Make Appointment" }),
    ).toBeVisible();
  });

  test("Should be able to make an appointment", async ({ page }) => {
    // Select drop down
    await page
      .getByLabel("Facility")
      .selectOption("Hongkong CURA Healthcare Center");
    // Check box
    await page
      .getByRole("checkbox", { name: "Apply for hospital readmission" })
      .check();
    // Radio buttton
    await page.getByRole("radio", { name: "Medicaid" }).check();

    // Date picker
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
    await page
      .getByRole("textbox", { name: "Visit Date (Required)" })
      .fill("05/10/2027");

    await page
      .getByRole("textbox", { name: "Visit Date (Required)" })
      .press("Enter");
    // comments box
    await page.getByRole("textbox", { name: "Comment" }).click();
    await page
      .getByRole("textbox", { name: "Comment" })
      .fill("Multi LIne Comment");
    // button click
    await page.getByRole("button", { name: "Book Appointment" }).click();
    // Assertions
    await expect(page.locator("h2")).toContainText("Appointment Confirmation");
    await page.getByText("Please be informed that your").click();
    await expect(page.locator("#summary")).toContainText(
      "Please be informed that your appointment has been booked as following:",
    );
    await expect(
      page.getByRole("link", { name: "Go to Homepage" }),
    ).toBeVisible();
  });
});
