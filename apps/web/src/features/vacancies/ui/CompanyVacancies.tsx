import { Link } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { useEditor } from "../../../shared/ui/useEditor";
import { Feedback } from "../../../shared/ui/Feedback";
import { Status } from "../../../shared/ui/Status";
import { effectiveStatus } from "../domain/vacancy";

export function CompanyVacancies() {
  const { state, user, runtime } = useWorkspace();
  const editor = useEditor({});
  const company = state.companies.find((item) => item.userId === user!.id);
  const today = new Date().toISOString().slice(0, 10);
  const vacancies = state.vacancies.filter(
    (item) => item.companyId === company?.id,
  );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Mis vacantes</h1>
          <p>Publica oportunidades y acompaña su proceso de revisión.</p>
        </div>
        <Link className="button" to="/vacantes/nueva">
          Crear vacante
        </Link>
      </header>
      <Feedback errors={editor.errors} message={editor.message} />
      {vacancies.map((vacancy) => (
        <article className="vacancy-row" key={vacancy.id}>
          <div className="row-heading">
            <h2>{vacancy.title}</h2>
            <Status value={effectiveStatus(vacancy, today)} />
          </div>
          <p>
            {vacancy.city} · {vacancy.modality} ·{" "}
            {
              state.applications.filter((item) => item.vacancyId === vacancy.id)
                .length
            }{" "}
            postulaciones
          </p>
          {vacancy.reviewNote && <p>Observación: {vacancy.reviewNote}</p>}
          <div className="button-row">
            <Link to={`/vacantes/${vacancy.id}`}>Ver detalle</Link>
            <Link to="/seleccion">Gestionar candidatos</Link>
            {["draft", "observed", "in_review", "paused"].includes(
              vacancy.status,
            ) && (
              <Link to={`/vacantes/${vacancy.id}/editar`}>
                {vacancy.status === "draft"
                  ? "Editar borrador"
                  : "Corregir vacante"}
              </Link>
            )}
            {vacancy.status === "draft" && (
              <button
                onClick={(event) =>
                  editor.submit(
                    event,
                    () => runtime.vacancies.submitDraft(user!.id, vacancy.id),
                    "Vacante enviada a revisión.",
                  )
                }
              >
                Enviar a revisión
              </button>
            )}
            {["published", "paused"].includes(vacancy.status) && (
              <>
                <button
                  className="secondary"
                  onClick={(event) =>
                    editor.submit(event, () =>
                      runtime.vacancies.setStatus(
                        user!.id,
                        vacancy.id,
                        vacancy.status === "published" ? "paused" : "published",
                      ),
                    )
                  }
                >
                  {vacancy.status === "published" ? "Pausar" : "Reanudar"}
                </button>
                <button
                  className="text-button"
                  onClick={(event) => {
                    if (
                      window.confirm(
                        "¿Cerrar esta vacante? Dejará de recibir postulaciones.",
                      )
                    )
                      void editor.submit(event, () =>
                        runtime.vacancies.setStatus(
                          user!.id,
                          vacancy.id,
                          "closed",
                        ),
                      );
                  }}
                >
                  Cerrar vacante
                </button>
              </>
            )}
          </div>
        </article>
      ))}
      {!vacancies.length && (
        <div className="empty">
          <h2>Aún no tienes vacantes</h2>
          <p>Cuando tu empresa esté aprobada podrás crear la primera.</p>
        </div>
      )}
    </section>
  );
}
