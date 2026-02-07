import { expect, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class PublicationsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto("/publications");
  }

  async verifyLoaded() {
    await expect(
      this.page.getByRole("heading", { name: "Publications" })
    ).toBeVisible();
  }
}