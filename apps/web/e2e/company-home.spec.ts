import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("empresa ve su inicio con entrevistas y contadores", async ({ page }) => {
  await login(page, "Empresa");
  await expect(
    page.getByRole("heading", { name: "Próximas entrevistas" }),
  ).toBeVisible();
  await expect(
    page.getByText("No tienes entrevistas programadas."),
  ).toBeVisible();
  await expect(
    page.locator("div", { has: page.getByText("Vacantes publicadas") }).last(),
  ).toContainText(/Vacantes publicadas\s*3$/);
  await expect(
    page.getByRole("link", { name: "Ver postulaciones" }),
  ).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
