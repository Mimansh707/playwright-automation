import { expect, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class ResumePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto("/resume");
  }

  async verifyLoaded() {
    await expect(
      this.page.getByRole("heading", { name: "Resume" })
    ).toBeVisible();
  }
}