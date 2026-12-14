import { useWorkspace } from "../../../app/WorkspaceProvider";
import { catalogs } from "../../../data/catalogs";
import type { Application, ApplicationStatus } from "../domain/application";
import { transitions } from "../domain/application";
import { Status, statusLabels } from "../../../shared/ui/Status";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { useEditor } from "../../../shared/ui/useEditor";
import { matchSkills } from "../../matching/domain/match";
import { CandidateSummary } from "../../candidates/ui/CandidateSummary";
import { ReviewAnswerForm } from "./HumanReview";
import type { Interview } from "../domain/interview";
import {
  InterviewModeChoice,
  InterviewPanel,
  locationHint,
  locationLabel,
} from "./InterviewPanel";

export function ApplicationReview({
  application,
}: {
  application: Application;
}) {
  const { state, runtime, user } = useWorkspace();
  const editor = useEditor({
    status: "",
    note: "",
    reason: "",
    interviewAt: "",
    interviewPlace: "",
    interviewMode: "in_person" as Interview["mode"],
    interviewMessage: "",
    startDate: "",
  });
  const ratingEditor = useEditor({ rating: String(application.rating ?? "") });
  const candidate = state.users.find(
    (item) => item.id === application.candidateId,
  )!;
  const profile = state.profiles.find((item) => item.userId === candidate.id);
  const vacancy = state.vacancies.find(
    (item) => item.id === application.vacancyId,
  )!;
  const match = profile ? matchSkills(profile, vacancy.skills) : null;
  const allowed = transitions[application.status];
  return (
    <article className="vacancy-row">
      <div className="row-heading">
        <h2>{candidate.name}</h2>
        <Status value={application.status} />
      </div>
      <p>{vacancy.title}</p>
      {application.interviewResponse !== "pending" && (
        <div className="feedback">
          <strong>Respuesta del candidato a la entrevista: </strong>
          {application.interviewResponse === "accepted"
            ? "Aceptada"
            : application.interviewResponse === "proposed"
              ? `Propuso ${application.proposedInterviewAt}`
              : "Declinó la entrevista"}
          {application.interviewResponseReason &&
            ` · Motivo: ${application.interviewResponseReason}`}
        </div>
      )}
      {profile && <CandidateSummary candidate={candidate} profile={profile} />}
      {match && (
        <details>
          <summary>Compatibilidad explicable (apoyo): {match.score}%</summary>
          <p>
            Coinciden: {match.matched.join(", ") || "Ninguna"}. Por fortalecer:{" "}
            {match.missing.join(", ") || "Ninguna"}.
          </p>
          <p>{match.explanation}</p>
        </details>
      )}
      {application.coverLetter && (
        <details>
          <summary>Carta de presentación</summary>
          <p className="preserve">{application.coverLetter}</p>
        </details>
      )}
      <form
        noValidate
        onSubmit={(event) =>
          ratingEditor.submit(
            event,
            () =>
              runtime.applications.rate(
                user!.id,
                application.id,
                ratingEditor.value.rating
                  ? Number(ratingEditor.value.rating)
                  : null,
              ),
            "Calificación guardada.",
          )
        }
      >
        <div className="form-grid">
          <Field
            name="rating"
            label="Calificación del candidato"
            options={["1", "2", "3", "4", "5"]}
            placeholder="Sin calificar"
            hint="Opcional, de 1 a 5. Solo la ve tu equipo."
            value={ratingEditor.value.rating}
            onChange={(v) => ratingEditor.set("rating", String(v))}
            errors={ratingEditor.errors}
          />
        </div>
        <Feedback errors={ratingEditor.errors} message={ratingEditor.message} />
        <button className="secondary" disabled={ratingEditor.busy}>
          Guardar calificación
        </button>
      </form>
      {application.rejectionReason && (
        <p>Motivo de descarte: {application.rejectionReason}</p>
      )}
      {application.interview && (
        <InterviewPanel application={application} role="company" />
      )}
      <ReviewAnswerForm application={application} />
      {allowed.length > 0 && (
        <form
          noValidate
          onSubmit={(event) =>
            editor.submit(
              event,
              () => {
                runtime.applications.advance(
                  user!.id,
                  application.id,
                  editor.value.status as ApplicationStatus,
                  editor.value,
                );
                editor.setValue((current) => ({
                  ...current,
                  status: "",
                  note: "",
                  reason: "",
                }));
              },
              "Estado del proceso actualizado.",
            )
          }
        >
          <div className="form-grid">
            <Field
              name="status"
              label="Próximo estado"
              value={editor.value.status}
              options={allowed}
              optionLabel={(status) => statusLabels[status]}
              placeholder="Selecciona el avance"
              onChange={(v) => editor.set("status", String(v))}
              errors={editor.errors}
            />
            {editor.value.status === "rejected" && (
              <Field
                name="reason"
                label="Motivo de descarte"
                required
                options={catalogs.rejectionReasons}
                value={editor.value.reason}
                onChange={(v) => editor.set("reason", String(v))}
                errors={editor.errors}
                hint="Se informa al candidato."
              />
            )}
            <Field
              name="note"
              label="Mensaje para el candidato"
              type="textarea"
              hint="Opcional. Hasta 2000 caracteres."
              value={editor.value.note}
              onChange={(v) => editor.set("note", String(v))}
              errors={editor.errors}
            />
            {editor.value.status === "interview" && (
              <>
                <Field
                  name="interviewAt"
                  label="Fecha y hora de entrevista"
                  type="datetime-local"
                  required
                  value={editor.value.interviewAt}
                  onChange={(v) => editor.set("interviewAt", String(v))}
                  errors={editor.errors}
                />
                <InterviewModeChoice
                  value={editor.value.interviewMode}
                  onChange={(mode) => editor.set("interviewMode", mode)}
                />
                <Field
                  name="interviewPlace"
                  label={locationLabel(editor.value.interviewMode)}
                  hint={locationHint(editor.value.interviewMode)}
                  required
                  value={editor.value.interviewPlace}
                  onChange={(v) => editor.set("interviewPlace", String(v))}
                  errors={editor.errors}
                />
                <Field
                  name="interviewMessage"
                  label="Mensaje de la invitación"
                  type="textarea"
                  hint="Opcional. Indicaciones para el candidato, hasta 500 caracteres."
                  value={editor.value.interviewMessage}
                  onChange={(v) => editor.set("interviewMessage", String(v))}
                  errors={editor.errors}
                />
              </>
            )}
            {editor.value.status === "hired" && (
              <Field
                name="startDate"
                label="Fecha de inicio de contratación"
                type="date"
                required
                value={editor.value.startDate}
                onChange={(v) => editor.set("startDate", String(v))}
                errors={editor.errors}
              />
            )}
          </div>
          <Feedback errors={editor.errors} message={editor.message} />
          <button disabled={editor.busy || !editor.value.status}>
            Guardar avance
          </button>
        </form>
      )}
      {application.status === "hired" && (
        <p>
          {application.confirmed
            ? "Contratación confirmada por el candidato."
            : "Pendiente de confirmación del candidato."}
        </p>
      )}
    </article>
  );
}
