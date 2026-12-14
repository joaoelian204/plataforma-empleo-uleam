import { Link } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { interviewStatusLabels } from "../../applications/domain/interview";
import { formatDateTime } from "../../../shared/ui/format";
import { Status } from "../../../shared/ui/Status";
import { companyHomeSummary } from "./company-home";

export function CompanyHome() {
  const { state, user, runtime } = useWorkspace();
  const company = state.companies.find((item) => item.userId === user!.id);
  const approved = company?.status === "approved";
  const summary = companyHomeSummary({
    companyId: company?.id ?? "",
    vacancies: state.vacancies,
    applications: state.applications,
    now: runtime.now(),
  });
  const reschedule = summary.rescheduleRequests;
  return (
    <>
      <div className="welcome-panel">
        <h2>
          {approved
            ? "Conecta tu equipo con nuevo talento."
            : "Verifica tu empresa para empezar."}
        </h2>
        <p>
          Registra tu organización, publica una oportunidad y acompaña a los
          candidatos durante el proceso de selección.
        </p>
        {company && (
          <p>
            Estado de verificación: <Status value={company.status} />
          </p>
        )}
        <div className="button-row">
          <Link className="button" to={approved ? "/vacantes/nueva" : "/empresa"}>
            {approved ? "Crear vacante" : "Completar empresa"}
          </Link>
          <Link to="/seleccion">Ver postulaciones</Link>
        </div>
      </div>
      <section aria-labelledby="company-summary">
        <h2 id="company-summary">Resumen</h2>
        <dl className="metrics">
          <div>
            <dt>Vacantes publicadas</dt>
            <dd>{summary.published}</dd>
          </div>
          <div>
            <dt>Postulaciones nuevas</dt>
            <dd>{summary.newApplications}</dd>
          </div>
          <div>
            <dt>En proceso</dt>
            <dd>{summary.inProcess}</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="company-interviews">
        <h2 id="company-interviews">Próximas entrevistas</h2>
        {reschedule > 0 && (
          <p className="feedback" role="status">
            Tienes {reschedule}{" "}
            {reschedule === 1
              ? "propuesta de nuevo horario"
              : "propuestas de nuevo horario"}{" "}
            por revisar. <Link to="/seleccion">Revisar en selección</Link>
          </p>
        )}
        {summary.upcoming.length === 0 ? (
          <p>No tienes entrevistas programadas.</p>
        ) : (
          <ol className="next-steps">
            {summary.upcoming.map((item) => {
              const candidate = state.users.find(
                (entry) => entry.id === item.application.candidateId,
              );
              return (
                <li key={item.application.id}>
                  <Link to="/seleccion">
                    {formatDateTime(item.at)} · {candidate?.name ?? "Candidato"}
                  </Link>
                  <span>
                    {item.vacancy.title} · {interviewStatusLabels[item.status]}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </>
  );
}
