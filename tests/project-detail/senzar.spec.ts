import { test, expect } from "@playwright/test";
import { ProjectDetailPage } from "./project-detail-page";

test.describe("Project detail — Senzar showcase", () => {
  test(
    "shows the cover, walkthrough video, four gallery captures and GitHub link",
    { tag: ["@e2e", "@project-detail", "@PROJECT-DETAIL-SENZAR"] },
    async ({ page }) => {
      const detail = new ProjectDetailPage(page);
      await detail.goto("senzar");

      await expect(
        page.getByRole("heading", { level: 1, name: "Senzar" }),
      ).toBeVisible();
      await expect(page.locator("[data-stage-image]")).toHaveAttribute(
        "alt",
        "Senzar: panel de trazabilidad de lotes y cadena de custodia de la campaña 2026",
      );
      await expect(page.locator("[data-stage-video]")).toHaveAttribute(
        "src",
        /\/videos\/projects\/senzar-full\.mp4$/,
      );
      // The cover plus the four gallery captures.
      await expect(page.locator("[data-stage-thumb]")).toHaveCount(5);
      await expect(
        page.getByRole("link", { name: /Ver en GitHub/ }),
      ).toHaveAttribute("href", "https://github.com/arkelythex/senzar");
    },
  );

  test(
    "redirects the retired /projects/edgetraz-agro/ URL to /projects/senzar/",
    { tag: ["@e2e", "@project-detail", "@PROJECT-DETAIL-SENZAR"] },
    async ({ page }) => {
      await page.goto("/projects/edgetraz-agro/");
      await expect(page).toHaveURL(/\/projects\/senzar\/$/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Senzar" }),
      ).toBeVisible();
    },
  );
});
