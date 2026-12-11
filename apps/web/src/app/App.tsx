import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  Link,
} from "react-router-dom";
import type { Role } from "../features/auth/domain/user";
import { WorkspaceProvider, useWorkspace } from "./WorkspaceProvider";
import { Shell } from "./Shell";
import { Dashboard } from "./Dashboard";
import { PrivacyPage } from "./PrivacyPage";
import { LoginPage } from "../features/auth/ui/LoginPage";
import { RegisterPage } from "../features/auth/ui/RegisterPage";
import { LandingPage } from "../features/home/ui/LandingPage";
import { ProfilePage } from "../features/candidates/ui/ProfilePage";
import { TalentPage } from "../features/candidates/ui/TalentPage";
import { CompanyPage } from "../features/companies/ui/CompanyPage";
import { VacanciesPage } from "../features/vacancies/ui/VacanciesPage";
import { VacancyDetail } from "../features/vacancies/ui/VacancyDetail";
import { VacancyForm } from "../features/vacancies/ui/VacancyForm";
import { CompanyVacancies } from "../features/vacancies/ui/CompanyVacancies";
import { CandidateApplications } from "../features/applications/ui/CandidateApplications";
import { SelectionPage } from "../features/applications/ui/SelectionPage";
import { AdminPage } from "../features/admin/ui/AdminPage";
import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/layout.css";
import "../styles/components.css";
import "../styles/public.css";

function Protected({ roles }: { roles: Role[] }) {
  const { user } = useWorkspace();
  if (!user) return <Navigate to="/acceso" replace />;
  if (!roles.includes(user.role))
    return (
      <section className="empty">
        <h1>Esta sección pertenece a otro rol</h1>
        <Link to="/panel">Volver a mi espacio</Link>
      </section>
    );
  return <Outlet />;
}

export function App() {
  return (
    <WorkspaceProvider>
      <HashRouter>
        <Routes>
          <Route index element={<LandingPage />} />
          <Route path="acceso" element={<LoginPage />} />
          <Route path="registro" element={<RegisterPage />} />
          <Route element={<Shell />}>
            <Route path="vacantes" element={<VacanciesPage />} />
            <Route path="vacantes/:id" element={<VacancyDetail />} />
            <Route path="privacidad" element={<PrivacyPage />} />
            <Route
              element={<Protected roles={["candidate", "company", "admin"]} />}
            >
              <Route path="panel" element={<Dashboard />} />
            </Route>
            <Route element={<Protected roles={["candidate"]} />}>
              <Route path="perfil" element={<ProfilePage />} />
              <Route path="postulaciones" element={<CandidateApplications />} />
            </Route>
            <Route element={<Protected roles={["company"]} />}>
              <Route path="empresa" element={<CompanyPage />} />
              <Route
                path="vacantes/nueva"
                element={<VacancyForm key="new" />}
              />
              <Route
                path="vacantes/:id/editar"
                element={<VacancyForm key="edit" />}
              />
              <Route path="mis-vacantes" element={<CompanyVacancies />} />
              <Route path="seleccion" element={<SelectionPage />} />
              <Route path="talento" element={<TalentPage />} />
            </Route>
            <Route element={<Protected roles={["admin"]} />}>
              <Route path="administracion" element={<AdminPage />} />
            </Route>
            <Route
              path="*"
              element={
                <section className="empty">
                  <h1>Página no encontrada</h1>
                  <Link to="/vacantes">Ir a oportunidades</Link>
                </section>
              }
            />
          </Route>
        </Routes>
      </HashRouter>
    </WorkspaceProvider>
  );
}
