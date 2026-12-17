import Link from "next/link";
import { ArrowRight, Compass } from "@phosphor-icons/react/dist/ssr";
import { ServiceCards } from "@/components/services/ServiceCards";

// Home: the three services side by side, each in its own color, each one click
// from its full page. The questionnaire lives on /servicios; this only points to it.
export function HomeServices() {
  return (
    <section id="servicios" aria-labelledby="servicios-home-titulo" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-32">
      <div className="max-w-2xl">
        <h2 id="servicios-home-titulo" className="text-2xl font-semibold leading-tight xs:text-3xl sm:text-4xl break-words">
          Tres servicios. Elija el que su negocio necesita.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">Cada uno resuelve un problema distinto. Toque el suyo para ver los detalles.</p>
      </div>

      <div className="mt-10 sm:mt-12">
        <ServiceCards />
      </div>

      <Link
        href="/servicios#cuestionario"
        className="group mt-6 flex items-center justify-between gap-4 rounded-[var(--radius-panel)] border border-line bg-surface px-5 py-4 transition-colors hover:border-accent hover:bg-accent-soft sm:px-7 sm:py-5"
      >
        <span className="flex items-center gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <Compass size={24} weight="duotone" aria-hidden="true" />
          </span>
          <span className="text-base font-semibold text-ink sm:text-lg">¿No sabe cuál elegir? Responda 5 preguntas rápidas.</span>
        </span>
        <ArrowRight size={22} className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </section>
  );
}
