import { expect, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class ProjectsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.goto("/projects");
  }

  async verifyLoaded() {
    await expect(
      this.page.getByRole("heading", { name: "Projects" })
    ).toBeVisible();
  }
}