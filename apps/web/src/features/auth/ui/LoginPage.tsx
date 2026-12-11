import { useId, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { demoConfig } from "../../../data/catalogs";
import { Feedback } from "../../../shared/ui/Feedback";
import { UsersIcon } from "../../../shared/ui/icons";
import { useEditor } from "../../../shared/ui/useEditor";
import { VerificationRequired } from "../domain/verification-required";
import { AuthLayout } from "./AuthLayout";
import { PasswordField } from "./PasswordField";
import { VerifyEmail } from "./VerifyEmail";

export function LoginPage() {
  const { runtime, signIn, user } = useWorkspace();
  const navigate = useNavigate();
  const emailId = useId();
  const [pending, setPending] = useState("");
  const [showDemo, setShowDemo] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const location = useLocation();
  const arrival = (location.state ?? {}) as {
    email?: string;
    verified?: boolean;
  };
  const editor = useEditor({ email: arrival.email ?? "", password: "" });
  const [notice, setNotice] = useState(
    arrival.verified ? "Correo verificado. Ya puedes iniciar sesión." : "",
  );

  if (user && !pending) return <Navigate to="/panel" replace />;

  if (pending)
    return (
      <AuthLayout>
        <VerifyEmail
          userId={pending}
          email={editor.value.email}
          onDone={() => {
            setPending("");
            setNotice("Correo verificado. Ya puedes iniciar sesión.");
          }}
        />
      </AuthLayout>
    );

  return (
    <AuthLayout>
      <header className="auth-heading">
        <h1>¡Bienvenido de nuevo!</h1>
        <p>Ingresa con el correo que registraste.</p>
      </header>
      <form
        noValidate
        className="auth-form"
        onSubmit={(event) =>
          editor.submit(
            event,
            async () => {
              setNotice("");
              try {
                signIn(
                  await runtime.auth.login({
                    ...editor.value,
                    email: editor.value.email.trim().toLowerCase(),
                  }),
                );
                navigate("/panel");
              } catch (error) {
                if (error instanceof VerificationRequired)
                  setPending(error.userId);
                else throw error;
              }
            },
            "",
          )
        }
      >
        <div className="field auth-field">
          <label htmlFor={emailId}>Correo electrónico</label>
          <input
            id={emailId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={120}
            placeholder="nombre@correo.com"
            aria-invalid={!!editor.errors.email}
            aria-describedby={`${emailId}-error`}
            value={editor.value.email}
            onChange={(event) => editor.set("email", event.target.value)}
          />
          <small className="field-error" id={`${emailId}-error`}>
            {editor.errors.email}
          </small>
        </div>
        <PasswordField
          name="password"
          label="Contraseña"
          autoComplete="current-password"
          value={editor.value.password}
          onChange={(v) => editor.set("password", v)}
          errors={editor.errors}
        />
        <div className="auth-forgot">
          <button
            type="button"
            className="link-button"
            aria-expanded={showRecovery}
            aria-controls="recuperacion"
            onClick={() => setShowRecovery((v) => !v)}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>
        {showRecovery && (
          <p id="recuperacion" className="auth-note" role="note">
            En la versión final recibirás un enlace de recuperación con vigencia
            limitada en tu correo. En esta demostración no se envían mensajes:
            usa una cuenta de prueba o crea una nueva.
          </p>
        )}
        <Feedback errors={editor.errors} message={editor.message || notice} />
        <button type="submit" className="auth-submit" disabled={editor.busy}>
          {editor.busy ? "Verificando…" : "Iniciar sesión"}
        </button>
      </form>
      <p className="auth-switch">
        ¿Todavía no tienes una cuenta? <Link to="/registro">Regístrate</Link>
      </p>

      <div className="auth-demo">
        <button
          type="button"
          className="auth-demo-toggle"
          aria-expanded={showDemo}
          aria-controls="cuentas-prueba"
          onClick={() => setShowDemo((v) => !v)}
        >
          <UsersIcon size={16} />
          Usar una cuenta de prueba
        </button>
        {showDemo && (
          <div id="cuentas-prueba" className="auth-demo-panel">
            <p>
              Elige un rol para completar el formulario. Todos los datos son
              ficticios y se guardan solo en este navegador.
            </p>
            <div className="auth-demo-roles">
              {demoConfig.accounts.map((account) => (
                <button
                  type="button"
                  className="secondary"
                  key={account.id}
                  onClick={() => {
                    editor.set("email", account.email);
                    editor.set("password", demoConfig.password);
                  }}
                >
                  {account.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
