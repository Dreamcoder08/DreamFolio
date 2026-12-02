import { test, expect } from "@playwright/test";
import { ProjectDetailPage } from "./project-detail-page";

test.describe("Project detail — Dreamcoder Workbench showcase", () => {
  test(
    "shows the cover, walkthrough video, four gallery captures and GitHub link",
    { tag: ["@e2e", "@project-detail", "@PROJECT-DETAIL-WORKBENCH"] },
    async ({ page }) => {
      const detail = new ProjectDetailPage(page);
      await detail.goto("dreamcoder-workbench");

      await expect(
        page.getByRole("heading", { level: 1, name: "Dreamcoder Workbench" }),
      ).toBeVisible();
      await expect(page.locator("[data-stage-image]")).toHaveAttribute(
        "alt",
        "Dreamcoder Workbench en modo oscuro OLED con Herdr, Gentle Shell y espacio de trabajo de agentes",
      );
      await expect(page.locator("[data-stage-video]")).toHaveAttribute(
        "src",
        /\/videos\/projects\/dreamcoder-workbench-full\.mp4$/,
      );
      // The cover plus the four gallery captures.
      await expect(page.locator("[data-stage-thumb]")).toHaveCount(5);
      await expect(
        page.getByRole("link", { name: /Ver en GitHub/ }),
      ).toHaveAttribute(
        "href",
        "https://github.com/Dreamcoder08/Dreamcoder-Workbench",
      );
    },
  );
});
