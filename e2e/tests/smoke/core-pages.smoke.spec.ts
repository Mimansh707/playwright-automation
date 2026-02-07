import { test } from "@playwright/test";
import { HomePage } from "../../pages/home.page";
import { ResumePage } from "../../pages/resume.page";
import { PublicationsPage } from "../../pages/publications.page";
import { ProjectsPage } from "../../pages/projects.page";

test.describe(" @smoke Smoke Tests: All Pages Load Successfully", () => { 
  
  test("Home page loads successfully", async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.verifyLoaded();
  });

  test("Resume page loads successfully", async ({ page }) => {
    const resume = new ResumePage(page);
    await resume.open();
    await resume.verifyLoaded();
  });

  test("Publications page loads successfully", async ({ page }) => {
    const publications = new PublicationsPage(page);
    await publications.open();
    await publications.verifyLoaded();
  });

  test("Projects page loads successfully", async ({ page }) => {
    const projects = new ProjectsPage(page);
    await projects.open();
    await projects.verifyLoaded();
  });
});
