import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { demoConfig } from "../../../data/catalogs";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { useEditor } from "../../../shared/ui/useEditor";
import { VerificationRequired } from "../domain/verification-required";

export function AccessPage() {
  const { runtime, signIn } = useWorkspace();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [pending, setPending] = useState("");
  const editor = useEditor({
    name: "",
    email: "",
    password: "",
    confirmation: "",
    role: "candidate",
    terms: false,
  });
  if (pending)
    return (
      <section className="narrow panel">
        <h1>Verifica tu correo</h1>
        <p>
          Cuenta registrada: {editor.value.email}. En esta demostración puedes
          confirmar el correo desde aquí, sin enviar mensajes reales.
        </p>
        <Feedback errors={editor.errors} message={editor.message} />
        <button
          onClick={(event) =>
            editor.submit(
              event,
              () => {
                runtime.auth.verify(pending);
                setPending("");
                setMode("login");
              },
              "Correo verificado. Ya puedes iniciar sesión.",
            )
          }
        >
          Confirmar correo de prueba
        </button>
      </section>
    );
  return (
    <section className="access-layout">
      <div>
        <h1>Tu próximo paso empieza aquí.</h1>
        <p className="lead">
          Conecta tu formación con nuevas oportunidades. Crea tu perfil,
          encuentra una vacante y sigue cada etapa de tu postulación.
        </p>
        <p>
          Para estudiantes, graduados y empresas. Los servicios básicos de
          perfil, hoja de vida y postulación son gratuitos para estudiantes y
          graduados.
        </p>
        <Link to="/vacantes">Explorar oportunidades</Link>
        <aside className="demo-note">
          <h2>Explora la demostración</h2>
          <p>
            Todos los datos son ficticios. Cada navegador conserva su propia
            copia.
          </p>
          <p>
            Contraseña de prueba: <code>{demoConfig.password}</code>
          </p>
          <div className="button-row">
            {demoConfig.accounts.map((account) => (
              <button
                className="secondary"
                key={account.id}
                onClick={() => {
                  setMode("login");
                  editor.set("email", account.email);
                  editor.set("password", demoConfig.password);
                }}
              >
                {account.label}
              </button>
            ))}
          </div>
        </aside>
      </div>
      <div className="panel">
        <div className="tabs">
          <button
            className={mode === "login" ? "selected" : "text-button"}
            aria-pressed={mode === "login"}
            onClick={() => setMode("login")}
          >
            Iniciar sesión
          </button>
          <button
            className={mode === "register" ? "selected" : "text-button"}
            aria-pressed={mode === "register"}
            onClick={() => setMode("register")}
          >
            Crear cuenta
          </button>
        </div>
        <h2>
          {mode === "login"
            ? "Bienvenido a ULEAM Emplea"
            : "Crea tu cuenta de prueba"}
        </h2>
        <form
          noValidate
          onSubmit={(event) =>
            editor.submit(
              event,
              async () => {
                if (mode === "register")
                  setPending(await runtime.auth.register(editor.value));
                else {
                  try {
                    signIn(await runtime.auth.login(editor.value));
                    navigate("/panel");
                  } catch (error) {
                    if (error instanceof VerificationRequired)
                      setPending(error.userId);
                    else throw error;
                  }
                }
              },
              "",
            )
          }
        >
          {mode === "register" && (
            <>
              <Field
                name="name"
                label="Nombres y apellidos"
                required
                hint="Solo letras, tildes, espacios, guion o apóstrofe."
                value={editor.value.name}
                onChange={(v) => editor.set("name", String(v))}
                errors={editor.errors}
              />
              <Field
                name="role"
                label="Tipo de cuenta"
                value={
                  editor.value.role === "candidate" ? "Candidato" : "Empresa"
                }
                options={["Candidato", "Empresa"]}
                onChange={(v) =>
                  editor.set("role", v === "Empresa" ? "company" : "candidate")
                }
                errors={editor.errors}
              />
            </>
          )}
          <Field
            name="email"
            label="Correo electrónico"
            type="email"
            required
            value={editor.value.email}
            onChange={(v) => editor.set("email", String(v))}
            errors={editor.errors}
          />
          <Field
            name="password"
            label="Contraseña"
            type="password"
            required
            value={editor.value.password}
            onChange={(v) => editor.set("password", String(v))}
            errors={editor.errors}
            hint={
              mode === "register"
                ? "Mínimo 10 caracteres, con mayúscula, minúscula, número y símbolo. Usa una contraseña ficticia."
                : ""
            }
          />
          {mode === "register" && (
            <>
              <Field
                name="confirmation"
                label="Repite la contraseña"
                type="password"
                required
                value={editor.value.confirmation}
                onChange={(v) => editor.set("confirmation", String(v))}
                errors={editor.errors}
              />
              <Field
                name="terms"
                label="Acepto los términos y la política de privacidad de demostración"
                type="checkbox"
                value={editor.value.terms}
                onChange={(v) => editor.set("terms", Boolean(v))}
                errors={editor.errors}
              />
              <Link to="/privacidad" target="_blank">
                Leer términos y privacidad
              </Link>
            </>
          )}
          <Feedback errors={editor.errors} message={editor.message} />
          <button disabled={editor.busy} type="submit">
            {editor.busy
              ? "Procesando…"
              : mode === "login"
                ? "Entrar"
                : "Crear cuenta"}
          </button>
        </form>
      </div>
    </section>
  );
}
