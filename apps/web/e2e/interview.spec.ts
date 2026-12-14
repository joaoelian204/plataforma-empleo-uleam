import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { login, logout } from "./helpers";

const vacancy = "Desarrollador/a frontend junior";

/** "YYYY-MM-DDTHH:mm" en hora local, como lo entrega datetime-local. */
function localSlot(daysAhead: number, hour: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  date.setHours(hour, 30, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const interviewPanel = (page: Page) =>
  page.getByRole("region", { name: "Entrevista" });

async function openSelection(page: Page) {
  await login(page, "Empresa");
  await page.getByRole("link", { name: "Selección de talento" }).click();
  await page.getByRole("button", { name: /Ver ficha/ }).click();
}

async function openApplications(page: Page) {
  await login(page, "Candidato");
  await page
    .getByRole("link", { name: "Mis postulaciones", exact: true })
    .click();
}

test("empresa invita, candidato propone otro horario y la empresa lo acepta", async ({
  page,
}, testInfo) => {
  await login(page, "Candidato");
  await page.getByRole("link", { name: "Oportunidades", exact: true }).click();
  await page.getByRole("link", { name: vacancy, exact: true }).click();
  await page.getByLabel("Autorizo compartir mi perfil").check();
  await page.getByRole("button", { name: "Postular a esta vacante" }).click();
  await expect(
    page.getByText("Tu postulación ya está registrada."),
  ).toBeVisible();
  await logout(page);

  await openSelection(page);
  for (const status of ["in_review", "shortlisted"]) {
    await page.getByLabel("Próximo estado").selectOption(status);
    await page.getByRole("button", { name: "Guardar avance" }).click();
    await expect(page.getByLabel("Próximo estado")).toHaveValue("");
  }
  await page.getByLabel("Próximo estado").selectOption("interview");
  await page.getByRole("radio", { name: "Virtual" }).check();
  await page.getByLabel("Fecha y hora de entrevista").fill(localSlot(7, 10));
  await page
    .getByLabel("Enlace de la reunión")
    .fill("http://reunion.example.test");
  await page.getByRole("button", { name: "Guardar avance" }).click();
  await expect(page.getByText("Ingresa un enlace https válido.")).toBeVisible();
  await page
    .getByLabel("Enlace de la reunión")
    .fill("https://reunion.example.test/sala");
  await page
    .getByLabel("Mensaje de la invitación")
    .fill("Ten a mano tu portafolio.");
  await page.getByRole("button", { name: "Guardar avance" }).click();
  await expect(interviewPanel(page)).toContainText("Pendiente de respuesta");
  await logout(page);

  await openApplications(page);
  await expect(interviewPanel(page)).toContainText("Pendiente de respuesta");
  await expect(interviewPanel(page)).toContainText("Ten a mano tu portafolio.");
  await expect(
    interviewPanel(page).getByRole("link", {
      name: "https://reunion.example.test/sala",
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Proponer otro horario" }).click();
  await page.getByLabel("Nueva fecha y hora").fill(localSlot(8, 15));
  await page
    .getByLabel("Nota para la empresa")
    .fill("Ese día tengo clases en la mañana.");
  await page.getByRole("button", { name: "Enviar propuesta" }).click();
  await expect(interviewPanel(page)).toContainText("Reprogramación solicitada");
  await logout(page);

  await openSelection(page);
  await expect(interviewPanel(page)).toContainText(
    "Ese día tengo clases en la mañana.",
  );
  await page.getByRole("button", { name: "Aceptar horario propuesto" }).click();
  await expect(interviewPanel(page)).toContainText("Confirmada");
  await logout(page);

  await openApplications(page);
  await expect(interviewPanel(page)).toContainText("Confirmada");
  await expect(
    page.getByRole("button", { name: "Proponer otro horario" }),
  ).toHaveCount(0);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Añadir a mi calendario" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/\.ics$/);
  const ics = (await readFile((await file.path())!)).toString("utf8");
  expect(ics).toContain("BEGIN:VCALENDAR");
  expect(ics).toContain(`DTSTART:${localSlot(8, 15).replace(/[-:]/g, "")}00`);

  await interviewPanel(page).getByText("Historial de la entrevista").click();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await interviewPanel(page).screenshot({
    path: testInfo.outputPath("entrevista-candidato.png"),
  });
  await page.setViewportSize({ width: 360, height: 800 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await interviewPanel(page).screenshot({
    path: testInfo.outputPath("entrevista-candidato-movil.png"),
  });

  await page.setViewportSize({ width: 1280, height: 800 });
  page.once("dialog", (dialog) => void dialog.accept());
  await page.getByRole("button", { name: "Retirar postulación" }).click();
  await expect(interviewPanel(page)).toContainText("Proceso finalizado");
  await expect(interviewPanel(page)).not.toContainText("Confirmada");
  await expect(
    page.getByRole("button", { name: "Añadir a mi calendario" }),
  ).toHaveCount(0);
});
