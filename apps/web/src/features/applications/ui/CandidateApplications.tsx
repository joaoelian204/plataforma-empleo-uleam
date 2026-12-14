import { Link } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Status } from "../../../shared/ui/Status";
import { formatDate, formatDateTime } from "../../../shared/ui/format";
import { useEditor } from "../../../shared/ui/useEditor";
import { Feedback } from "../../../shared/ui/Feedback";
import { Field } from "../../../shared/ui/Field";
import type { Application, ApplicationStatus } from "../domain/application";
import { ReviewRequestForm } from "./HumanReview";
import { InterviewPanel } from "./InterviewPanel";

const stages: ApplicationStatus[] = [
  "submitted",
  "in_review",
  "shortlisted",
  "interview",
  "evaluation",
  "offer",
  "hired",
];
const responseLabels = {
  accepted: "Aceptar entrevista",
  proposed: "Proponer otro horario",
  declined: "Rechazar entrevista",
} as const;
type InterviewResponse = keyof typeof responseLabels;

function downloadInterviewCalendar(application: Application, title: string) {
  const start = new Date(application.interviewAt);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const toCalendarDate = (date: Date) =>
    date
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");
  const escape = (value: string) =>
    value
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  const contents = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ULEAM Emplea//Entrevista//ES",
    "BEGIN:VEVENT",
    `UID:${application.id}@uleam-emplea.local`,
    `DTSTAMP:${toCalendarDate(new Date())}`,
    `DTSTART:${toCalendarDate(start)}`,
    `DTEND:${toCalendarDate(end)}`,
    `SUMMARY:${escape(`Entrevista: ${title}`)}`,
    `LOCATION:${escape(application.interviewPlace)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(
    new Blob([contents], { type: "text/calendar;charset=utf-8" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "entrevista-uleam.ics";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ApplicationStages({ status }: { status: ApplicationStatus }) {
  const current = stages.indexOf(status);
  return (
    <ol className="application-stages" aria-label="Etapas de la postulación">
      {stages.map((stage, index) => (
        <li
          key={stage}
          className={index <= current ? "is-complete" : ""}
          aria-current={index === current ? "step" : undefined}
        >
          <span>{index + 1}</span>
          <small>
            {stage === "submitted"
              ? "Enviada"
              : stage === "in_review"
                ? "Revisión"
                : stage === "shortlisted"
                  ? "Preselección"
                  : stage === "interview"
                    ? "Entrevista"
                    : stage === "evaluation"
                      ? "Evaluación"
                      : stage === "offer"
                        ? "Oferta"
                        : "Contratada"}
          </small>
        </li>
      ))}
    </ol>
  );
}

function InterviewResponseForm({
  application,
  title,
}: {
  application: Application;
  title: string;
}) {
  const { runtime, user } = useWorkspace();
  const editor = useEditor({
    response: "accepted" as InterviewResponse,
    proposedAt: "",
    reason: "",
  });
  if (application.interviewResponse !== "pending")
    return (
      <div className="feedback" role="status">
        <p>
          {application.interviewResponse === "accepted"
            ? "Aceptaste la entrevista."
            : application.interviewResponse === "proposed"
              ? `Propusiste otro horario: ${formatDateTime(application.proposedInterviewAt)}.`
              : "Declinó la entrevista."}
        </p>
        {application.interviewResponseReason && (
          <p>Motivo: {application.interviewResponseReason}</p>
        )}
        {application.interviewResponse === "accepted" && (
          <button
            type="button"
            className="secondary"
            onClick={() => downloadInterviewCalendar(application, title)}
          >
            Descargar invitación .ics
          </button>
        )}
        {application.interviewResponse === "proposed" && (
          <p>
            Tu propuesta quedó registrada en el historial y pendiente de
            respuesta de la empresa.
          </p>
        )}
      </div>
    );
  if (application.status !== "interview") return null;

  return (
    <form
      className="interview-response"
      noValidate
      onSubmit={(event) =>
        editor.submit(
          event,
          () =>
            runtime.applications.respondToInterview(
              user!.id,
              application.id,
              editor.value.response,
              {
                proposedAt: editor.value.proposedAt,
                reason: editor.value.reason,
              },
            ),
          editor.value.response === "accepted"
            ? "Aceptaste la entrevista."
            : editor.value.response === "proposed"
              ? "Tu propuesta de horario quedó registrada."
              : "Registraste que declinas la entrevista.",
        )
      }
    >
      <h3>Responder a la entrevista</h3>
      <Field
        name="response"
        label="Tu respuesta"
        options={Object.keys(responseLabels)}
        optionLabel={(value) =>
          responseLabels[value as InterviewResponse] ?? value
        }
        value={editor.value.response}
        onChange={(value) => {
          if (
            value === "accepted" ||
            value === "proposed" ||
            value === "declined"
          )
            editor.set("response", value);
        }}
        errors={editor.errors}
      />
      {editor.value.response === "proposed" && (
        <Field
          name="proposedAt"
          label="Fecha y hora que propones"
          type="datetime-local"
          required
          value={editor.value.proposedAt}
          onChange={(value) => editor.set("proposedAt", String(value))}
          errors={editor.errors}
        />
      )}
      {editor.value.response !== "accepted" && (
        <Field
          name="reason"
          label="Motivo"
          type="textarea"
          required
          hint="Explica el motivo en 10 a 500 caracteres."
          value={editor.value.reason}
          onChange={(value) => editor.set("reason", String(value))}
          errors={editor.errors}
        />
      )}
      <Feedback errors={editor.errors} message={editor.message} />
      <button disabled={editor.busy}>Registrar respuesta</button>
    </form>
  );
}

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
        const title = vacancy?.title ?? "Vacante";
        const currentStage = stages.indexOf(application.status);
        return (
          <article
            className="vacancy-row application-card"
            key={application.id}
          >
            <div className="row-heading">
              <h2>{title}</h2>
              <Status value={application.status} />
            </div>
            <p>Postulación enviada el {formatDate(application.createdAt)}</p>
            {currentStage >= 0 ? (
              <ApplicationStages status={application.status} />
            ) : (
              <p>
                Estado final:{" "}
                {application.status === "withdrawn"
                  ? "Retiraste la postulación."
                  : "La empresa cerró este proceso."}
              </p>
            )}
            {application.status === "interview" && (
              <div className="feedback interview-notice" role="status">
                <strong>Aviso de entrevista</strong>
                <p>
                  {formatDateTime(application.interviewAt)} ·{" "}
                  {application.interviewPlace}
                </p>
                {application.interviewResponse === "pending" && (
                  <p>Indica si aceptas, propones otro horario o declinas.</p>
                )}
              </div>
            )}
            {application.rejectionReason && (
              <p>Motivo informado: {application.rejectionReason}</p>
            )}
            {application.note && <p>Mensaje del proceso: {application.note}</p>}
            <details className="application-detail">
              <summary>Ver detalle e historial del proceso</summary>
              {vacancy && (
                <p>
                  Empresa:{" "}
                  {state.companies.find(
                    (company) => company.id === vacancy.companyId,
                  )?.name ?? "Empresa verificada"}
                </p>
              )}
              {application.interviewAt && (
                <p>
                  Entrevista: {formatDateTime(application.interviewAt)} ·{" "}
                  {application.interviewPlace}
                </p>
              )}
              <InterviewResponseForm application={application} title={title} />
              <h3>Historial y notificaciones</h3>
              <ol>
                {application.history.map((item, index) => (
                  <li key={`${item.at}-${index}`}>
                    <Status value={item.status} /> {formatDate(item.at)}
                    {item.note && ` · ${item.note}`}
                  </li>
                ))}
              </ol>
              <ReviewRequestForm application={application} />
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
                      "¿Retirar la postulación? Esto es distinto de declinar una entrevista y no podrás volver a postular a esta vacante.",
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
