import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Status } from "../../../shared/ui/Status";
import { formatDate, formatDateTime } from "../../../shared/ui/format";
import { matchSkills } from "../../matching/domain/match";
import type { Application } from "../domain/application";
import { interviewDisplayStatus } from "../domain/interview";

function interviewCell(application: Application) {
  const { interview } = application;
  if (interview) {
    return `${formatDateTime(interview.at)} · ${interviewDisplayStatus(application.status, interview).label}`;
  }
  return application.interviewAt
    ? formatDateTime(application.interviewAt)
    : "—";
}

export function ApplicantsTable({
  applications,
  onOpen,
}: {
  applications: Application[];
  onOpen(id: string): void;
}) {
  const { state } = useWorkspace();
  const rows = [...applications].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  return (
    <div
      className="table-scroll"
      role="region"
      aria-label="Tabla de postulantes, desplazable horizontalmente"
      tabIndex={0}
    >
      <table className="data-table">
        <caption>Postulantes a tus vacantes</caption>
        <thead>
          <tr>
            <th scope="col">Candidato</th>
            <th scope="col">Vacante</th>
            <th scope="col">Estado</th>
            <th scope="col">Compatibilidad</th>
            <th scope="col">Entrevista</th>
            <th scope="col">Postulación</th>
            <th scope="col">
              <span className="visually-hidden">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((application) => {
            const candidate = state.users.find(
              (item) => item.id === application.candidateId,
            );
            const profile = state.profiles.find(
              (item) => item.userId === application.candidateId,
            );
            const vacancy = state.vacancies.find(
              (item) => item.id === application.vacancyId,
            );
            const candidateName = candidate?.name ?? "Candidato no disponible";
            const vacancyTitle = vacancy?.title ?? "Vacante no disponible";
            const match =
              profile && vacancy ? matchSkills(profile, vacancy.skills) : null;
            return (
              <tr key={application.id}>
                <th scope="row">{candidateName}</th>
                <td>{vacancyTitle}</td>
                <td>
                  <Status value={application.status} />
                </td>
                <td>{match ? `${match.score}%` : "—"}</td>
                <td>{interviewCell(application)}</td>
                <td>{formatDate(application.createdAt)}</td>
                <td>
                  <button
                    type="button"
                    className="button secondary"
                    data-application={application.id}
                    onClick={() => onOpen(application.id)}
                  >
                    Ver ficha
                    <span className="visually-hidden">
                      {" "}
                      de {candidateName}
                    </span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
