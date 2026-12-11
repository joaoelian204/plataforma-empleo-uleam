import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { demoConfig } from "../src/data/catalogs";
import { logout, register } from "./helpers";

test("una cuenta creada en un navegador se lleva a otro con la copia de datos", async ({
  page,
  browser,
}) => {
  await register(page, "Candidato", "viajero@example.test");
  await logout(page);
  await page.goto("/#/privacidad");
  const download = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Descargar copia de los datos" })
    .click();
  const backup = await readFile((await (await download).path())!);

  const otherDevice = await browser.newContext();
  const other = await otherDevice.newPage();
  await other.goto("/#/privacidad");
  other.once("dialog", (dialog) => dialog.accept());
  await other.getByLabel("Restaurar copia").setInputFiles({
    name: "copia.json",
    mimeType: "application/json",
    buffer: backup,
  });
  await expect(other.getByText("Copia restaurada.")).toBeVisible();
  await other.goto("/#/acceso");
  await other.getByLabel("Correo electrónico").fill("viajero@example.test");
  await other
    .getByRole("textbox", { name: "Contraseña", exact: true })
    .fill(demoConfig.password);
  await other
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(other.getByRole("heading", { name: /Hola,/ })).toBeVisible();
  await otherDevice.close();
});
