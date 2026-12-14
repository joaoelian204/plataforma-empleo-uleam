import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { login, register, skills, pdfFixture } from "./helpers";

test("registro, borrador, validación del perfil, certificado y CV", async ({
  page,
}) => {
  await register(page, "Candidato", "nuevo-candidato@example.test");
  await page.getByRole("link", { name: "Mi perfil y CV" }).click();
  await page
    .getByRole("button", { name: "Guardar perfil", exact: true })
    .click();
  await expect(
    page.getByText("Ingresa una cédula de prueba válida"),
  ).toBeVisible();
  await page.getByLabel("Cédula de prueba").fill("1300000013");
  await page.getByLabel("Celular de prueba").fill("0990000002");
  await page.getByLabel("Fecha de nacimiento").fill("2001-01-01");
  await page.getByLabel("Cantón de residencia").selectOption("Manta");
  await page
    .getByRole("combobox", { name: "Carrera", exact: true })
    .selectOption("Ingeniería de Software");
  await page.getByLabel("Estado académico").selectOption("Graduado");
  await page
    .getByLabel("Resumen profesional")
    .fill(
      "Perfil ficticio para probar la aplicación de empleo. Interés en crear interfaces accesibles y trabajar con equipos para resolver problemas y aprender herramientas de desarrollo.",
    );
  await page.getByRole("button", { name: "Guardar borrador" }).click();
  await page.reload();
  await expect(page.getByLabel("Cédula de prueba")).toHaveValue("1300000013");
  await skills(page);
  await page.getByRole("button", { name: "Añadir formación" }).click();
  await page
    .getByLabel("Institución", { exact: true })
    .fill("Universidad de demostración");
  await page.getByLabel("Título o programa").fill("Ingeniería de Software");
  await page.getByLabel("Fecha de inicio", { exact: true }).fill("2020-01-01");
  await page.getByLabel("Fecha de fin", { exact: true }).fill("2025-01-01");
  await page.getByLabel("No tengo experiencia laboral").check();
  await page
    .getByLabel("Añadir PDF")
    .setInputFiles(pdfFixture("certificado.pdf"));
  await expect(
    page.getByRole("link", { name: "certificado.pdf" }),
  ).toBeVisible();
  await page.getByLabel("Autorizo el tratamiento").check();
  await page
    .getByRole("button", { name: "Guardar perfil", exact: true })
    .click();
  await expect(page.getByText("Perfil validado y guardado.")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Descargar CV en PDF" }).click();
  expect((await download).suggestedFilename()).toBe("hoja-de-vida-uleam.pdf");
  await page.reload();
  await expect(
    page.getByRole("link", { name: "certificado.pdf" }),
  ).toBeVisible();
});

test("búsqueda, postulación única, persistencia y separación por roles", async ({
  page,
}) => {
  await login(page, "Candidato");
  await page.getByRole("link", { name: "Oportunidades", exact: true }).click();
  await page.getByLabel("Buscar oportunidades").fill("frontend");
  await expect(
    page.getByRole("link", { name: "Desarrollador/a frontend junior" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Desarrollador/a frontend junior" })
    .click();
  await page.getByRole("button", { name: "Postular a esta vacante" }).click();
  await expect(
    page.getByText("Autoriza compartir tu perfil con esta empresa."),
  ).toBeVisible();
  await page.getByLabel("Autorizo compartir mi perfil").check();
  await page.getByRole("button", { name: "Postular a esta vacante" }).click();
  await expect(
    page.getByText("Tu postulación ya está registrada."),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Tu postulación ya está registrada."),
  ).toBeVisible();
  await page.goto("/#/administracion");
  await expect(
    page.getByRole("heading", { name: "Esta sección pertenece a otro rol" }),
  ).toBeVisible();
});

test("mi área presenta sugerencias explicables y se adapta a 360 px", async ({
  page,
}) => {
  await login(page, "Candidato");
  await expect(page.getByRole("heading", { name: "Mi área" })).toBeVisible();
  await expect(
    page.getByText(/70 % competencias, 20 % carrera y 10 % ubicación/),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Ofertas sugeridas" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Quién vio mi perfil" }),
  ).toBeVisible();
  await page.setViewportSize({ width: 360, height: 800 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("catálogo accesible y adaptable a 360 px", async ({ page }, testInfo) => {
  await page.goto("/#/vacantes");
  await expect(
    page.getByRole("heading", { name: /Oportunidades para/ }),
  ).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await page.screenshot({
    path: testInfo.outputPath("catalogo-escritorio.png"),
    fullPage: true,
  });
  await page.setViewportSize({ width: 360, height: 800 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("catalogo-movil.png"),
    fullPage: true,
  });
  await page.getByLabel("Buscar oportunidades").fill("sin coincidencias");
  await expect(
    page.getByRole("heading", { name: "No encontramos coincidencias" }),
  ).toBeVisible();
});
