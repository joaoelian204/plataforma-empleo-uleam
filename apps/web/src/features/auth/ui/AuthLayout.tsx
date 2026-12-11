import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArcBackdrop, BrandLink } from "../../../shared/ui/Brand";
import { ChevronLeftIcon } from "../../../shared/ui/icons";

/** Pantalla dividida: ilustración institucional a la izquierda, formulario a la derecha. */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-screen">
      <aside className="auth-visual">
        <ArcBackdrop />
        <div className="auth-visual-inner">
          <BrandLink />
          <AuthIllustration />
          <div className="auth-visual-copy">
            <h2>Tu talento, a un clic de las empresas</h2>
            <p>
              Revisa tus postulaciones, publica vacantes o gestiona la
              plataforma desde tu cuenta.
            </p>
          </div>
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

function AuthIllustration() {
  return (
    <svg
      className="auth-illustration"
      viewBox="0 0 640 520"
      aria-hidden="true"
      focusable="false"
    >
      {/* curvas superiores */}
      <path
        d="M420 300 C 400 160, 500 40, 640 0"
        fill="none"
        stroke="#4b9cf5"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M470 330 C 460 190, 540 90, 640 60"
        fill="none"
        stroke="var(--uleam-magenta)"
        strokeWidth="40"
        strokeLinecap="round"
      />
      {/* círculo base */}
      <circle cx="310" cy="190" r="175" fill="var(--uleam-teal)" />
      {/* ventana de navegador */}
      <g>
        <rect x="160" y="125" width="270" height="190" rx="14" fill="#fff" />
        <path
          d="M160 139a14 14 0 0 1 14-14h242a14 14 0 0 1 14 14v18H160Z"
          fill="#00489a"
        />
        <circle cx="178" cy="141" r="4.5" fill="#ff6b6b" />
        <circle cx="193" cy="141" r="4.5" fill="#ffc94d" />
        <circle cx="208" cy="141" r="4.5" fill="#38d39f" />
        <rect
          x="180"
          y="175"
          width="38"
          height="38"
          rx="8"
          fill="var(--uleam-blue)"
        />
        <rect x="230" y="181" width="122" height="9" rx="4.5" fill="#0f1b2d" />
        <rect x="230" y="198" width="78" height="7" rx="3.5" fill="#8fc1ff" />
        <path
          d="M398 176a17 17 0 1 1-14 6"
          fill="none"
          stroke="#2a6fd6"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M384 182a17 17 0 0 1 14-6"
          fill="none"
          stroke="#d7e3f4"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="180" y="228" width="38" height="38" rx="8" fill="#c8102e" />
        <rect x="230" y="234" width="108" height="9" rx="4.5" fill="#0f1b2d" />
        <rect x="230" y="251" width="88" height="7" rx="3.5" fill="#8fc1ff" />
        <rect x="180" y="284" width="168" height="8" rx="4" fill="#e3ebf5" />
        <rect x="180" y="284" width="112" height="8" rx="4" fill="#2a6fd6" />
      </g>
      {/* estrella */}
      <circle
        cx="132"
        cy="140"
        r="26"
        fill="var(--uleam-teal)"
        stroke="#fff"
        strokeWidth="3"
      />
      <path
        d="m132 126 4.3 8.8 9.7 1.4-7 6.8 1.7 9.6-8.7-4.6-8.7 4.6 1.7-9.6-7-6.8 9.7-1.4Z"
        fill="var(--uleam-blue)"
      />
      {/* megáfono */}
      <g>
        <rect
          x="70"
          y="270"
          width="36"
          height="66"
          rx="10"
          fill="#9ccaff"
          stroke="#00489a"
          strokeWidth="6"
        />
        <path
          d="M104 272 L 205 222 L 205 382 L 104 330 Z"
          fill="#9ccaff"
          stroke="#00489a"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M120 334 L 150 344 L 158 410 L 138 410 Z"
          fill="var(--uleam-blue)"
        />
        <ellipse
          cx="208"
          cy="302"
          rx="20"
          ry="82"
          fill="#fff"
          stroke="#00489a"
          strokeWidth="6"
        />
        <ellipse cx="208" cy="302" rx="7" ry="30" fill="#00489a" />
        <path
          d="M244 254 l 26 -12 M248 302 h 30 M244 350 l 26 12"
          stroke="#fff"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
      {/* globo de mensaje */}
      <g>
        <path
          d="M296 340 h150 a12 12 0 0 1 12 12 v42 a12 12 0 0 1-12 12 H330 l-20 18 v-18 h-14 a12 12 0 0 1-12-12 v-42 a12 12 0 0 1 12-12Z"
          fill="#fff"
        />
        <circle cx="324" cy="373" r="15" fill="#1f8f4e" />
        <path
          d="m317 373 5 5 9-10"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="350" y="363" width="90" height="8" rx="4" fill="#0f1b2d" />
        <rect x="350" y="380" width="62" height="7" rx="3.5" fill="#8fc1ff" />
        <rect
          x="402"
          y="322"
          width="72"
          height="30"
          rx="15"
          fill="var(--uleam-magenta)"
        />
        <text
          x="438"
          y="342"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#fff"
          fontFamily="inherit"
        >
          +12
        </text>
      </g>
    </svg>
  );
}
