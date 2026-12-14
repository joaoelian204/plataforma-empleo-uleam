import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { catalogs } from "../../../data/catalogs";
import { Field } from "../../../shared/ui/Field";
import { formatMoney, formatDate } from "../../../shared/ui/format";

export function VacanciesPage() {
  const { state, user, runtime, refresh } = useWorkspace();
  const profile =
    user?.role === "candidate"
      ? state.profiles.find((item) => item.userId === user.id)
      : undefined;
  const [params] = useSearchParams();
  const [search, setSearch] = useState(() => params.get("q") ?? "");
  const [city, setCity] = useState("");
  const [modality, setModality] = useState("");
  const [career, setCareer] = useState("");
  const [preferenceError, setPreferenceError] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const vacancies = state.vacancies
    .filter(
      (item) =>
        item.status === "published" &&
        item.opens <= today &&
        item.closes >= today &&
        state.companies.some(
          (company) =>
            company.id === item.companyId && company.status === "approved",
        ),
    )
    .filter(
      (item) =>
        (!city || item.city === city) &&
        (!modality || item.modality === modality) &&
        (!career || item.career === career) &&
        `${item.title} ${item.description}`
          .toLocaleLowerCase("es")
          .includes(search.trim().toLocaleLowerCase("es")),
    );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Oportunidades para tu siguiente paso</h1>
          <p>Encuentra un lugar para poner en práctica lo que sabes.</p>
        </div>
      </header>
      {profile && (
        <p role="status" className="results-count">
          Usa «Guardar vacante» para añadir oportunidades a Mi área.
        </p>
      )}
      {preferenceError && (
        <p role="alert" className="feedback error">
          {preferenceError}
        </p>
      )}
      <div className="search-bar">
        <Field
          name="search"
          label="Buscar oportunidades"
          type="search"
          hint="Busca por cargo o palabra clave"
          value={search}
          onChange={(v) => setSearch(String(v))}
        />
      </div>
      <div className="catalog-layout">
        <aside className="filter-panel">
          <h2>Filtrar resultados</h2>
          <Field
            name="city"
            label="Cantón"
            options={catalogs.cities}
            value={city}
            onChange={(v) => setCity(String(v))}
          />
          <Field
            name="modality"
            label="Modalidad"
            options={catalogs.modalities}
            value={modality}
            onChange={(v) => setModality(String(v))}
          />
          <Field
            name="career"
            label="Carrera"
            options={catalogs.careers}
            value={career}
            onChange={(v) => setCareer(String(v))}
          />
          <button
            className="text-button"
            onClick={() => {
              setCity("");
              setCareer("");
              setModality("");
              setSearch("");
            }}
          >
            Limpiar filtros
          </button>
        </aside>
        <div>
          <p role="status" className="results-count">
            {vacancies.length} oportunidades disponibles
          </p>
          <div className="vacancy-list">
            {vacancies.map((vacancy) => (
              <article className="vacancy-row" key={vacancy.id}>
                <div className="row-heading">
                  <h2>
                    <Link to={`/vacantes/${vacancy.id}`}>{vacancy.title}</Link>
                  </h2>
                  <span className="tag">{vacancy.modality}</span>
                </div>
                <p className="muted">
                  {
                    state.companies.find(
                      (company) => company.id === vacancy.companyId,
                    )?.name
                  }{" "}
                  · {vacancy.city}
                </p>
                <p>{vacancy.description}</p>
                <div className="row-footer">
                  <strong>
                    {formatMoney(vacancy.salaryMin)} –{" "}
                    {formatMoney(vacancy.salaryMax)}
                  </strong>
                  <span>Cierra el {formatDate(vacancy.closes)}</span>
                  <Link to={`/vacantes/${vacancy.id}`}>Ver oportunidad</Link>
                  {user?.role === "candidate" && (
                    <button
                      type="button"
                      className="secondary"
                      disabled={!profile}
                      onClick={() => {
                        try {
                          runtime.profiles.setVacancyPreference(
                            user.id,
                            vacancy.id,
                            "saved",
                            !profile?.savedVacancyIds.includes(vacancy.id),
                          );
                          setPreferenceError("");
                          refresh();
                        } catch (reason) {
                          setPreferenceError(
                            reason instanceof Error
                              ? reason.message
                              : "No se pudo guardar la vacante.",
                          );
                        }
                      }}
                    >
                      {profile?.savedVacancyIds.includes(vacancy.id)
                        ? "Quitar de guardadas"
                        : "Guardar vacante"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
          {vacancies.length === 0 && (
            <div className="empty">
              <h2>No encontramos coincidencias</h2>
              <p>Prueba otra palabra o elimina alguno de los filtros.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
