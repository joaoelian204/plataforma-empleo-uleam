import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { login, logout } from "./helpers";

test("la empresa revisa postulantes en una tabla y abre la ficha", async ({
  page,
}) => {
  await login(page, "Candidato");
  await page.getByRole("link", { name: "Oportunidades", exact: true }).click();
  await page
    .getByRole("link", { name: "Desarrollador/a frontend junior", exact: true })
    .click();
  await page.getByLabel("Autorizo compartir mi perfil").check();
  await page.getByRole("button", { name: "Postular a esta vacante" }).click();
  await expect(
    page.getByText("Tu postulación ya está registrada."),
  ).toBeVisible();
  await logout(page);

  await login(page, "Empresa");
  await page.getByRole("link", { name: "Selección de talento" }).click();

  const table = page.getByRole("table", { name: "Postulantes a tus vacantes" });
  await expect(table).toBeVisible();
  await expect(
    table.getByRole("columnheader", { name: "Compatibilidad" }),
  ).toBeVisible();
  const rows = table.getByRole("row");
  const bodyRows = await rows.count();
  expect(bodyRows).toBeGreaterThan(1);

  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(axe.violations).toEqual([]);

  await page.setViewportSize({ width: 360, height: 800 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.setViewportSize({ width: 1280, height: 800 });

  const open = table.getByRole("button", { name: /Ver ficha/ }).first();
  await open.click();
  await expect(table).toBeHidden();
  await expect(
    page.getByRole("region", { name: "Ficha del postulante" }),
  ).toBeFocused();
  await expect(page.getByLabel("Próximo estado")).toBeVisible();

  await page.getByRole("button", { name: "Volver a la tabla" }).click();
  await expect(table).toBeVisible();
  await expect(open).toBeFocused();

  await page.getByLabel("Filtrar por estado").selectOption("hired");
  await expect(
    page.getByText("Ningún postulante coincide con los filtros."),
  ).toBeVisible();
  await expect(table).toBeHidden();
  await page.getByLabel("Filtrar por estado").selectOption("");
  await expect(table.getByRole("row")).toHaveCount(bodyRows);
});
