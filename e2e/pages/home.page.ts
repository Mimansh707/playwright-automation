import { expect, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto("/");
  }

  async verifyLoaded() {
    await expect(this.page.getByTestId("heading-name")).
    toContainText("Mimansha Khadka");
  }
}
