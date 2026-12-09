import { useState } from "react";
import { Link } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { catalogs } from "../../../data/catalogs";
import { Field } from "../../../shared/ui/Field";
import { CandidateSummary } from "./CandidateSummary";

/** Directorio de perfiles que los candidatos decidieron hacer visibles (sección 10.6). */
export function TalentPage() {
  const { state, user } = useWorkspace();
  const [career, setCareer] = useState("");
  const [skill, setSkill] = useState("");
  const company = state.companies.find((item) => item.userId === user!.id);
  if (company?.status !== "approved")
    return (
      <section className="empty">
        <h1>Verifica tu empresa primero</h1>
        <p>
          La búsqueda de talento se habilita cuando tu empresa está aprobada.
        </p>
        <Link to="/empresa">Revisar mi empresa</Link>
      </section>
    );
  const profiles = state.profiles.filter(
    (profile) =>
      profile.visible &&
      (!career || profile.career === career) &&
      (!skill || profile.skills.some((item) => item.name === skill)),
  );
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Buscar talento</h1>
          <p>
            Solo aparecen candidatos que autorizaron que su perfil sea visible
            para las empresas. Cada consulta de CV queda registrada.
          </p>
        </div>
      </header>
      <div className="form-grid">
        <Field
          name="career"
          label="Carrera"
          options={catalogs.careers}
          placeholder="Todas las carreras"
          value={career}
          onChange={(v) => setCareer(String(v))}
        />
        <Field
          name="skill"
          label="Competencia"
          options={catalogs.skills}
          placeholder="Todas las competencias"
          value={skill}
          onChange={(v) => setSkill(String(v))}
        />
      </div>
      <p role="status" className="results-count">
        {profiles.length} perfiles visibles
      </p>
      {profiles.map((profile) => {
        const candidate = state.users.find(
          (item) => item.id === profile.userId,
        );
        return (
          candidate && (
            <article className="vacancy-row" key={profile.userId}>
              <h2>{candidate.name}</h2>
              <CandidateSummary candidate={candidate} profile={profile} />
            </article>
          )
        );
      })}
      {!profiles.length && (
        <div className="empty">
          <h2>No hay perfiles visibles con estos criterios</h2>
          <p>Prueba otra carrera o competencia.</p>
        </div>
      )}
    </section>
  );
}
