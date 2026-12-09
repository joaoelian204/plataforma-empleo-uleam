import { describe, it, expect } from "vitest";
import { testRuntime } from "../../../shared/application/test-runtime";
import { authService } from "./auth-service";

describe("acceso simulado", () => {
  it("requiere consentimiento, verificación y evita correos duplicados", async () => {
    const runtime = await testRuntime();
    const service = authService(runtime);
    const input = {
      name: "Cuenta Ficticia",
      email: "nueva@example.test",
      role: "candidate",
      password: "Demostracion!2026",
      confirmation: "Demostracion!2026",
      terms: true,
    };
    await expect(
      service.register({ ...input, terms: false }),
    ).rejects.toThrow();
    const id = await service.register(input);
    await expect(service.login(input)).rejects.toThrow("verifica");
    service.verify(id);
    await expect(service.login(input)).resolves.toBe(id);
    await expect(service.register(input)).rejects.toThrow("ya tiene");
    await expect(
      service.login({ ...input, password: "Incorrecta!2026" }),
    ).rejects.toThrow("incorrectos");
    expect(
      runtime.repository.read().users.find((user) => user.id === id)
        ?.passwordHash,
    ).not.toBe(input.password);
  });
  it("impide registrar administradores desde el formulario público", async () => {
    const service = authService(await testRuntime());
    await expect(
      service.register({
        name: "Intruso Demo",
        email: "otro@example.test",
        role: "admin",
        password: "Demostracion!2026",
        confirmation: "Demostracion!2026",
        terms: true,
      }),
    ).rejects.toThrow();
  });
  it("bloquea temporalmente la cuenta tras intentos fallidos", async () => {
    const service = authService(await testRuntime());
    const wrong = {
      email: "candidato@example.test",
      password: "Incorrecta!2026",
    };
    for (let attempt = 0; attempt < 5; attempt++)
      await expect(service.login(wrong)).rejects.toThrow("incorrectos");
    await expect(
      service.login({ ...wrong, password: "Demostracion!2026" }),
    ).rejects.toThrow("bloqueada");
  });
});
