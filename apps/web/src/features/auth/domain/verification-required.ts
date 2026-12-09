export class VerificationRequired extends Error {
  constructor(public readonly userId: string) {
    super(
      "Primero verifica tu correo desde la pantalla de verificación simulada.",
    );
  }
}
