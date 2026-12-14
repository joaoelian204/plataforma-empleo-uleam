import { useRef, useState } from "react";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { statusLabels } from "../../../shared/ui/Status";
import { applicationStatus } from "../domain/application";
import { ApplicantsTable } from "./ApplicantsTable";
import { ApplicationReview } from "./ApplicationReview";

export function SelectionPage() {
  const { state, user } = useWorkspace();
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const fichaRef = useRef<HTMLDivElement>(null);
  const company = state.companies.find((item) => item.userId === user!.id);
  const vacancies = state.vacancies.filter(
    (item) => item.companyId === company?.id,
  );
  const own = state.applications.filter((item) =>
    vacancies.some((vacancy) => vacancy.id === item.vacancyId),
  );
  const applications = own.filter(
    (item) =>
      (!filter || item.vacancyId === filter) &&
      (!statusFilter || item.status === statusFilter),
  );
  const opened = own.find((item) => item.id === openId);

  const open = (id: string) => {
    setOpenId(id);
    requestAnimationFrame(() => fichaRef.current?.focus());
  };
  const close = () => {
    const id = openId;
    setOpenId(null);
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(`button[data-application="${id}"]`)
        ?.focus(),
    );
  };

  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Proceso de selección</h1>
          <p>
            Revisa perfiles y registra cada avance. Las decisiones siempre son
            humanas.
          </p>
        </div>
      </header>
      {opened ? (
        <div
          ref={fichaRef}
          className="ficha"
          role="region"
          aria-label="Ficha del postulante"
          tabIndex={-1}
        >
          <button type="button" className="secondary" onClick={close}>
            Volver a la tabla
          </button>
          <ApplicationReview application={opened} />
        </div>
      ) : (
        <>
          <div className="filters">
            <div className="field">
              <label htmlFor="vacancy-filter">Filtrar por vacante</label>
              <select
                id="vacancy-filter"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="">Todas las vacantes</option>
                {vacancies.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="status-filter">Filtrar por estado</label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="">Todos los estados</option>
                {applicationStatus.options.map((value) => (
                  <option key={value} value={value}>
                    {statusLabels[value]}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {applications.length > 0 && (
            <ApplicantsTable applications={applications} onOpen={open} />
          )}
          {!own.length && (
            <div className="empty">
              <h2>Aún no hay postulaciones</h2>
              <p>Las candidaturas a tus vacantes aparecerán aquí.</p>
            </div>
          )}
          {own.length > 0 && !applications.length && (
            <p role="status">Ningún postulante coincide con los filtros.</p>
          )}
        </>
      )}
    </section>
  );
}
