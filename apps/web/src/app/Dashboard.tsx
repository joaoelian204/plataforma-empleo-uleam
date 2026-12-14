import { Link } from "react-router-dom";
import { CompanyHome } from "../features/companies/ui/CompanyHome";
import { useWorkspace } from "./WorkspaceProvider";
import { CandidateArea } from "../features/candidates/ui/CandidateArea";

export function Dashboard() {
  const { user, state } = useWorkspace();
  const company = state.companies.find((item) => item.userId === user!.id);
  return (
    <section>
      <header className="page-heading">
        <div>
          <h1>Hola, {user!.name.split(" ")[0]}</h1>
          <p>Este es tu espacio en ULEAM Emplea.</p>
        </div>
      </header>
      {user!.role === "candidate" && <CandidateArea />}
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
