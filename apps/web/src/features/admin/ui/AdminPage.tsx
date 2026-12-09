import { useState } from "react";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { CompanyReview, VacancyReview } from "./ReviewPanel";
import { formatDateTime } from "../../../shared/ui/format";

export function AdminPage() {
  const { state } = useWorkspace();
  const [tab, setTab] = useState("Empresas");
  const pending = state.vacancies.filter((item) =>
    ["in_review", "observed"].includes(item.status),
  );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Administración</h1>
          <p>
            Verifica organizaciones, modera oportunidades y consulta la
            actividad.
          </p>
        </div>
      </header>
      <dl className="metrics">
        <div>
          <dt>Empresas pendientes</dt>
          <dd>
            {state.companies.filter((item) => item.status === "pending").length}
          </dd>
        </div>
        <div>
          <dt>Vacantes por revisar</dt>
          <dd>{pending.length}</dd>
        </div>
        <div>
          <dt>Postulaciones</dt>
          <dd>{state.applications.length}</dd>
        </div>
        <div>
          <dt>Contrataciones</dt>
          <dd>
            {
              state.applications.filter((item) => item.status === "hired")
                .length
            }
          </dd>
        </div>
      </dl>
      <div className="tabs">
        {["Empresas", "Vacantes", "Actividad"].map((name) => (
          <button
            key={name}
            className={tab === name ? "selected" : "text-button"}
            onClick={() => setTab(name)}
            aria-pressed={tab === name}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === "Empresas" &&
        state.companies.map((company) => (
          <CompanyReview key={company.id} company={company} />
        ))}
      {tab === "Vacantes" &&
        (pending.length ? (
          pending.map((vacancy) => (
            <VacancyReview key={vacancy.id} vacancy={vacancy} />
          ))
        ) : (
          <div className="empty">
            <h2>Todo al día</h2>
            <p>No hay vacantes pendientes de moderación.</p>
          </div>
        ))}
      {tab === "Actividad" && (
        <div className="panel">
          <h2>Bitácora de actividad</h2>
          {!state.audit.length && <p>Aún no se han registrado acciones.</p>}
          <ol className="audit-list">
            {state.audit.slice(0, 100).map((entry) => (
              <li key={entry.id}>
                <strong>{entry.action}</strong>
                <span>
                  {state.users.find((user) => user.id === entry.actorId)?.name}{" "}
                  · {formatDateTime(entry.at)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
