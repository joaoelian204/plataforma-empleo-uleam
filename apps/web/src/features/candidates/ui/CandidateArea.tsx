import { useState } from "react";
import { Link } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { matchVacancy } from "../../matching/domain/match";
import { formatDateTime } from "../../../shared/ui/format";

export function CandidateArea() {
  const { state, user, runtime, refresh } = useWorkspace();
  const [problem, setProblem] = useState("");
  const profile = state.profiles.find((item) => item.userId === user!.id);
  const views = state.audit.filter(
    (item) =>
      item.action === "Consulta de perfil de candidato" &&
      item.entityId === user!.id,
  );
  const openVacancies = state.vacancies.filter(
    (vacancy) =>
      vacancy.status === "published" &&
      vacancy.opens <= new Date().toISOString().slice(0, 10) &&
      vacancy.closes >= new Date().toISOString().slice(0, 10) &&
      !profile?.hiddenVacancyIds.includes(vacancy.id) &&
      state.companies.some(
        (company) =>
          company.id === vacancy.companyId && company.status === "approved",
      ),
  );
  const suggested = openVacancies
    .map((vacancy) => ({
      vacancy,
      match: profile ? matchVacancy(profile, vacancy) : null,
    }))
    .sort((left, right) => (right.match?.score ?? 0) - (left.match?.score ?? 0))
    .slice(0, 3);
  const required = profile
    ? [
        profile.phone,
        profile.birthDate,
        profile.city,
        profile.career,
        profile.summary.length >= 100,
        profile.skills.length >= 3,
        profile.education.length > 0,
        profile.privacy,
      ]
    : [];
  const progress = required.length
    ? Math.round((required.filter(Boolean).length / required.length) * 100)
    : 0;
  const updatePreference = (
    vacancyId: string,
    preference: "saved" | "hidden",
    enabled: boolean,
  ) => {
    try {
      runtime.profiles.setVacancyPreference(
        user!.id,
        vacancyId,
        preference,
        enabled,
      );
      setProblem("");
      refresh();
    } catch (reason) {
      setProblem(
        reason instanceof Error ? reason.message : "No se pudo actualizar.",
      );
    }
  };

  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Mi área</h1>
          <p>Tu perfil, oportunidades y actividad en ULEAM Emplea.</p>
          <p>
            Perfil, hoja de vida y postulación gratuitos para estudiantes y
            graduados.
          </p>
        </div>
        <Link to="/postulaciones">Ver mis postulaciones</Link>
      </header>
      {problem && (
        <p role="alert" className="feedback error">
          {problem}
        </p>
      )}
      <div className="candidate-overview">
        <article className="panel">
          <h2>Avance de mi perfil</h2>
          {profile ? (
            <>
              <label htmlFor="candidate-profile-progress">
                Campos principales completados: {progress}%
              </label>
              <progress
                id="candidate-profile-progress"
                value={progress}
                max={100}
              />
              <p>
                Indicador de empleabilidad:{" "}
                {progress >= 80 ? "perfil preparado" : "perfil por fortalecer"}
              </p>
              <Link to="/perfil">Completar o actualizar perfil</Link>
            </>
          ) : (
            <>
              <p>
                Completa tu perfil para consultar afinidad y recibir
                sugerencias.
              </p>
              <Link to="/perfil">Crear mi perfil</Link>
            </>
          )}
        </article>
        <article className="panel">
          <h2>Quién vio mi perfil</h2>
          <p>
            {views.length
              ? `${views.length} consulta${views.length === 1 ? "" : "s"} registrada${views.length === 1 ? "" : "s"}.`
              : "Todavía no hay consultas registradas."}
          </p>
          {views.length > 0 && (
            <ul>
              {views.slice(0, 3).map((view) => {
                const company = state.users.find(
                  (item) => item.id === view.actorId,
                );
                return (
                  <li key={view.id}>
                    {company?.name ?? "Empresa verificada"} ·{" "}
                    {formatDateTime(view.at)}
                  </li>
                );
              })}
            </ul>
          )}
        </article>
      </div>

      <section
        className="candidate-section"
        aria-labelledby="suggested-heading"
      >
        <div className="page-heading">
          <div>
            <h2 id="suggested-heading">Ofertas sugeridas</h2>
            <p>
              {profile?.matchingConsent
                ? "La afinidad es una ayuda orientativa, nunca una decisión de selección."
                : "Afinidad desactivada; puedes explorar ofertas sin cálculo de coincidencia."}
            </p>
          </div>
          <Link to="/perfil#matching-consent">
            {profile?.matchingConsent
              ? "Configurar afinidad"
              : "Activar o configurar afinidad"}
          </Link>
        </div>
        {profile?.matchingConsent && suggested.length > 0 && (
          <p className="matching-explanation">
            Criterios: 70 % competencias, 20 % carrera y 10 % ubicación /
            modalidad. No se utilizan atributos protegidos.
          </p>
        )}
        <div className="vacancy-list">
          {suggested.map(({ vacancy, match }) => (
            <article className="vacancy-row" key={vacancy.id}>
              <div className="row-heading">
                <h3>
                  <Link to={`/vacantes/${vacancy.id}`}>{vacancy.title}</Link>
                </h3>
                {match && (
                  <span className="tag">
                    Afinidad asistida: {match.score} %
                  </span>
                )}
              </div>
              {match && <p>{match.explanation}</p>}
              <div className="button-row">
                <Link to={`/vacantes/${vacancy.id}`}>Ver oferta</Link>
                <button
                  type="button"
                  className="secondary"
                  onClick={() =>
                    updatePreference(
                      vacancy.id,
                      "saved",
                      !profile?.savedVacancyIds.includes(vacancy.id),
                    )
                  }
                  disabled={!profile}
                >
                  {profile?.savedVacancyIds.includes(vacancy.id)
                    ? "Quitar de guardadas"
                    : "Guardar vacante"}
                </button>
                {profile && (
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => updatePreference(vacancy.id, "hidden", true)}
                  >
                    Ocultar oferta
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
        {suggested.length === 0 && (
          <div className="empty">
            <p>No hay ofertas abiertas para sugerir en este momento.</p>
            <Link to="/vacantes">Explorar todas las oportunidades</Link>
          </div>
        )}
      </section>

      <div className="candidate-overview">
        <section className="panel">
          <h2>Vacantes guardadas</h2>
          {profile?.savedVacancyIds.length ? (
            <ul className="saved-vacancies">
              {profile.savedVacancyIds.map((id) => {
                const vacancy = state.vacancies.find((item) => item.id === id);
                return vacancy ? (
                  <li key={id}>
                    <Link to={`/vacantes/${id}`}>{vacancy.title}</Link>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => updatePreference(id, "saved", false)}
                    >
                      Quitar
                    </button>
                  </li>
                ) : null;
              })}
            </ul>
          ) : (
            <p>Guarda ofertas sugeridas para volver a ellas rápidamente.</p>
          )}
        </section>
        <section className="panel">
          <h2>Ofertas ocultas</h2>
          {profile?.hiddenVacancyIds.length ? (
            <ul className="saved-vacancies">
              {profile.hiddenVacancyIds.map((id) => {
                const vacancy = state.vacancies.find((item) => item.id === id);
                return vacancy ? (
                  <li key={id}>
                    <span>{vacancy.title}</span>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => updatePreference(id, "hidden", false)}
                    >
                      Deshacer ocultar
                    </button>
                  </li>
                ) : null;
              })}
            </ul>
          ) : (
            <p>Las ofertas que ocultes se pueden recuperar desde aquí.</p>
          )}
        </section>
      </div>
    </section>
  );
}
