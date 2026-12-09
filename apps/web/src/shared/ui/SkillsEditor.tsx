import { catalogs } from "../../data/catalogs";
import type { Skill } from "../../features/candidates/domain/profile";

export function SkillsEditor({
  value,
  onChange,
  error,
}: {
  value: Skill[];
  onChange(value: Skill[]): void;
  error?: string;
}) {
  return (
    <fieldset>
      <legend>Competencias y nivel</legend>
      <p>Selecciona al menos tres competencias.</p>
      <div className="skills-grid">
        {catalogs.skills.map((name) => {
          const selected = value.find((skill) => skill.name === name);
          return (
            <div className="skill-option" key={name}>
              <label>
                <input
                  type="checkbox"
                  checked={!!selected}
                  onChange={(event) =>
                    onChange(
                      event.target.checked
                        ? [...value, { name, level: "Básico" }]
                        : value.filter((skill) => skill.name !== name),
                    )
                  }
                />
                {name}
              </label>
              {selected && (
                <select
                  aria-label={`Nivel de ${name}`}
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
              )}
            </div>
          );
        })}
      </div>
      {error && <p className="field-error">{error}</p>}
    </fieldset>
  );
}
