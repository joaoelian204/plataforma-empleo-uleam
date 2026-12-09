import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { DocumentsEditor } from "../../../shared/ui/DocumentsEditor";
import { Status } from "../../../shared/ui/Status";
import { useEditor } from "../../../shared/ui/useEditor";
import {
  clearDraft,
  loadDraft,
  saveDraft,
} from "../../../shared/infrastructure/drafts";
import {
  companyDraftSchema,
  companyFields,
  emptyCompany,
  type CompanyDraft,
} from "./company-form";
import { verificationDeadline } from "../domain/company";
import { formatDate } from "../../../shared/ui/format";

export function CompanyPage() {
  const { state, user, runtime } = useWorkspace();
  const company = state.companies.find((item) => item.userId === user!.id);
  const key = `company.${user!.id}`;
  const editor = useEditor<CompanyDraft>(
    loadDraft(key, companyDraftSchema, company ?? emptyCompany),
  );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Mi empresa</h1>
          <p>
            Completa los datos y adjunta los documentos para solicitar la
            verificación.
          </p>
        </div>
        {company && <Status value={company.status} />}
      </header>
      {company?.status === "pending" && company.submittedAt && (
        <p className="feedback">
          Solicitud enviada el {formatDate(company.submittedAt)}. La
          verificación se resuelve en un máximo de 48 horas laborables (hasta el{" "}
          {formatDate(verificationDeadline(company.submittedAt).toISOString())}
          ). Mientras tanto no puedes publicar vacantes.
        </p>
      )}
      {company?.reviewNote && (
        <p className="feedback">Observación: {company.reviewNote}</p>
      )}
      <form
        className="panel"
        noValidate
        onSubmit={(event) =>
          editor.submit(
            event,
            () => {
              runtime.companies.save(user!.id, editor.value);
              clearDraft(key);
            },
            "Empresa enviada a revisión. El administrador puede aprobarla desde su panel.",
          )
        }
      >
        <div className="form-grid">
          {companyFields.map((field) => (
            <Field
              key={field.name}
              {...field}
              value={String(editor.value[field.name as keyof CompanyDraft])}
              onChange={(v) =>
                editor.set(field.name as keyof CompanyDraft, v as never)
              }
              errors={editor.errors}
            />
          ))}
        </div>
        <DocumentsEditor
          label="RUC, nombramiento y cédula del representante"
          value={editor.value.documents}
          onChange={(v) => editor.set("documents", v)}
          limit={3}
          error={editor.errors.documents}
        />
        <Field
          name="privacy"
          label="Autorizo el tratamiento de los datos y documentos ficticios de la empresa"
          type="checkbox"
          value={editor.value.privacy}
          onChange={(v) => editor.set("privacy", Boolean(v))}
          errors={editor.errors}
        />
        {company?.status === "approved" && (
          <p>
            Al reenviar los datos, la empresa volverá a revisión y sus vacantes
            publicadas quedarán pausadas.
          </p>
        )}
        <Feedback errors={editor.errors} message={editor.message} />
        <div className="button-row">
          <button disabled={editor.busy}>Enviar a verificación</button>
          <button
            className="secondary"
            type="button"
            onClick={(event) =>
              editor.submit(
                event,
                () => saveDraft(key, editor.value),
                "Borrador guardado.",
              )
            }
          >
            Guardar borrador
          </button>
        </div>
      </form>
    </section>
  );
}
