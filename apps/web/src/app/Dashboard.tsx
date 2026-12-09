import { Link } from "react-router-dom";
import { useWorkspace } from "./WorkspaceProvider";

export function Dashboard() {
  const { user, state } = useWorkspace();
  const profile = state.profiles.find((item) => item.userId === user!.id);
  const company = state.companies.find((item) => item.userId === user!.id);
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Hola, {user!.name.split(" ")[0]}</h1>
          <p>Este es tu espacio en ULEAM Emplea.</p>
        </div>
      </header>
      {user!.role === "candidate" && (
        <>
          <div className="welcome-panel">
            <h2>
              {profile
                ? "Tu perfil ya está listo. Encuentra tu oportunidad."
                : "Comienza por contar lo que sabes hacer."}
            </h2>
            <p>
              Completa tu formación y competencias, descarga tu CV y comparte tu
              perfil con las empresas a las que postules. Estos servicios son
              gratuitos para estudiantes y graduados.
            </p>
            <Link className="button" to={profile ? "/vacantes" : "/perfil"}>
              {profile ? "Explorar oportunidades" : "Completar mi perfil"}
            </Link>
          </div>
          <section className="next-steps">
            <h2>Tu recorrido</h2>
            <ol>
              <li>
                <Link to="/perfil">Perfil y hoja de vida</Link>
                <span>
                  {profile ? "Perfil guardado" : "Pendiente de completar"}
                </span>
              </li>
              <li>
                <Link to="/vacantes">Encuentra una vacante</Link>
                <span>Busca por carrera, modalidad y ubicación</span>
              </li>
              <li>
                <Link to="/postulaciones">Sigue tus postulaciones</Link>
                <span>
                  {
                    state.applications.filter(
                      (item) => item.candidateId === user!.id,
                    ).length
                  }{" "}
                  postulaciones registradas
                </span>
              </li>
            </ol>
          </section>
        </>
      )}
      {user!.role === "company" && (
        <div className="welcome-panel">
          <h2>
            {company?.status === "approved"
              ? "Conecta tu equipo con nuevo talento."
              : "Verifica tu empresa para empezar."}
          </h2>
          <p>
            Registra tu organización, publica una oportunidad y acompaña a los
            candidatos durante el proceso de selección.
          </p>
          <div className="button-row">
            <Link
              className="button"
              to={
                company?.status === "approved" ? "/vacantes/nueva" : "/empresa"
              }
            >
              {company?.status === "approved"
                ? "Crear vacante"
                : "Completar empresa"}
            </Link>
            <Link to="/seleccion">Ver postulaciones</Link>
          </div>
        </div>
      )}
      {user!.role === "admin" && (
        <div className="welcome-panel">
          <h2>Una comunidad de oportunidades verificadas.</h2>
          <p>
            Revisa empresas y vacantes para mantener un proceso claro y
            trazable.
          </p>
          <Link className="button" to="/administracion">
            Abrir administración
          </Link>
        </div>
      )}
    </section>
  );
}
