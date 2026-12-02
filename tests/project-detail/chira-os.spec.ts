import { test, expect } from "@playwright/test";
import { ProjectDetailPage } from "./project-detail-page";

test.describe("Project detail — CHIRA OS showcase", () => {
  test(
    "shows the authenticated demo cover, walkthrough video, four gallery captures and GitHub link",
    { tag: ["@e2e", "@project-detail", "@PROJECT-DETAIL-CHIRA-OS"] },
    async ({ page }) => {
      const detail = new ProjectDetailPage(page);
      await detail.goto("chira-os");

      await expect(
        page.getByRole("heading", { level: 1, name: "CHIRA OS" }),
      ).toBeVisible();
      await expect(page.locator("[data-stage-image]")).toHaveAttribute(
        "alt",
        "CHIRA OS Guardian: vista de parcelas de demostración sintética en el Valle del Chira con estado offline",
      );
      await expect(page.locator("[data-stage-video]")).toHaveAttribute(
        "src",
        /\/videos\/projects\/chira-os-full\.mp4$/,
      );
      // The cover plus the four gallery captures.
      await expect(page.locator("[data-stage-thumb]")).toHaveCount(5);
      await expect(
        page.getByRole("link", { name: /Ver en GitHub/ }),
      ).toHaveAttribute("href", "https://github.com/Dreamcoder08/chira-os");
    },
  );
});
