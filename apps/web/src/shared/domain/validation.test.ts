import { describe, it, expect } from "vitest";
import {
  amount,
  consent,
  date,
  email,
  httpsUrl,
  password,
  phone,
  validCedula,
  validRuc,
} from "./validation";

describe("validaciones de entrada", () => {
  it("valida dígitos y estructura de cédula y RUC", () => {
    expect(validCedula("1300000005")).toBe(true);
    expect(validCedula("1300000004")).toBe(false);
    expect(validRuc("1300000005001")).toBe(true);
    expect(validRuc("1300000005002")).toBe(false);
    expect(validRuc("1390000000001")).toBe(true);
  });
  it("normaliza correo y rechaza contacto, contraseña o URL inválidos", () => {
    expect(email.parse(" DEMO@example.test ")).toBe("demo@example.test");
    expect(email.safeParse("correo").success).toBe(false);
    expect(phone.safeParse("0990000000").success).toBe(true);
    expect(phone.safeParse("0290000000").success).toBe(false);
    expect(password.safeParse("demostracion").success).toBe(false);
    expect(password.safeParse("Demostracion!2026").success).toBe(true);
    expect(httpsUrl.safeParse("javascript:alert(1)").success).toBe(false);
    expect(httpsUrl.safeParse("https://example.test").success).toBe(true);
  });
  it("rechaza fechas imposibles, importes inválidos y consentimientos ausentes", () => {
    expect(date.safeParse("2026-02-30").success).toBe(false);
    expect(date.safeParse("2026-02-28").success).toBe(true);
    expect(amount.safeParse(500.25).success).toBe(true);
    expect(amount.safeParse(12.345).success).toBe(false);
    expect(amount.safeParse(-1).success).toBe(false);
    expect(consent.safeParse(false).success).toBe(false);
  });
});
