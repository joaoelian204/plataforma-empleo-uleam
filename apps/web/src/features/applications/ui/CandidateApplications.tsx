import { Link } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Status } from "../../../shared/ui/Status";
import { formatDate, formatDateTime } from "../../../shared/ui/format";
import { useEditor } from "../../../shared/ui/useEditor";
import { Feedback } from "../../../shared/ui/Feedback";
import { ReviewRequestForm } from "./HumanReview";
import { InterviewPanel } from "./InterviewPanel";

export function CandidateApplications() {
  const { state, user, runtime } = useWorkspace();
  const editor = useEditor({});
  const applications = state.applications.filter(
    (item) => item.candidateId === user!.id,
  );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Mis postulaciones</h1>
          <p>Consulta los avances de cada proceso y tus próximos pasos.</p>
        </div>
        <Link to="/vacantes">Buscar oportunidades</Link>
      </header>
      <Feedback errors={editor.errors} message={editor.message} />
      {applications.map((application) => {
        const vacancy = state.vacancies.find(
          (item) => item.id === application.vacancyId,
        );
        return (
          <article className="vacancy-row" key={application.id}>
            <div className="row-heading">
              <h2>{vacancy?.title}</h2>
              <Status value={application.status} />
            </div>
            <p>Postulación enviada el {formatDate(application.createdAt)}</p>
            {application.rejectionReason && (
              <p>Motivo informado: {application.rejectionReason}</p>
            )}
            {application.note && <p>Mensaje del proceso: {application.note}</p>}
            {application.interview ? (
              <InterviewPanel application={application} role="candidate" />
            ) : (
              application.interviewAt && (
                <p>
                  Entrevista: {formatDateTime(application.interviewAt)} ·{" "}
                  {application.interviewPlace}
                </p>
              )
            )}
            <details>
              <summary>Historial del proceso</summary>
              <ol>
                {application.history.map((item, index) => (
                  <li key={index}>
                    <Status value={item.status} /> {formatDate(item.at)}
                    {item.note && ` · ${item.note}`}
                  </li>
                ))}
              </ol>
            </details>
            {application.status === "hired" && (
              <div className="feedback success">
                <p>
                  Inicio: {formatDate(application.startDate)}.{" "}
                  {application.confirmed
                    ? "Contratación confirmada."
                    : "Confirma tu contratación para cerrar el seguimiento."}
                </p>
                {!application.confirmed && (
                  <button
                    onClick={(event) =>
                      editor.submit(
                        event,
                        () =>
                          runtime.applications.confirmHire(
                            user!.id,
                            application.id,
                          ),
                        "Contratación confirmada.",
                      )
                    }
                  >
                    Confirmar contratación
                  </button>
                )}
              </div>
            )}
            {!["hired", "withdrawn", "rejected"].includes(
              application.status,
            ) && (
              <button
                className="text-button"
                onClick={(event) => {
                  if (
                    window.confirm(
                      "¿Retirar la postulación? En esta demostración no podrás volver a postular a la misma vacante.",
                    )
                  )
                    void editor.submit(
                      event,
                      () =>
                        runtime.applications.withdraw(user!.id, application.id),
                      "Postulación retirada.",
                    );
                }}
              >
                Retirar postulación
              </button>
            )}
            <ReviewRequestForm application={application} />
          </article>
        );
      })}
      {!applications.length && (
        <div className="empty">
          <h2>Tu siguiente oportunidad está por llegar</h2>
          <p>Cuando postules a una vacante podrás seguir su avance aquí.</p>
          <Link to="/vacantes">Explorar vacantes</Link>
        </div>
      )}
    </section>
  );
}
