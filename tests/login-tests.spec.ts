import { test, expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { LoginPage } from "../pages/login-tests";
import { validData, invalidData, blankFields } from "../test-data/login-data";

test.describe("login", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto("/");
  });
  test("login flow with valid data", async ({ page }) => {
    await allure.step("fill valid username", async () => {
      await loginPage.fillUserName(validData.username);
    });
    await allure.step("fill valid password", async () => {
      await loginPage.fillPassword(validData.password);
    });
    await allure.step("click on login button", async () => {
      await loginPage.clickLoginButton();
    });

    await allure.step("verify redirect to dashboard", async () => {
      await expect(page).toHaveURL(
        "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
      );
    });
  });
  test("login flow with invalid data", async ({ page }) => {
    await allure.step("fill invalid username", async () => {
      await loginPage.fillUserName(invalidData.username);
    });

    await allure.step("fill invalid password", async () => {
      await loginPage.fillPassword(invalidData.password);
    });
    await allure.step("click on login button", async () => {
      await loginPage.clickLoginButton();
    });

    await allure.step("verify the error message for invalid data", async () => {
      await expect(loginPage.errorMessageForInvalidData).toBeVisible();
    });
  });
  test("login flow with blank fields", async ({ page }) => {
    await allure.step("let blank field for username", async () => {
      await loginPage.fillUserName(blankFields.username);
    });
    await allure.step("let blanc field for password", async () => {
      await loginPage.fillPassword(blankFields.password);
    });
    await allure.step("click on login button", async () => {
      await loginPage.clickLoginButton();
    });

    await allure.step("verify error message for blank fields", async () => {
      await expect(loginPage.requiredForBlankFields.first()).toBeVisible();
    });
  });

  //   test("login flow - reset password", async ({ page }) => {
  //     await loginPage.clickForgotYourPassword();
  //     await loginPage.fillUserName(validData.username);
  //     await loginPage.resetPassword();
  //   });

  test("login flow - cancel reset password", async ({ page }) => {
    await allure.step("click on forgot password", async () => {
      await loginPage.clickForgotYourPassword();
    });
    await allure.step("fill username with valid data", async () => {
      await loginPage.fillUserName(validData.username);
    });
    await allure.step("click on cancel button", async () => {
      await loginPage.clickCancelForgotPassword();
    });

    await allure.step("verify the redirect on login page", async () => {
      await expect(page).toHaveURL(/login/);
    });
  });
});
