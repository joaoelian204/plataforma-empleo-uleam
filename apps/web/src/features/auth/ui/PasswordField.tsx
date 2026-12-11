import { useId, useState } from "react";
import type { FieldErrors } from "../../../shared/domain/validation";
import { EyeIcon, EyeOffIcon } from "../../../shared/ui/icons";

export function PasswordField({
  name,
  label,
  value,
  onChange,
  errors = {},
  hint,
  autoComplete,
}: {
  name: string;
  label: string;
  value: string;
  onChange(value: string): void;
  errors?: FieldErrors;
  hint?: string;
  autoComplete: "current-password" | "new-password";
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const error = errors[name];
  return (
    <div className="field auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="password-input">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          required
          autoComplete={autoComplete}
          maxLength={128}
          aria-invalid={!!error}
          aria-describedby={`${id}-hint ${id}-error`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
        </button>
      </div>
      <small id={`${id}-hint`}>{hint}</small>
      <small className="field-error" id={`${id}-error`}>
        {error}
      </small>
    </div>
  );
}
