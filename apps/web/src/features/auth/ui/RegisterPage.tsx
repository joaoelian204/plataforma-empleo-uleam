import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Feedback } from "../../../shared/ui/Feedback";
import { Field } from "../../../shared/ui/Field";
import { BuildingIcon, GraduationIcon } from "../../../shared/ui/icons";
import { useEditor } from "../../../shared/ui/useEditor";
import { AuthLayout } from "./AuthLayout";
import { PasswordField } from "./PasswordField";
import { VerifyEmail } from "./VerifyEmail";

export function RegisterPage() {
  const { runtime } = useWorkspace();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [pending, setPending] = useState("");
  const editor = useEditor({
    name: "",
    email: "",
    password: "",
    confirmation: "",
    role: params.get("tipo") === "empresa" ? "company" : "candidate",
    terms: false,
  });

  if (pending)
    return (
      <AuthLayout>
        <VerifyEmail
          userId={pending}
          email={editor.value.email}
          onDone={() =>
            navigate("/acceso", {
              state: { email: editor.value.email, verified: true },
            })
          }
        />
      </AuthLayout>
    );

  const roles = [
    {
      value: "candidate",
      label: "Candidato",
      detail: "Estudiante o graduado",
      icon: <GraduationIcon size={18} />,
    },
    {
      value: "company",
      label: "Empresa",
      detail: "Empresa o institución",
      icon: <BuildingIcon size={18} />,
    },
  ] as const;

  return (
    <AuthLayout>
      <header className="auth-heading">
        <h1>Crea tu cuenta</h1>
        <p>Te pediremos verificar tu correo antes del primer ingreso.</p>
      </header>
      <form
        noValidate
        className="auth-form"
        onSubmit={(event) =>
          editor.submit(
            event,
            async () =>
              setPending(
                await runtime.auth.register({
                  ...editor.value,
                  email: editor.value.email.trim().toLowerCase(),
                }),
              ),
            "",
          )
        }
      >
        <fieldset className="role-picker">
          <legend>Tipo de cuenta</legend>
          {roles.map((role) => (
            <label
              key={role.value}
              className={`role-option ${editor.value.role === role.value ? "is-selected" : ""}`}
            >
              <input
                type="radio"
                name="role"
                value={role.value}
                checked={editor.value.role === role.value}
                onChange={() => editor.set("role", role.value)}
              />
              <span className="role-option-icon" aria-hidden="true">
                {role.icon}
              </span>
              <span>
                {role.label}
                <small>{role.detail}</small>
              </span>
            </label>
          ))}
        </fieldset>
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
          name="email"
          label="Correo electrónico"
          type="email"
          required
          hint="Será tu usuario. Estudiantes y graduados pueden usar el correo institucional."
          value={editor.value.email}
          onChange={(v) => editor.set("email", String(v))}
          errors={editor.errors}
        />
        <PasswordField
          name="password"
          label="Contraseña"
          autoComplete="new-password"
          hint="Mínimo 10 caracteres, con mayúscula, minúscula, número y símbolo. Usa una contraseña ficticia."
          value={editor.value.password}
          onChange={(v) => editor.set("password", v)}
          errors={editor.errors}
        />
        <PasswordField
          name="confirmation"
          label="Repite la contraseña"
          autoComplete="new-password"
          value={editor.value.confirmation}
          onChange={(v) => editor.set("confirmation", v)}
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
        <Link to="/privacidad" target="_blank" className="auth-terms-link">
          Leer términos y privacidad
        </Link>
        <Feedback errors={editor.errors} message={editor.message} />
        <button type="submit" className="auth-submit" disabled={editor.busy}>
          {editor.busy ? "Creando cuenta…" : "Crear cuenta"}
        </button>
      </form>
      <p className="auth-switch">
        ¿Ya tienes una cuenta? <Link to="/acceso">Inicia sesión</Link>
      </p>
    </AuthLayout>
  );
}
