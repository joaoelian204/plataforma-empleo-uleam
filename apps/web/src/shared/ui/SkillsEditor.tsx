import { catalogs } from "../../data/catalogs";
import type { Skill } from "../../features/candidates/domain/profile";
import type { FieldErrors } from "../domain/validation";

export function SkillsEditor({
  value,
  onChange,
  error,
  errors = {},
}: {
  value: Skill[];
  onChange(value: Skill[]): void;
  error?: string;
  errors?: FieldErrors;
}) {
  return (
    <fieldset>
      <legend>Competencias y nivel</legend>
      <p>Selecciona al menos tres competencias.</p>
      <div className="skills-grid">
        {catalogs.skills.map((name) => {
          const selected = value.find((skill) => skill.name === name);
          const index = value.findIndex((skill) => skill.name === name);
          const evidenceError = errors[`skills.${index}.evidence`];
          return (
            <div className="skill-option" key={name}>
              <label>
                <input
                  type="checkbox"
                  checked={!!selected}
                  onChange={(event) =>
                    onChange(
                      event.target.checked
                        ? [
                            ...value,
                            {
                              name,
                              level: "Básico",
                              category: "Técnica",
                              evidenceType: "Proyecto",
                              evidence: "",
                            },
                          ]
                        : value.filter((skill) => skill.name !== name),
                    )
                  }
                />
                {name}
              </label>
              {selected && (
                <div className="skill-details">
                  <label>
                    Nivel de {name}
                    <select
                      value={selected.level}
                      onChange={(event) =>
                        onChange(
                          value.map((skill) =>
                            skill.name === name
                              ? {
                                  ...skill,
                                  level: event.target.value as Skill["level"],
                                }
                              : skill,
                          ),
                        )
                      }
                    >
                      {catalogs.levels.map((level) => (
                        <option key={level}>{level}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Tipo de competencia
                    <select
                      value={selected.category}
                      onChange={(event) =>
                        onChange(
                          value.map((skill) =>
                            skill.name === name
                              ? {
                                  ...skill,
                                  category: event.target
                                    .value as Skill["category"],
                                }
                              : skill,
                          ),
                        )
                      }
                    >
                      <option>Técnica</option>
                      <option>Transversal</option>
                    </select>
                  </label>
                  <label>
                    Tipo de evidencia
                    <select
                      value={selected.evidenceType}
                      onChange={(event) =>
                        onChange(
                          value.map((skill) =>
                            skill.name === name
                              ? {
                                  ...skill,
                                  evidenceType: event.target
                                    .value as Skill["evidenceType"],
                                }
                              : skill,
                          ),
                        )
                      }
                    >
                      <option>Proyecto</option>
                      <option>Experiencia</option>
                      <option>Certificación</option>
                      <option>Formación</option>
                    </select>
                  </label>
                  <label>
                    Evidencia (opcional)
                    <input
                      type="text"
                      maxLength={200}
                      value={selected.evidence}
                      onChange={(event) =>
                        onChange(
                          value.map((skill) =>
                            skill.name === name
                              ? { ...skill, evidence: event.target.value }
                              : skill,
                          ),
                        )
                      }
                    />
                  </label>
                  {evidenceError && (
                    <p className="field-error" role="alert">
                      {evidenceError}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {error && <p className="field-error">{error}</p>}
    </fieldset>
  );
}
