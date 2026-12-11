import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "../../../shared/ui/icons";

const INTERVAL = 7000;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

export interface Slide {
  id: string;
  label: string;
  content: ReactNode;
}

/**
 * Carrusel accesible: pausa automática con movimiento reducido, al pasar el
 * cursor o al enfocar su contenido; navegación con flechas del teclado.
 */
export function HeroCarousel({
  slides,
  initial = 0,
}: {
  slides: Slide[];
  initial?: number;
}) {
  const [index, setIndex] = useState(initial);
  const [paused, setPaused] = useState(prefersReducedMotion);
  const [hovered, setHovered] = useState(false);
  const count = slides.length;
  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || hovered) return;
    const timer = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, paused, hovered, go]);

  function onKeyDown(event: KeyboardEvent) {
    if ((event.target as HTMLElement).closest("input, textarea, select"))
      return;
    if (event.key === "ArrowRight") go(index + 1);
    if (event.key === "ArrowLeft") go(index - 1);
  }

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carrusel"
      aria-label="Presentación de la plataforma"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node))
          setHovered(false);
      }}
    >
      <div className="hero-slides" aria-live={paused ? "polite" : "off"}>
        {slides.map((slide, position) => (
          <div
            key={slide.id}
            className={`hero-slide ${position === index ? "is-active" : ""}`}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${position + 1} de ${count}: ${slide.label}`}
            aria-hidden={position !== index}
            inert={position !== index}
          >
            {slide.content}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-prev"
        aria-label="Diapositiva anterior"
        onClick={() => go(index - 1)}
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-next"
        aria-label="Diapositiva siguiente"
        onClick={() => go(index + 1)}
      >
        <ChevronRightIcon />
      </button>

      <div className="hero-controls">
        {slides.map((slide, position) => (
          <button
            type="button"
            key={slide.id}
            className={`hero-dot ${position === index ? "is-active" : ""}`}
            aria-label={`Ir a la diapositiva ${position + 1}: ${slide.label}`}
            aria-current={position === index ? "true" : undefined}
            onClick={() => go(position)}
          />
        ))}
        <button
          type="button"
          className="hero-pause"
          aria-label={paused ? "Reanudar el carrusel" : "Pausar el carrusel"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
        </button>
      </div>
    </section>
  );
}
