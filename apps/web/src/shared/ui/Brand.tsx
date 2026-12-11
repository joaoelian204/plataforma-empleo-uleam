import { Link } from "react-router-dom";
import { UleamEmblem } from "./UleamEmblem";

/** Logotipo de la plataforma sobre fondo azul institucional. */
export function BrandLink({ to = "/" }: { to?: string }) {
  return (
    <Link
      className="brand-light"
      to={to}
      aria-label="Empleo ULEAM, ir al inicio"
    >
      <span className="brand-light-mark" aria-hidden="true">
        <UleamEmblem />
      </span>
      <span className="brand-light-text">
        Empleo ULEAM
        <small>Plataforma Integral de Empleo</small>
      </span>
    </Link>
  );
}

/** Fondo de arcos concéntricos en tonos de azul institucional. */
export function ArcBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`arc-backdrop ${className}`}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="1600" height="900" fill="var(--uleam-blue)" />
      <g fill="none" stroke="var(--uleam-blue-deep)" strokeWidth="120">
        <circle cx="-120" cy="1180" r="760" />
        <circle cx="-120" cy="1180" r="1120" />
        <circle cx="-120" cy="1180" r="1480" />
        <circle cx="-120" cy="1180" r="1840" />
      </g>
    </svg>
  );
}
