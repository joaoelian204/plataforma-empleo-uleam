import { Link, useNavigate, useParams } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { SkillsEditor } from "../../../shared/ui/SkillsEditor";
import { useEditor } from "../../../shared/ui/useEditor";
import { demoConfig } from "../../../data/catalogs";
import { emptyVacancy, vacancyFields } from "./vacancy-form";

export function VacancyForm() {
  const { runtime, user, state } = useWorkspace();
  const navigate = useNavigate();
  const { id } = useParams();
  const current = state.vacancies.find((item) => item.id === id);
  const editor = useEditor(
    current
      ? {
          ...current,
          salaryMin: String(current.salaryMin),
          salaryMax: String(current.salaryMax),
          positions: String(current.positions),
        }
      : emptyVacancy,
  );
  const company = state.companies.find((item) => item.userId === user!.id);
  if (company?.status !== "approved")
    return (
      <section className="panel">
        <h1>Verifica tu empresa primero</h1>
        <p>
          La publicación de vacantes se habilita cuando el administrador aprueba
          los datos y documentos de la empresa.
        </p>
        <Link to="/empresa">Revisar mi empresa</Link>
      </section>
    );
  if (id && (!current || current.companyId !== company.id))
    return <p>No puedes editar esta vacante.</p>;
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>{id ? "Corregir oportunidad" : "Crear una oportunidad"}</h1>
          <p>
            La vacante se enviará al administrador para su revisión antes de
            publicarse.
          </p>
        </div>
      </header>
      <form
        className="panel"
        noValidate
        onSubmit={(event) =>
          editor.submit(event, () => {
            if (id) runtime.vacancies.update(user!.id, id, editor.value);
            else runtime.vacancies.create(user!.id, editor.value);
            navigate("/mis-vacantes");
          })
        }
      >
        <p>
          Para contratos bajo dependencia, el mínimo de demostración es{" "}
          {demoConfig.minimumSalary} USD. Este parámetro no representa una
          consulta legal en tiempo real.
        </p>
        <div className="form-grid">
          {vacancyFields.map((field) => (
            <Field
              key={field.name}
              {...field}
              value={String(
                editor.value[field.name as keyof typeof emptyVacancy],
              )}
              onChange={(v) =>
                editor.set(field.name as keyof typeof emptyVacancy, v as never)
              }
              errors={editor.errors}
            />
          ))}
        </div>
        <SkillsEditor
          value={editor.value.skills}
          onChange={(v) => editor.set("skills", v)}
          error={editor.errors.skills}
        />
        <Feedback errors={editor.errors} message={editor.message} />
        <div className="button-row">
          <button disabled={editor.busy}>Enviar vacante a revisión</button>
          {(!id || current?.status === "draft") && (
            <button
              type="button"
              className="secondary"
              disabled={editor.busy}
              onClick={(event) =>
                editor.submit(
                  event,
                  () => {
                    if (id)
                      runtime.vacancies.update(
                        user!.id,
                        id,
                        editor.value,
                        false,
                      );
                    else runtime.vacancies.create(user!.id, editor.value, false);
                    navigate("/mis-vacantes");
                  },
                  "Borrador guardado.",
                )
              }
            >
              Guardar como borrador
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
