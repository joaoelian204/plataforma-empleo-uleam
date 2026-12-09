import { useId } from "react";
import type { FieldErrors } from "../domain/validation";

export interface FieldSpec {
  name: string;
  label: string;
  type?: string;
  options?: readonly string[];
  hint?: string;
  required?: boolean;
  min?: string;
  max?: string;
  step?: string;
  placeholder?: string;
  optionLabel?(option: string): string;
}
interface Props extends FieldSpec {
  value: string | boolean;
  onChange(value: string | boolean): void;
  errors?: FieldErrors;
}

export function Field({
  name,
  label,
  type = "text",
  options,
  hint,
  required,
  value,
  onChange,
  errors = {},
  min,
  max,
  step,
  placeholder = "Selecciona una opción",
  optionLabel = (option) => option,
}: Props) {
  const id = useId();
  const error = errors[name];
  const common = {
    id,
    name,
    required,
    "aria-invalid": !!error,
    "aria-describedby": `${id}-hint ${id}-error`,
  };
  return (
    <div className={`field ${type === "checkbox" ? "check-field" : ""}`}>
      {type !== "checkbox" && (
        <label htmlFor={id}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      {type === "checkbox" ? (
        <label htmlFor={id}>
          <input
            {...common}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => onChange(event.target.checked)}
          />
          {label}
        </label>
      ) : options ? (
        <select
          {...common}
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {optionLabel(option)}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          {...common}
          rows={4}
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          {...common}
          type={type}
          min={min}
          max={max}
          step={step}
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      <small id={`${id}-hint`}>{hint}</small>
      <small className="field-error" id={`${id}-error`}>
        {error}
      </small>
    </div>
  );
}
