import { catalogs } from "../../data/catalogs";
import type { Language } from "../../features/candidates/domain/profile";

/** Idiomas opcionales con nivel del Marco Común Europeo (A1 a C2). */
export function LanguagesEditor({
  value,
  onChange,
  error,
}: {
  value: Language[];
  onChange(value: Language[]): void;
  error?: string;
}) {
  return (
    <fieldset>
      <legend>Idiomas y nivel (opcional)</legend>
      <p>Nivel según el Marco Común Europeo, de A1 a C2.</p>
      <div className="skills-grid">
        {catalogs.languages.map((name) => {
          const selected = value.find((language) => language.name === name);
          return (
            <div className="skill-option" key={name}>
              <label>
                <input
                  type="checkbox"
                  checked={!!selected}
                  onChange={(event) =>
                    onChange(
                      event.target.checked
                        ? [...value, { name, level: "A1" }]
                        : value.filter((language) => language.name !== name),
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
                      value.map((language) =>
                        language.name === name
                          ? {
                              ...language,
                              level: event.target.value as Language["level"],
                            }
                          : language,
                      ),
                    )
                  }
                >
                  {catalogs.languageLevels.map((level) => (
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
