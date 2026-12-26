import { ArrowsClockwise, FileText, RocketLaunch } from "@phosphor-icons/react/dist/ssr";
import { MIN_TERM_TEXT } from "@/lib/faq";

// How payment works, never how much (D30, D34). The bar is drawn to scale.
const SETUP = [
  { share: "50%", label: "para empezar", className: "bg-[var(--svc-btn-a)] text-white" },
  { share: "25%", label: "segundo pago", className: "bg-[var(--svc-soft)] text-[var(--svc-ink)]" },
  { share: "25%", label: "último pago", className: "bg-[var(--svc-soft)] text-[var(--svc-ink)]" },
];

export function ServicePayment() {
  return (
    <section id="pago" aria-labelledby="pago-titulo" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="pago-titulo" className="text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        Cómo se paga
      </h2>
      <div className="mt-8 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface">
        <div className="grid md:grid-cols-[1.7fr_1fr]">
          <div className="p-5 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-semibold text-ink">
              <RocketLaunch size={24} weight="duotone" className="shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
              Primero, la puesta en marcha
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-body">
              Se paga una sola vez, dividida en tres. Cubre preparar su servicio y dejarlo funcionando.
            </p>
            <ol className="mt-6 grid grid-cols-[2fr_1fr_1fr] gap-1.5">
              {SETUP.map((s) => (
                <li key={s.label} className={`rounded-2xl px-3 py-4 sm:px-4 ${s.className}`}>
                  <span className="tabular block font-display text-2xl font-semibold">{s.share}</span>
                  <span className="mt-1 block text-sm leading-snug">{s.label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="border-t border-line p-5 sm:p-8 md:border-l md:border-t-0">
            <h3 className="flex items-center gap-2.5 text-xl font-semibold text-ink">
              <ArrowsClockwise size={24} weight="duotone" className="shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
              Después, una mensualidad fija
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-body">
              Cubre todo lo incluido cada mes y el cuidado del servicio. {MIN_TERM_TEXT}
            </p>
          </div>
        </div>
        <p className="flex items-start gap-3 bg-[var(--svc-soft)] px-5 py-4 text-base leading-relaxed text-ink sm:px-8">
          <FileText size={24} weight="duotone" className="shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
          Antes de pagar, recibe por escrito el precio total y las fechas de cada pago. Nada empieza sin su aprobación.
        </p>
      </div>
    </section>
  );
}
