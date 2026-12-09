import { demoConfig } from "../../../data/catalogs";
import type { Runtime } from "../../../shared/application/ports";
import { FieldValidationError } from "../../../shared/domain/validation";
import { loginSchema, registrationSchema } from "../domain/user";
import { VerificationRequired } from "../domain/verification-required";

export function authService(runtime: Runtime) {
  return {
    async register(input: unknown) {
      const data = registrationSchema.parse(input);
      const salt = runtime.passwords.salt();
      const passwordHash = await runtime.passwords.hash(data.password, salt);
      const state = runtime.repository.read();
      if (state.users.some((user) => user.email === data.email))
        throw new FieldValidationError({
          email: "Este correo ya tiene una cuenta. Inicia sesión.",
        });
      const user = {
        id: runtime.id(),
        name: data.name,
        email: data.email,
        role: data.role,
        verified: false,
        passwordHash,
        salt,
        consentVersion: demoConfig.consentVersion,
        consentAt: runtime.now(),
        failedAttempts: 0,
        lockedUntil: "",
      };
      state.users.push(user);
      runtime.repository.write(state);
      return user.id;
    },
    verify(id: string) {
      const state = runtime.repository.read();
      const user = state.users.find((item) => item.id === id);
      if (!user) throw new Error("No se encontró la cuenta para verificar.");
      user.verified = true;
      runtime.repository.write(state);
    },
    async login(input: unknown) {
      const data = loginSchema.parse(input);
      const state = runtime.repository.read();
      const user = state.users.find((item) => item.email === data.email);
      const now = runtime.now();
      if (user && user.lockedUntil > now)
        throw new Error(
          `Cuenta bloqueada temporalmente por intentos fallidos. Intenta de nuevo después de las ${new Date(user.lockedUntil).toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit" })}.`,
        );
      if (
        !user ||
        (await runtime.passwords.hash(data.password, user.salt)) !==
          user.passwordHash
      ) {
        if (user) {
          user.failedAttempts += 1;
          if (user.failedAttempts >= demoConfig.maxLoginAttempts) {
            user.failedAttempts = 0;
            user.lockedUntil = new Date(
              Date.parse(now) + demoConfig.lockMinutes * 60_000,
            ).toISOString();
          }
          runtime.repository.write(state);
        }
        throw new Error(
          "Correo o contraseña incorrectos. Revisa los datos de prueba.",
        );
      }
      if (!user.verified) throw new VerificationRequired(user.id);
      if (user.failedAttempts || user.lockedUntil) {
        user.failedAttempts = 0;
        user.lockedUntil = "";
        runtime.repository.write(state);
      }
      return user.id;
    },
  };
}
