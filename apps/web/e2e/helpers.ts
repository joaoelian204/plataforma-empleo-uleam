import { expect, type Page } from "@playwright/test";
import { jsPDF } from "jspdf";
import { demoConfig } from "../src/data/catalogs";

export async function login(
  page: Page,
  role: "Candidato" | "Empresa" | "Administrador",
) {
  await page.goto("/#/acceso");
  await page.getByRole("button", { name: "Usar una cuenta de prueba" }).click();
  await page.getByRole("button", { name: role, exact: true }).click();
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page.getByRole("heading", { name: /Hola,/ })).toBeVisible();
}

export async function logout(page: Page) {
  await page.getByRole("button", { name: "Cerrar sesión" }).click();
  await expect(
    page.getByRole("button", { name: "Iniciar sesión", exact: true }),
  ).toBeVisible();
}

export async function register(
  page: Page,
  role: "Candidato" | "Empresa",
  email: string,
) {
  await page.goto("/#/registro");
  await page.getByLabel(role, { exact: false }).check();
  await page.getByLabel("Nombres y apellidos").fill("Persona Ficticia");
  await page.getByLabel("Correo electrónico").fill(email);
  await page
    .getByRole("textbox", { name: "Contraseña", exact: true })
    .fill(demoConfig.password);
  await page.getByLabel("Repite la contraseña").fill(demoConfig.password);
  await page.getByLabel("Acepto los términos").check();
  await page.getByRole("button", { name: "Crear cuenta", exact: true }).click();
  await page
    .getByRole("button", { name: "Confirmar correo de prueba" })
    .click();
  await expect(page.getByText("Correo verificado.")).toBeVisible();
  await expect(page.getByLabel("Correo electrónico")).toHaveValue(email);
  await page
    .getByRole("textbox", { name: "Contraseña", exact: true })
    .fill(demoConfig.password);
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page.getByRole("heading", { name: /Hola,/ })).toBeVisible();
}

export function pdfFixture(name: string) {
  const pdf = new jsPDF();
  pdf.text("Documento ficticio de prueba", 20, 20);
  return {
    name,
    mimeType: "application/pdf",
    buffer: Buffer.from(pdf.output("arraybuffer")),
  };
}

export async function skills(page: Page) {
  for (const name of ["React", "TypeScript", "Comunicación"])
    await page.getByLabel(name, { exact: true }).check();
}
