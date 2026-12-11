import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Feedback } from "../../../shared/ui/Feedback";
import { useEditor } from "../../../shared/ui/useEditor";

/** Paso obligatorio antes del primer ingreso (Anexo A.2). */
export function VerifyEmail({
  userId,
  email,
  onDone,
}: {
  userId: string;
  email: string;
  onDone(): void;
}) {
  const { runtime } = useWorkspace();
  const editor = useEditor({});
  return (
    <section className="auth-verify">
      <header className="auth-heading">
        <h1>Verifica tu correo</h1>
        <p>
          Enviaríamos un enlace de verificación a <strong>{email}</strong>. En
          esta demostración puedes confirmarlo desde aquí, sin mensajes reales.
        </p>
      </header>
      <Feedback errors={editor.errors} message={editor.message} />
      <button
        type="button"
        className="auth-submit"
        onClick={(event) =>
          editor.submit(
            event,
            () => {
              runtime.auth.verify(userId);
              onDone();
            },
            "Correo verificado. Ya puedes iniciar sesión.",
          )
        }
      >
        Confirmar correo de prueba
      </button>
    </section>
  );
}
