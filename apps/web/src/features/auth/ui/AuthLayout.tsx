import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import loginImage from "../../../assets/login-uleam.webp";
import { ChevronLeftIcon } from "../../../shared/ui/icons";

/** Pantalla dividida: imagen institucional animada a la izquierda, formulario a la derecha. */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-screen">
      <aside className="auth-visual">
        <div className="auth-photo-frame">
          <img
            className="auth-photo"
            src={loginImage}
            width={1024}
            height={1536}
            alt="Una graduada y un joven profesional de la ULEAM frente al malecón de Manta, rodeados de iconos de hoja de vida, búsqueda de empleo y empresas."
          />
          <span className="auth-shine" aria-hidden="true" />
        </div>
        <GoldWaves />
        <Sparkles />
        <div className="auth-visual-copy">
          <h2>Tu talento, a un clic de las empresas</h2>
          <p>
            Revisa tus postulaciones, publica vacantes o gestiona la plataforma
            desde tu cuenta.
          </p>
        </div>
      </aside>
      <main id="contenido" className="auth-panel" tabIndex={-1}>
        <div className="auth-form-wrap">
          <Link to="/" className="auth-back">
            <ChevronLeftIcon size={18} />
            Volver al inicio
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}

/** Ondas doradas vectoriales que se dibujan y se mecen sobre la zona azul. */
function GoldWaves() {
  return (
    <svg
      className="auth-waves"
      viewBox="0 0 800 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="auth-gold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f6d38a" stopOpacity="0" />
          <stop offset="0.35" stopColor="#e9b864" />
          <stop offset="0.7" stopColor="#cf9c4d" />
          <stop offset="1" stopColor="#f6d38a" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="auth-navy" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0a2a78" stopOpacity="0" />
          <stop offset="1" stopColor="#0a2a78" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g className="auth-wave-sway">
        <path
          className="auth-wave-fill"
          d="M-40 170 C 180 100, 380 230, 840 110 L 840 400 L -40 400 Z"
          fill="url(#auth-navy)"
        />
        <path
          className="auth-wave auth-wave-1"
          d="M-40 170 C 180 100, 380 230, 840 110"
          stroke="url(#auth-gold)"
          strokeWidth="5"
        />
        <path
          className="auth-wave auth-wave-2"
          d="M-40 215 C 220 160, 480 270, 840 190"
          stroke="url(#auth-gold)"
          strokeWidth="2.5"
        />
        <path
          className="auth-wave auth-wave-3"
          d="M-40 60 C 260 10, 520 140, 840 40"
          stroke="url(#auth-gold)"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

function Sparkles() {
  const points = [
    [14, 62],
    [28, 78],
    [55, 70],
    [72, 84],
    [86, 66],
    [40, 90],
  ];
  return (
    <div className="auth-sparkles" aria-hidden="true">
      {points.map(([left, top], index) => (
        <span
          key={index}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            animationDelay: `${index * 0.9}s`,
          }}
        />
      ))}
    </div>
  );
}
