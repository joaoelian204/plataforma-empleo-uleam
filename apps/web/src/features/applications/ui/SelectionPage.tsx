import { useState } from "react";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { ApplicationReview } from "./ApplicationReview";

export function SelectionPage() {
  const { state, user } = useWorkspace();
  const [filter, setFilter] = useState("");
  const company = state.companies.find((item) => item.userId === user!.id);
  const vacancies = state.vacancies.filter(
    (item) => item.companyId === company?.id,
  );
  const applications = state.applications.filter(
    (item) =>
      vacancies.some((vacancy) => vacancy.id === item.vacancyId) &&
      (!filter || item.vacancyId === filter),
  );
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
      {applications.map((application) => (
        <ApplicationReview key={application.id} application={application} />
      ))}
      {!applications.length && (
        <div className="empty">
          <h2>Aún no hay postulaciones</h2>
          <p>Las candidaturas a tus vacantes aparecerán aquí.</p>
        </div>
      )}
    </section>
  );
}
