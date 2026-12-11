import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWorkspace } from "../../../app/WorkspaceProvider";
import { catalogs } from "../../../data/catalogs";
import { ArcBackdrop, BrandLink } from "../../../shared/ui/Brand";
import { formatDate } from "../../../shared/ui/format";
import {
  ArrowDownIcon,
  BuildingIcon,
  FileTextIcon,
  GraduationIcon,
  HelpIcon,
  LayersIcon,
  MapPinIcon,
  SearchIcon,
  ShieldIcon,
  TargetIcon,
  UsersIcon,
} from "../../../shared/ui/icons";
import { CountUp, HeroCarousel, type Slide } from "./HeroCarousel";

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  target.focus({ preventScroll: true });
}

export function LandingPage() {
  const { state, user } = useWorkspace();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const approved = state.companies.filter((c) => c.status === "approved");
  const open = state.vacancies
    .filter(
      (v) =>
        v.status === "published" &&
        v.opens <= today &&
        v.closes >= today &&
        approved.some((c) => c.id === v.companyId),
    )
    .sort((a, b) => b.opens.localeCompare(a.opens));

  function search(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/vacantes?q=${encodeURIComponent(q)}` : "/vacantes");
  }

  const slides: Slide[] = [
    {
      id: "talento",
      label: "Busca vacantes",
      content: (
        <div className="hero-copy">
          <p className="hero-eyebrow">
            Universidad Laica Eloy Alfaro de Manabí
          </p>
          <h1>Tu talento, a un clic de las empresas</h1>
          <p className="hero-lead">
            Vacantes y pasantías de empresas verificadas por la universidad,
            pensadas para estudiantes y graduados ULEAM.
          </p>
          <form className="hero-search" role="search" onSubmit={search}>
            <label htmlFor="hero-query" className="visually-hidden">
              Cargo o palabra clave
            </label>
            <SearchIcon className="hero-search-icon" />
            <input
              id="hero-query"
              type="search"
              placeholder="Cargo o palabra clave, por ejemplo «contabilidad»"
              maxLength={100}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">Buscar vacantes</button>
          </form>
        </div>
      ),
    },
    {
      id: "cifras",
      label: "La plataforma en cifras",
      content: (
        <div className="hero-copy">
          <p className="hero-eyebrow">Bolsa de empleo y Centro de Negocios</p>
          <h2 className="hero-title">Un solo lugar para el empleo ULEAM</h2>
          <dl className="hero-stats">
            <div>
              <dt>Vacantes abiertas</dt>
              <dd>
                <CountUp value={open.length} />
              </dd>
            </div>
            <div>
              <dt>Empresas verificadas</dt>
              <dd>
                <CountUp value={approved.length} />
              </dd>
            </div>
            <div>
              <dt>Carreras vinculadas</dt>
              <dd>
                <CountUp value={catalogs.careers.length} />
              </dd>
            </div>
            <div>
              <dt>Costo para estudiantes y graduados</dt>
              <dd>Gratis</dd>
            </div>
          </dl>
        </div>
      ),
    },
    {
      id: "perfiles",
      label: "Elige tu tipo de cuenta",
      content: (
        <div className="hero-cards">
          <article className="hero-card">
            <span className="hero-card-icon is-blue" aria-hidden="true">
              <GraduationIcon />
            </span>
            <h2>Busco empleo</h2>
            <p>
              Crea tu perfil por competencias, genera tu hoja de vida en PDF y
              sigue cada postulación.
            </p>
            <Link className="button hero-card-primary" to="/registro">
              Crear cuenta de candidato
            </Link>
          </article>
          <article className="hero-card">
            <span className="hero-card-icon is-red" aria-hidden="true">
              <BuildingIcon />
            </span>
            <h2>Represento a una empresa</h2>
            <p>
              Registra tu empresa, la verificamos en máximo 48 horas laborables
              y publica tus vacantes.
            </p>
            <Link
              className="button secondary hero-card-secondary"
              to="/registro?tipo=empresa"
            >
              Registrar empresa
            </Link>
          </article>
        </div>
      ),
    },
  ];

  return (
    <div className="landing">
      <div className="landing-hero">
        <ArcBackdrop />
        <span className="deco-circle" aria-hidden="true" />
        <span className="deco-arc" aria-hidden="true" />
        <span className="deco-ring" aria-hidden="true" />
        <span className="deco-dot deco-dot-1" aria-hidden="true" />
        <span className="deco-dot deco-dot-2" aria-hidden="true" />
        <span className="deco-dot deco-dot-3" aria-hidden="true" />
        <header className="public-header">
          <BrandLink />
          <nav className="public-nav" aria-label="Navegación pública">
            <Link to="/vacantes" className="public-nav-link">
              <SearchIcon size={16} />
              Vacantes
            </Link>
            <button
              type="button"
              className="icon-button"
              aria-label="Servicios de la plataforma"
              title="Servicios"
              onClick={() => scrollToSection("servicios")}
            >
              <LayersIcon size={18} />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Preguntas frecuentes"
              title="Ayuda"
              onClick={() => scrollToSection("ayuda")}
            >
              <HelpIcon size={18} />
            </button>
            {user ? (
              <Link className="button button-light" to="/panel">
                Mi espacio
              </Link>
            ) : (
              <Link className="button button-light" to="/acceso">
                Acceder
              </Link>
            )}
          </nav>
        </header>

        <HeroCarousel slides={slides} />

        <button
          type="button"
          className="hero-more"
          onClick={() => scrollToSection("plataforma")}
        >
          Conoce la plataforma
          <ArrowDownIcon size={16} />
        </button>
      </div>

      <main className="landing-main">
        <section
          id="plataforma"
          tabIndex={-1}
          className="landing-section"
          aria-labelledby="como-funciona"
        >
          <p className="section-eyebrow">Cómo funciona</p>
          <h2 id="como-funciona">
            Del perfil a la contratación, en cuatro pasos
          </h2>
          <ol className="steps">
            <li>
              <span className="step-number">1</span>
              <h3>Crea tu cuenta</h3>
              <p>
                Verifica tu correo y elige si buscas empleo o representas a una
                empresa.
              </p>
            </li>
            <li>
              <span className="step-number">2</span>
              <h3>Completa tu perfil</h3>
              <p>
                Registra formación, experiencia, idiomas y competencias. Tu CV
                se genera en PDF.
              </p>
            </li>
            <li>
              <span className="step-number">3</span>
              <h3>Postula o publica</h3>
              <p>
                Los candidatos postulan; las empresas verificadas publican
                vacantes y pasantías.
              </p>
            </li>
            <li>
              <span className="step-number">4</span>
              <h3>Sigue el proceso</h3>
              <p>
                Cada etapa de la selección queda registrada y visible para ambas
                partes.
              </p>
            </li>
          </ol>
        </section>

        <section
          id="servicios"
          tabIndex={-1}
          className="landing-section"
          aria-labelledby="servicios-titulo"
        >
          <p className="section-eyebrow">Servicios</p>
          <h2 id="servicios-titulo">Lo que encuentras en la plataforma</h2>
          <div className="feature-grid">
            <article className="feature">
              <FileTextIcon className="feature-icon" />
              <h3>Hoja de vida estandarizada</h3>
              <p>
                Perfil por competencias y CV en PDF listo para procesos de
                selección.
              </p>
            </article>
            <article className="feature">
              <TargetIcon className="feature-icon" />
              <h3>Compatibilidad por competencias</h3>
              <p>
                Un porcentaje orienta qué vacantes encajan contigo. La decisión
                siempre es humana.
              </p>
            </article>
            <article className="feature">
              <ShieldIcon className="feature-icon" />
              <h3>Empresas verificadas</h3>
              <p>
                Validamos RUC y representante legal en máximo 48 horas
                laborables.
              </p>
            </article>
            <article className="feature">
              <UsersIcon className="feature-icon" />
              <h3>Gratis para la comunidad ULEAM</h3>
              <p>
                Perfil, CV y postulación no tienen costo para estudiantes y
                graduados.
              </p>
            </article>
          </div>
        </section>

        {open.length > 0 && (
          <section className="landing-section" aria-labelledby="recientes">
            <div className="section-heading-row">
              <div>
                <p className="section-eyebrow">Vacantes</p>
                <h2 id="recientes">Publicadas recientemente</h2>
              </div>
              <Link to="/vacantes">Ver todas las vacantes</Link>
            </div>
            <ul className="recent-list">
              {open.slice(0, 3).map((vacancy) => (
                <li key={vacancy.id} className="recent-card">
                  <span className="tag">{vacancy.modality}</span>
                  <h3>
                    <Link to={`/vacantes/${vacancy.id}`}>{vacancy.title}</Link>
                  </h3>
                  <p className="muted">
                    {approved.find((c) => c.id === vacancy.companyId)?.name}
                  </p>
                  <p className="recent-meta">
                    <MapPinIcon size={16} />
                    {vacancy.city} · Cierra el {formatDate(vacancy.closes)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section
          id="ayuda"
          tabIndex={-1}
          className="landing-section"
          aria-labelledby="faq"
        >
          <p className="section-eyebrow">Ayuda</p>
          <h2 id="faq">Preguntas frecuentes</h2>
          <div className="faq">
            <details>
              <summary>¿Quién puede crear una cuenta de candidato?</summary>
              <p>
                Estudiantes y graduados de la ULEAM. El perfil, la hoja de vida
                y las postulaciones son gratuitos.
              </p>
            </details>
            <details>
              <summary>¿Cuánto tarda la verificación de una empresa?</summary>
              <p>
                Máximo 48 horas laborables. Hasta que la empresa esté «Aprobada»
                no puede publicar vacantes.
              </p>
            </details>
            <details>
              <summary>¿Quién ve mis datos personales?</summary>
              <p>
                Solo las empresas a las que postulas o, si lo autorizas, las que
                buscan talento. Puedes revisar la política en Términos y
                privacidad.
              </p>
            </details>
            <details>
              <summary>¿Puedo probar la plataforma sin registrarme?</summary>
              <p>
                Sí. En la pantalla de acceso elige «Usar una cuenta de prueba».
                Todos los datos son ficticios.
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <BrandLink />
        <p>Prototipo de demostración · Usa únicamente datos ficticios</p>
        <Link to="/privacidad">Términos y privacidad</Link>
      </footer>
    </div>
  );
}
