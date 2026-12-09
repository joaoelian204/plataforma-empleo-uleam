import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { useEditor } from "../../../shared/ui/useEditor";
import type { Application } from "../domain/application";

/** Derecho del candidato a pedir que una persona revise su proceso (sección 10.5). */
export function ReviewRequestForm({
  application,
}: {
  application: Application;
}) {
  const { runtime, user } = useWorkspace();
  const editor = useEditor({ reason: "" });
  if (application.reviewRequest)
    return (
      <div className="feedback">
        <p>Solicitaste revisión humana: {application.reviewRequest}</p>
        <p>
          {application.reviewResponse
            ? `Respuesta de la empresa: ${application.reviewResponse}`
            : "La empresa aún no responde tu solicitud."}
        </p>
      </div>
    );
  if (["withdrawn", "hired"].includes(application.status)) return null;
  return (
    <details>
      <summary>Solicitar revisión humana</summary>
      <form
        noValidate
        onSubmit={(event) =>
          editor.submit(
            event,
            () =>
              runtime.applications.requestReview(
                user!.id,
                application.id,
                editor.value.reason,
              ),
            "Solicitud enviada. Una persona de la empresa revisará tu caso.",
          )
        }
      >
        <p>
          Si no estás de acuerdo con una decisión o con la compatibilidad
          calculada, explica tu caso. Ninguna decisión se toma de forma
          automática.
        </p>
        <Field
          name="reason"
          label="Motivo de la solicitud"
          type="textarea"
          required
          hint="Entre 10 y 500 caracteres."
          value={editor.value.reason}
          onChange={(v) => editor.set("reason", String(v))}
          errors={editor.errors}
        />
        <Feedback errors={editor.errors} message={editor.message} />
        <button disabled={editor.busy}>Enviar solicitud</button>
      </form>
    </details>
  );
}

export function ReviewAnswerForm({
  application,
}: {
  application: Application;
}) {
  const { runtime, user } = useWorkspace();
  const editor = useEditor({ response: "", reopen: false });
  if (!application.reviewRequest) return null;
  return (
    <div className="feedback">
      <p>
        <strong>El candidato solicitó revisión humana:</strong>{" "}
        {application.reviewRequest}
      </p>
      {application.reviewResponse ? (
        <p>Respuesta registrada: {application.reviewResponse}</p>
      ) : (
        <form
          noValidate
          onSubmit={(event) =>
            editor.submit(
              event,
              () =>
                runtime.applications.answerReview(
                  user!.id,
                  application.id,
                  editor.value.response,
                  editor.value.reopen,
                ),
              "Respuesta registrada y comunicada al candidato.",
            )
          }
        >
          <Field
            name="response"
            label="Respuesta al candidato"
            type="textarea"
            required
            hint="Entre 10 y 1000 caracteres."
            value={editor.value.response}
            onChange={(v) => editor.set("response", String(v))}
            errors={editor.errors}
          />
          {application.status === "rejected" && (
            <Field
              name="reopen"
              type="checkbox"
              label="Reabrir la postulación y devolverla a revisión"
              value={editor.value.reopen}
              onChange={(v) => editor.set("reopen", Boolean(v))}
            />
          )}
          <Feedback errors={editor.errors} message={editor.message} />
          <button disabled={editor.busy}>Registrar respuesta</button>
        </form>
      )}
    </div>
  );
}
