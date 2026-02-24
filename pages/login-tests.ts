import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotYourPassword: Locator;
  readonly errorMessageForInvalidData: Locator;
  readonly requiredForBlankFields: Locator;
  readonly resetPasswordButton: Locator;
  readonly cancelResetPassword: Locator;
  readonly resetPasswordLinkMessage: Locator;
  constructor(page: Page) {
    super(page);
    this.userNameInput = page.getByRole("textbox", { name: "username" });
    this.passwordInput = page.locator('[name="password"]');
    this.loginButton = page.getByRole("button", { name: " Login " });
    this.errorMessageForInvalidData = page.getByText("Invalid credentials");
    this.forgotYourPassword = page.locator(".orangehrm-login-forgot-header");
    this.requiredForBlankFields = page.getByText("Required");
    this.resetPasswordButton = page.locator('[type="submit"]');
    this.cancelResetPassword = page.getByRole("button", { name: " Cancel " });
    // this.resetPasswordLinkMessage = page.getByText(
    //   "Reset Password link sent successfully",
    // );
    this.resetPasswordLinkMessage = page.locator(
      ".orangehrm-forgot-password-title",
    );
  }

  async fillUserName(username: string) {
    await this.userNameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }
  async clickLoginButton() {
    await this.loginButton.click();
  }
  async clickForgotYourPassword() {
    await this.forgotYourPassword.click();
  }

  async resetPassword() {
    await this.resetPasswordButton.click();
  }
  async clickCancelForgotPassword() {
    await this.cancelResetPassword.click();
  }
}
