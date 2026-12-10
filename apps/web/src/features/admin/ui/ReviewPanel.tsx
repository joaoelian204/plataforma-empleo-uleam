import { useWorkspace } from "../../../app/WorkspaceProvider";
import { useEditor } from "../../../shared/ui/useEditor";
import { Field } from "../../../shared/ui/Field";
import { Status } from "../../../shared/ui/Status";
import { Feedback } from "../../../shared/ui/Feedback";
import {
  verificationDeadline,
  type Company,
} from "../../companies/domain/company";
import { formatDate } from "../../../shared/ui/format";
import type { Vacancy } from "../../vacancies/domain/vacancy";

export function CompanyReview({ company }: { company: Company }) {
  const { user, runtime } = useWorkspace();
  const editor = useEditor({ note: "" });
  const deadline =
    company.status === "pending" && company.submittedAt
      ? verificationDeadline(company.submittedAt)
      : null;
  return (
    <article className="vacancy-row">
      <div className="row-heading">
        <h2>{company.name}</h2>
        <Status value={company.status} />
      </div>
      <p>
        {company.ruc} · {company.city} · {company.sector}
      </p>
      {deadline && (
        <p className={deadline < new Date() ? "field-error" : ""}>
          Enviada el {formatDate(company.submittedAt)} · plazo de 48 h
          laborables hasta el {formatDate(deadline.toISOString())}
          {deadline < new Date() && " · fuera de plazo"}
        </p>
      )}
      <p>{company.description}</p>
      <details>
        <summary>Datos y documentos de verificación</summary>
        <p>
          {company.representative} · {company.email} · {company.phone}
        </p>
        {company.representativeRole && (
          <p>
            Representante legal: {company.representative} ·{" "}
            {company.representativeRole} · {company.representativeEmail} ·{" "}
            {company.representativePhone}
          </p>
        )}
        <p>{company.address}</p>
        <ul>
          {company.documents.map((file) => (
            <li key={file.id}>
              <a href={file.data} download={file.name}>
                {file.name}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <Field
        name="note"
        label={`Motivo de revisión de ${company.name}`}
        value={editor.value.note}
        onChange={(v) => editor.set("note", String(v))}
        hint="Obligatorio para observar, rechazar o suspender."
        errors={editor.errors}
      />
      <Feedback errors={editor.errors} message={editor.message} />
      <div className="button-row">
        {(["approved", "observed", "rejected", "suspended"] as const).map(
          (status) => (
            <button
              key={status}
              className={status === "approved" ? "" : "secondary"}
              disabled={company.status === status || editor.busy}
              onClick={(event) =>
                editor.submit(
                  event,
                  () =>
                    runtime.companies.review(
                      user!.id,
                      company.id,
                      status,
                      editor.value.note,
                    ),
                  "Revisión registrada.",
                )
              }
            >
              {
                {
                  approved: "Aprobar empresa",
                  observed: "Solicitar corrección",
                  rejected: "Rechazar empresa",
                  suspended: "Suspender empresa",
                }[status]
              }
            </button>
          ),
        )}
      </div>
    </article>
  );
}

export function VacancyReview({ vacancy }: { vacancy: Vacancy }) {
  const { user, runtime, state } = useWorkspace();
  const editor = useEditor({ note: "" });
  return (
    <article className="vacancy-row">
      <div className="row-heading">
        <h2>{vacancy.title}</h2>
        <Status value={vacancy.status} />
      </div>
      <p>
        {
          state.companies.find((company) => company.id === vacancy.companyId)
            ?.name
        }
      </p>
      <p>{vacancy.description}</p>
      <p>
        {vacancy.salaryMin}–{vacancy.salaryMax} USD · {vacancy.contract} ·{" "}
        {vacancy.modality}
      </p>
      <Field
        name="note"
        label={`Observaciones de ${vacancy.title}`}
        value={editor.value.note}
        onChange={(v) => editor.set("note", String(v))}
        hint="Obligatorio para solicitar corrección."
        errors={editor.errors}
      />
      <Feedback errors={editor.errors} message={editor.message} />
      <div className="button-row">
        <button
          onClick={(event) =>
            editor.submit(
              event,
              () =>
                runtime.vacancies.review(
                  user!.id,
                  vacancy.id,
                  "published",
                  editor.value.note,
                ),
              "Vacante publicada.",
            )
          }
        >
          Publicar vacante
        </button>
        <button
          className="secondary"
          onClick={(event) =>
            editor.submit(
              event,
              () =>
                runtime.vacancies.review(
                  user!.id,
                  vacancy.id,
                  "observed",
                  editor.value.note,
                ),
              "Observación registrada.",
            )
          }
        >
          Solicitar corrección
        </button>
      </div>
    </article>
  );
}
