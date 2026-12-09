import { Field } from "../../../shared/ui/Field";
import type { FieldErrors } from "../../../shared/domain/validation";
import type { ProfileDraft } from "./profile-form";

type Education = ProfileDraft["education"][number];
type Experience = ProfileDraft["experience"][number];

export function EducationEditor({
  value,
  onChange,
  errors,
}: {
  value: Education[];
  onChange(value: Education[]): void;
  errors: FieldErrors;
}) {
  return (
    <fieldset>
      <legend>Formación académica</legend>
      {value.map((row, index) => (
        <div className="record" key={index}>
          <div className="form-grid">
            {(["institution", "title", "start", "end"] as const).map((key) => (
              <Field
                key={key}
                name={`education.${index}.${key}`}
                label={
                  {
                    institution: "Institución",
                    title: "Título o programa",
                    start: "Fecha de inicio",
                    end: "Fecha de fin",
                  }[key]
                }
                type={["start", "end"].includes(key) ? "date" : "text"}
                value={row[key]}
                onChange={(v) =>
                  onChange(
                    value.map((item, i) =>
                      i === index ? { ...item, [key]: String(v) } : item,
                    ),
                  )
                }
                errors={errors}
              />
            ))}
          </div>
          <button
            type="button"
            className="text-button"
            onClick={() => onChange(value.filter((_, i) => i !== index))}
          >
            Quitar formación {index + 1}
          </button>
        </div>
      ))}
      {errors.education && <p className="field-error">{errors.education}</p>}
      <button
        type="button"
        className="secondary"
        disabled={value.length >= 10}
        onClick={() =>
          onChange([
            ...value,
            { institution: "", title: "", start: "", end: "" },
          ])
        }
      >
        Añadir formación
      </button>
    </fieldset>
  );
}

export function ExperienceEditor({
  value,
  onChange,
  errors,
}: {
  value: Experience[];
  onChange(value: Experience[]): void;
  errors: FieldErrors;
}) {
  return (
    <fieldset>
      <legend>Experiencia laboral</legend>
      {value.map((row, index) => (
        <div className="record" key={index}>
          <div className="form-grid">
            {(
              ["company", "position", "start", "end", "description"] as const
            ).map((key) => (
              <Field
                key={key}
                name={`experience.${index}.${key}`}
                label={
                  {
                    company: "Empresa",
                    position: "Cargo",
                    start: "Fecha de inicio",
                    end: "Fecha de fin (vacía si es actual)",
                    description: "Funciones y logros",
                  }[key]
                }
                type={
                  ["start", "end"].includes(key)
                    ? "date"
                    : key === "description"
                      ? "textarea"
                      : "text"
                }
                value={row[key]}
                onChange={(v) =>
                  onChange(
                    value.map((item, i) =>
                      i === index ? { ...item, [key]: String(v) } : item,
                    ),
                  )
                }
                errors={errors}
              />
            ))}
          </div>
          <button
            type="button"
            className="text-button"
            onClick={() => onChange(value.filter((_, i) => i !== index))}
          >
            Quitar experiencia {index + 1}
          </button>
        </div>
      ))}
      {errors.experience && <p className="field-error">{errors.experience}</p>}
      <button
        type="button"
        className="secondary"
        disabled={value.length >= 10}
        onClick={() =>
          onChange([
            ...value,
            { company: "", position: "", start: "", end: "", description: "" },
          ])
        }
      >
        Añadir experiencia
      </button>
    </fieldset>
  );
}
