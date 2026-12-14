import { expect, test } from "@playwright/test";
import { login, logout, register, pdfFixture, skills } from "./helpers";

test("empresa nueva, aprobación, vacante, postulación y selección hasta contratación", async ({
  page,
}) => {
  await register(page, "Empresa", "empresa-nueva@example.test");
  await page.goto("/#/vacantes/nueva");
  await expect(
    page.getByRole("heading", { name: "Verifica tu empresa primero" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Mi empresa", exact: true }).click();
  for (const [label, value] of [
    ["Razón social", "Empresa Nueva Ficticia"],
    ["RUC de prueba", "1390000001001"],
    ["Dirección ficticia", "Dirección sintética sin ubicación real"],
    ["Correo institucional", "empresa-nueva@example.test"],
    ["Celular de contacto", "0990000003"],
    ["Representante legal", "Persona Ficticia"],
    ["Cargo del representante", "Gerente general"],
    ["Correo del representante", "representante-nuevo@example.test"],
    ["Celular del representante", "0990000004"],
    [
      "Descripción de la empresa",
      "Empresa ficticia para probar el registro, aprobación de documentos y publicación de vacantes de empleo. Este escenario utiliza únicamente información de demostración.",
    ],
  ])
    await page.getByLabel(label, { exact: false }).fill(value);
  await page.getByLabel("Sector económico").selectOption("Tecnología");
  await page.getByLabel("Cantón", { exact: false }).selectOption("Manta");
  for (const name of ["ruc.pdf", "nombramiento.pdf", "cedula.pdf"]) {
    await page.getByLabel("Añadir PDF").setInputFiles(pdfFixture(name));
    await expect(page.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await page.getByLabel("Autorizo el tratamiento").check();
  await page.getByRole("button", { name: "Enviar a verificación" }).click();
  await expect(
    page.getByText("Empresa enviada a revisión.", { exact: false }),
  ).toBeVisible();
  await logout(page);
  await login(page, "Administrador");
  await page.getByRole("link", { name: "Administración", exact: true }).click();
  await page
    .getByRole("article")
    .filter({
      has: page.getByRole("heading", { name: "Empresa Nueva Ficticia" }),
    })
    .getByRole("button", { name: "Aprobar empresa" })
    .click();
  await logout(page);
  await page
    .getByLabel("Correo electrónico")
    .fill("empresa-nueva@example.test");
  await page
    .getByRole("textbox", { name: "Contraseña", exact: true })
    .fill("Demostracion!2026");
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await page.getByRole("link", { name: "Crear vacante", exact: true }).click();
  await page
    .getByLabel("Título del cargo")
    .fill("Oportunidad integral de prueba");
  await page
    .getByLabel("Carrera o área")
    .selectOption("Ingeniería de Software");
  await page.getByLabel("Cantón de trabajo").selectOption("Manta");
  await page.getByLabel("Modalidad", { exact: false }).selectOption("Remoto");
  await page.getByLabel("Tipo de contrato").selectOption("Indefinido");
  await page.getByLabel("Jornada").selectOption("Completa");
  await page.getByLabel("Experiencia mínima").selectOption("Sin experiencia");
  await page.getByLabel("Remuneración mínima").fill("800");
  await page.getByLabel("Remuneración máxima").fill("1000");
  const future = new Date();
  future.setDate(future.getDate() + 30);
  await page
    .getByLabel("Fecha de cierre")
    .fill(future.toISOString().slice(0, 10));
  await page
    .getByLabel("Descripción y funciones")
    .fill(
      "Oportunidad ficticia para verificar el recorrido completo de publicación, revisión, postulación y contratación. Se requiere colaboración, desarrollo de componentes y comunicación con el equipo.",
    );
  await skills(page);
  await page.getByRole("button", { name: "Enviar vacante a revisión" }).click();
  await expect(
    page.getByRole("heading", { name: "Mis vacantes", exact: true }),
  ).toBeVisible();
  await logout(page);
  await login(page, "Administrador");
  await page.getByRole("link", { name: "Administración", exact: true }).click();
  await page.getByRole("button", { name: "Vacantes", exact: true }).click();
  await page.getByRole("button", { name: "Publicar vacante" }).click();
  await logout(page);
  await login(page, "Candidato");
  await page.getByRole("link", { name: "Oportunidades", exact: true }).click();
  await page
    .getByRole("link", { name: "Oportunidad integral de prueba", exact: true })
    .click();
  await page.getByLabel("Autorizo compartir mi perfil").check();
  await page.getByRole("button", { name: "Postular a esta vacante" }).click();
  await expect(
    page.getByText("Tu postulación ya está registrada."),
  ).toBeVisible();
  await logout(page);
  await page
    .getByLabel("Correo electrónico")
    .fill("empresa-nueva@example.test");
  await page
    .getByRole("textbox", { name: "Contraseña", exact: true })
    .fill("Demostracion!2026");
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await page.getByRole("link", { name: "Selección de talento" }).click();
  await page.getByRole("button", { name: /Ver ficha/ }).click();
  for (const status of [
    "in_review",
    "shortlisted",
    "interview",
    "evaluation",
    "offer",
    "hired",
  ]) {
    await page.getByLabel("Próximo estado").selectOption(status);
    if (status === "interview") {
      await page
        .getByLabel("Fecha y hora de entrevista")
        .fill(future.toISOString().slice(0, 16));
      await page
        .getByRole("textbox", { name: "Lugar", exact: true })
        .fill("Sala de demostración");
    }
    if (status === "hired")
      await page
        .getByLabel("Fecha de inicio de contratación")
        .fill(future.toISOString().slice(0, 10));
    await page.getByRole("button", { name: "Guardar avance" }).click();
    if (status !== "hired")
      await expect(page.getByLabel("Próximo estado")).toHaveValue("");
  }
  await expect(
    page.getByText("Pendiente de confirmación del candidato."),
  ).toBeVisible();
  await logout(page);
  await login(page, "Candidato");
  await page
    .getByRole("link", { name: "Mis postulaciones", exact: true })
    .click();
  await page.getByRole("button", { name: "Confirmar contratación" }).click();
  await expect(
    page.getByText("Contratación confirmada.", { exact: true }),
  ).toBeVisible();
});
