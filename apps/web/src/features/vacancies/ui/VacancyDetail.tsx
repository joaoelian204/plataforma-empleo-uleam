import { Link, useParams } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { Field } from "../../../shared/ui/Field";
import { Feedback } from "../../../shared/ui/Feedback";
import { Status } from "../../../shared/ui/Status";
import { formatDate, formatMoney } from "../../../shared/ui/format";
import { useEditor } from "../../../shared/ui/useEditor";
import { matchSkills } from "../../matching/domain/match";
import { effectiveStatus } from "../domain/vacancy";

export function VacancyDetail() {
  const { id } = useParams();
  const { state, user, runtime } = useWorkspace();
  const editor = useEditor({ consent: false, coverLetter: "" });
  const vacancy = state.vacancies.find((item) => item.id === id);
  const company = state.companies.find(
    (item) => item.id === vacancy?.companyId,
  );
  const canSee =
    vacancy &&
    (vacancy.status === "published" ||
      user?.role === "admin" ||
      company?.userId === user?.id);
  if (!vacancy || !canSee)
    return (
      <section className="empty">
        <h1>Oportunidad no disponible</h1>
        <Link to="/vacantes">Volver a oportunidades</Link>
      </section>
    );
  const profile = state.profiles.find((item) => item.userId === user?.id);
  const match = profile ? matchSkills(profile, vacancy.skills) : null;
  const application = state.applications.find(
    (item) => item.candidateId === user?.id && item.vacancyId === id,
  );
  return (
    <section>
      <Link to="/vacantes">Volver a oportunidades</Link>
      <header className="page-heading">
        <div>
          <h1>{vacancy.title}</h1>
          <p>
            {company?.name} · {vacancy.city}
          </p>
        </div>
        <Status
          value={effectiveStatus(
            vacancy,
            new Date().toISOString().slice(0, 10),
          )}
        />
      </header>
      <div className="detail-layout">
        <div className="panel">
          <h2>Acerca de esta oportunidad</h2>
          <p className="preserve">{vacancy.description}</p>
          <h2>Competencias requeridas</h2>
          <ul>
            {vacancy.skills.map((skill) => (
              <li key={skill.name}>
                {skill.name} · {skill.level}
              </li>
            ))}
          </ul>
          <h2>Condiciones</h2>
          <dl className="facts">
            <dt>Remuneración</dt>
            <dd>
              {formatMoney(vacancy.salaryMin)} –{" "}
              {formatMoney(vacancy.salaryMax)}
            </dd>
            <dt>Modalidad</dt>
            <dd>{vacancy.modality}</dd>
            <dt>Contrato</dt>
            <dd>{vacancy.contract}</dd>
            <dt>Jornada</dt>
            <dd>{vacancy.workday}</dd>
            <dt>Experiencia mínima</dt>
            <dd>{vacancy.experience}</dd>
            {vacancy.benefits && (
              <>
                <dt>Beneficios</dt>
                <dd className="preserve">{vacancy.benefits}</dd>
              </>
            )}
            <dt>Carrera</dt>
            <dd>{vacancy.career}</dd>
            <dt>Plazas</dt>
            <dd>{vacancy.positions}</dd>
            <dt>Cierre</dt>
            <dd>{formatDate(vacancy.closes)}</dd>
          </dl>
        </div>
        <aside className="panel">
          <h2>Tu postulación</h2>
          {!user ? (
            <>
              <p>Inicia sesión para compartir tu perfil con la empresa.</p>
              <Link className="button" to="/acceso">
                Iniciar sesión
              </Link>
            </>
          ) : user.role !== "candidate" ? (
            <p>Esta acción está disponible para candidatos.</p>
          ) : application ? (
            <>
              <Status value={application.status} />
              <p>Tu postulación ya está registrada.</p>
              <Link to="/postulaciones">Ver seguimiento</Link>
            </>
          ) : !profile ? (
            <>
              <p>Completa tu perfil antes de postular.</p>
              <Link to="/perfil">Completar perfil</Link>
            </>
          ) : (
            <form
              noValidate
              onSubmit={(event) =>
                editor.submit(
                  event,
                  () =>
                    runtime.applications.apply(
                      user.id,
                      vacancy.id,
                      editor.value.consent,
                      editor.value.coverLetter,
                    ),
                  "Postulación enviada.",
                )
              }
            >
              <Field
                name="coverLetter"
                label="Carta de presentación"
                type="textarea"
                hint="Opcional. Hasta 1500 caracteres."
                value={editor.value.coverLetter}
                onChange={(v) => editor.set("coverLetter", String(v))}
                errors={editor.errors}
              />
              <Field
                name="consent"
                type="checkbox"
                label="Autorizo compartir mi perfil y CV con esta empresa para esta postulación"
                value={editor.value.consent}
                onChange={(v) => editor.set("consent", Boolean(v))}
                errors={editor.errors}
              />
              <Feedback errors={editor.errors} message={editor.message} />
              <button disabled={editor.busy}>Postular a esta vacante</button>
            </form>
          )}
          {match && (
            <div className="match">
              <h2>Compatibilidad por competencias: {match.score}%</h2>
              <p>Coinciden: {match.matched.join(", ") || "Ninguna todavía"}.</p>
              <p>
                Por fortalecer:{" "}
                {match.missing.join(", ") || "Cumples los niveles solicitados"}.
              </p>
              <small>
                {match.explanation} Si no estás de acuerdo, puedes solicitar
                revisión humana desde «Mis postulaciones».
              </small>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
