import { useEffect, useRef } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { UleamEmblem } from "../shared/ui/UleamEmblem";
import { useWorkspace } from "./WorkspaceProvider";
import { navigation, roleLabels } from "./navigation";

export function Shell() {
  const { user, signOut } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    main.current?.focus();
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <div className="demo-banner">
        Prototipo de demostración · Usa únicamente datos ficticios
      </div>
      <header className="site-header">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <UleamEmblem />
          </span>
          <span>
            ULEAM <strong>Emplea</strong>
            <small>Empleo y Centro de Negocios</small>
          </span>
        </Link>
        <div className="account">
          {user ? (
            <>
              <span>
                {user.name}
                <small>{roleLabels[user.role]}</small>
              </span>
              <button
                className="secondary"
                onClick={() => {
                  signOut();
                  navigate("/acceso");
                }}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link className="button" to="/acceso">
              Ingresar / Registrarme
            </Link>
          )}
        </div>
      </header>
      <div className={`workspace ${user ? "with-sidebar" : ""}`}>
        {user && (
          <aside className="sidebar">
            <nav aria-label="Navegación principal">
              {navigation
                .filter((item) => item.roles.includes(user.role))
                .map((item) => (
                  <NavLink key={item.path} to={item.path} end>
                    {item.label}
                  </NavLink>
                ))}
            </nav>
            <p>Un espacio para conectar talento y oportunidades.</p>
          </aside>
        )}
        <main id="contenido" ref={main} tabIndex={-1}>
          <Outlet />
        </main>
      </div>
      <footer>
        <span>ULEAM Emplea · Prototipo funcional</span>
        <Link to="/privacidad">Términos y privacidad</Link>
        <span>Datos guardados en este navegador</span>
      </footer>
    </>
  );
}
