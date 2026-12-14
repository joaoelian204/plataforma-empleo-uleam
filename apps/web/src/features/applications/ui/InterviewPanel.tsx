import { useId, useState, type FormEvent } from "react";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { downloadText } from "../../../shared/infrastructure/backup";
import { Feedback } from "../../../shared/ui/Feedback";
import { Field } from "../../../shared/ui/Field";
import { formatDateTime } from "../../../shared/ui/format";
import { useEditor } from "../../../shared/ui/useEditor";
import type { Application } from "../domain/application";
import {
  interviewDisplayStatus,
  interviewIcs,
  type Interview,
} from "../domain/interview";

type Mode = Interview["mode"];
type OpenForm = "propose" | "reschedule" | "cancel" | null;

export const interviewModeLabels: Record<Mode, string> = {
  in_person: "Presencial",
  virtual: "Virtual",
};

export const locationLabel = (mode: Mode) =>
  mode === "virtual" ? "Enlace de la reunión" : "Lugar";

export const locationHint = (mode: Mode) =>
  mode === "virtual"
    ? "Enlace https de la videollamada."
    : "Dirección, edificio y sala.";

/** Selector accesible de modalidad (radios dentro de un fieldset). */
export function InterviewModeChoice({
  value,
  onChange,
}: {
  value: Mode;
  onChange(mode: Mode): void;
}) {
  const name = useId();
  return (
    <fieldset className="field interview-mode">
      <legend>Modalidad</legend>
      <div className="interview-mode-options">
        {(Object.keys(interviewModeLabels) as Mode[]).map((mode) => (
          <label key={mode}>
            <input
              type="radio"
              name={name}
              value={mode}
              checked={value === mode}
              onChange={() => onChange(mode)}
            />
            {interviewModeLabels[mode]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function InterviewPanel({
  application,
  role,
}: {
  application: Application;
  role: "company" | "candidate";
}) {
  const { state, runtime, user } = useWorkspace();
  const headingId = useId();
  const [open, setOpen] = useState<OpenForm>(null);
  const interview = application.interview;
  const editor = useEditor({
    mode: interview?.mode ?? ("in_person" as Mode),
    at: "",
    location: "",
    message: "",
    note: "",
    reason: "",
  });
  if (!interview) return null;
  const active = application.status === "interview";
  const display = interviewDisplayStatus(application.status, interview);
  const vacancy = state.vacancies.find(
    (item) => item.id === application.vacancyId,
  );
  const company = state.companies.find(
    (item) => item.id === vacancy?.companyId,
  );

  function toggle(form: Exclude<OpenForm, null>) {
    editor.setErrors({});
    editor.setMessage("");
    if (form === "reschedule" && interview)
      editor.setValue((current) => ({
        ...current,
        mode: interview.mode,
        at: interview.at,
        location: interview.location,
        message: interview.message,
      }));
    setOpen((current) => (current === form ? null : form));
  }

  function run(event: FormEvent, action: () => unknown, success: string) {
    return editor.submit(
      event,
      () => {
        action();
        setOpen(null);
        editor.setValue((current) => ({ ...current, note: "", reason: "" }));
      },
      success,
    );
  }

  function downloadCalendar() {
    if (!interview) return;
    downloadText(
      interviewIcs({
        title: vacancy?.title ?? "Entrevista",
        company: company?.name ?? "ULEAM Emplea",
        interview,
        uid: application.id,
        now: runtime.now(),
      }),
      "entrevista.ics",
      "text/calendar",
    );
  }

  const value = editor.value;
  const virtual = interview.mode === "virtual";
  return (
    <section className="interview" aria-labelledby={headingId}>
      <div className="row-heading">
        <h3 id={headingId}>Entrevista</h3>
        <span className={`status interview-status-${interview.status}`}>
          {display.label}
        </span>
      </div>
      <dl className="interview-facts">
        <div>
          <dt>Fecha y hora</dt>
          <dd>{formatDateTime(interview.at)}</dd>
        </div>
        <div>
          <dt>Modalidad</dt>
          <dd>{interviewModeLabels[interview.mode]}</dd>
        </div>
        <div>
          <dt>{locationLabel(interview.mode)}</dt>
          <dd>
            {virtual ? (
              <a href={interview.location} target="_blank" rel="noreferrer">
                {interview.location}
              </a>
            ) : (
              interview.location
            )}
          </dd>
        </div>
        {interview.message && (
          <div className="interview-wide">
            <dt>
              {role === "company" ? "Mensaje enviado" : "Mensaje de la empresa"}
            </dt>
            <dd className="preserve">{interview.message}</dd>
          </div>
        )}
      </dl>
      {interview.proposal && (
        <div className="interview-callout">
          <p>
            <strong>Horario propuesto por el candidato:</strong>{" "}
            {formatDateTime(interview.proposal.at)}
          </p>
          {interview.proposal.note && (
            <p className="preserve">{interview.proposal.note}</p>
          )}
        </div>
      )}
      {interview.status === "cancelled" && interview.reason && (
        <p className="interview-callout">
          <strong>Motivo de cancelación:</strong> {interview.reason}
        </p>
      )}

      <div className="button-row interview-actions">
        {active && role === "candidate" && interview.status === "pending" && (
          <>
            <button
              disabled={editor.busy}
              onClick={(event) =>
                run(
                  event,
                  () =>
                    runtime.applications.respondInterview(
                      user!.id,
                      application.id,
                      { action: "accept" },
                    ),
                  "Asistencia confirmada.",
                )
              }
            >
              Confirmar asistencia
            </button>
            <button
              className="secondary"
              aria-expanded={open === "propose"}
              onClick={() => toggle("propose")}
            >
              Proponer otro horario
            </button>
          </>
        )}
        {active && role === "company" && (
          <>
            {interview.status === "reschedule_requested" && (
              <button
                disabled={editor.busy}
                onClick={(event) =>
                  run(
                    event,
                    () =>
                      runtime.applications.manageInterview(
                        user!.id,
                        application.id,
                        { action: "accept_proposal" },
                      ),
                    "Nuevo horario aceptado.",
                  )
                }
              >
                Aceptar horario propuesto
              </button>
            )}
            <button
              className="secondary"
              aria-expanded={open === "reschedule"}
              onClick={() => toggle("reschedule")}
            >
              Reprogramar
            </button>
            {interview.status !== "cancelled" && (
              <button
                className="text-button"
                aria-expanded={open === "cancel"}
                onClick={() => toggle("cancel")}
              >
                Cancelar entrevista
              </button>
            )}
          </>
        )}
        {!display.closed && interview.status !== "cancelled" && (
          <button className="secondary" onClick={downloadCalendar}>
            Añadir a mi calendario
          </button>
        )}
      </div>

      {open === "propose" && (
        <form
          noValidate
          className="interview-form"
          onSubmit={(event) =>
            run(
              event,
              () =>
                runtime.applications.respondInterview(
                  user!.id,
                  application.id,
                  { action: "propose", at: value.at, note: value.note },
                ),
              "Propuesta enviada a la empresa.",
            )
          }
        >
          <div className="form-grid">
            <Field
              name="at"
              label="Nueva fecha y hora"
              type="datetime-local"
              required
              value={value.at}
              onChange={(v) => editor.set("at", String(v))}
              errors={editor.errors}
            />
            <Field
              name="note"
              label="Nota para la empresa"
              type="textarea"
              hint="Opcional. Hasta 500 caracteres."
              value={value.note}
              onChange={(v) => editor.set("note", String(v))}
              errors={editor.errors}
            />
          </div>
          <div className="button-row">
            <button disabled={editor.busy}>Enviar propuesta</button>
            <button
              type="button"
              className="text-button"
              onClick={() => setOpen(null)}
            >
              Descartar
            </button>
          </div>
        </form>
      )}

      {open === "reschedule" && (
        <form
          noValidate
          className="interview-form"
          onSubmit={(event) =>
            run(
              event,
              () =>
                runtime.applications.manageInterview(user!.id, application.id, {
                  action: "reschedule",
                  mode: value.mode,
                  at: value.at,
                  location: value.location,
                  message: value.message,
                }),
              "Entrevista reprogramada.",
            )
          }
        >
          <div className="form-grid">
            <InterviewModeChoice
              value={value.mode}
              onChange={(mode) => editor.set("mode", mode)}
            />
            <Field
              name="at"
              label="Fecha y hora"
              type="datetime-local"
              required
              value={value.at}
              onChange={(v) => editor.set("at", String(v))}
              errors={editor.errors}
            />
            <Field
              name="location"
              label={locationLabel(value.mode)}
              hint={locationHint(value.mode)}
              required
              value={value.location}
              onChange={(v) => editor.set("location", String(v))}
              errors={editor.errors}
            />
            <Field
              name="message"
              label="Mensaje para el candidato"
              type="textarea"
              hint="Opcional. Hasta 500 caracteres."
              value={value.message}
              onChange={(v) => editor.set("message", String(v))}
              errors={editor.errors}
            />
          </div>
          <div className="button-row">
            <button disabled={editor.busy}>Guardar reprogramación</button>
            <button
              type="button"
              className="text-button"
              onClick={() => setOpen(null)}
            >
              Descartar
            </button>
          </div>
        </form>
      )}

      {open === "cancel" && (
        <form
          noValidate
          className="interview-form"
          onSubmit={(event) =>
            run(
              event,
              () =>
                runtime.applications.manageInterview(user!.id, application.id, {
                  action: "cancel",
                  reason: value.reason,
                }),
              "Entrevista cancelada.",
            )
          }
        >
          <Field
            name="reason"
            label="Motivo de cancelación"
            type="textarea"
            required
            hint="Se informa al candidato. Entre 5 y 300 caracteres."
            value={value.reason}
            onChange={(v) => editor.set("reason", String(v))}
            errors={editor.errors}
          />
          <div className="button-row">
            <button disabled={editor.busy}>Confirmar cancelación</button>
            <button
              type="button"
              className="text-button"
              onClick={() => setOpen(null)}
            >
              Descartar
            </button>
          </div>
        </form>
      )}

      <Feedback errors={editor.errors} message={editor.message} />

      {interview.log.length > 0 && (
        <details>
          <summary>Historial de la entrevista</summary>
          <ol>
            {interview.log.map((item, index) => (
              <li key={index}>
                {formatDateTime(item.at)} · {item.text}
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  );
}
