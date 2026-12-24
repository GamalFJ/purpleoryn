import {
  Bell,
  CalendarCheck,
  CalendarHeart,
  ChartLineUp,
  ChatCircleDots,
  CheckCircle,
  ClipboardText,
  Crown,
  Gift,
  Globe,
  HandHeart,
  InstagramLogo,
  MapPinLine,
  Megaphone,
  PhoneCall,
  Browsers,
  Robot,
  Star,
  Stack,
  Target,
  VideoCamera,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { EXTRAS_NOTE, FRECUENTE_VERSIONS, type Service, type ServiceId } from "@/lib/services";

// One icon per item, in the order of the shipped scope. Items added later in
// the admin fall back to a check.
const ICONS: Record<ServiceId, Icon[]> = {
  presence: [Globe, Browsers, MapPinLine, Robot, Star, ChartLineUp],
  frecuente: [Gift, HandHeart, CalendarCheck, CalendarHeart, Crown, Star],
  operations: [ChatCircleDots, VideoCamera, Target, ChartLineUp, InstagramLogo, Megaphone, Stack, MapPinLine, PhoneCall, Bell],
};

const SECTION = "mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28";
const H2 = "max-w-[24ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl";

/** Everything the service includes, all visible. */
export function ServiceScope({ service }: { service: Service }) {
  const icons = ICONS[service.id];
  return (
    <section id="alcance" aria-labelledby="alcance-titulo" className={`${SECTION} scroll-mt-24`}>
      {/* Old links pointed at the plan comparison and calculator. */}
      {["comparacion", "planes", "elegir-plan", "calculadora"].map((id) => (
        <span key={id} id={id} className="block scroll-mt-24" />
      ))}
      <h2 id="alcance-titulo" className={H2}>
        {service.receivesTitle}
      </h2>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
        {service.receives.map((item, i) => {
          const ItemIcon = icons[i] ?? CheckCircle;
          return (
            <li key={item.title} className="flex gap-4 rounded-[var(--radius-panel)] border border-line bg-surface p-5 sm:p-6">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
                <ItemIcon size={26} weight="duotone" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  <span className="tabular text-[var(--svc-ink)]">{i + 1}. </span>
                  {item.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-body">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Quantities, what we need, and extras. */
export function ServiceQuantities({ service }: { service: Service }) {
  return (
    <section aria-labelledby="incluido-titulo" className={SECTION}>
      <h2 id="incluido-titulo" className={H2}>
        Incluido cada mes
      </h2>
      <ul className="mt-8 flex flex-wrap gap-3 rounded-[28px] bg-[var(--svc-soft)]/70 p-4 sm:p-6">
        {service.monthly.map((q) => (
          <li key={q.label} className="min-w-[10rem] flex-1 rounded-2xl bg-surface p-4">
            <span className="tabular block font-display text-2xl font-semibold text-[var(--svc-ink)]">{q.value}</span>
            <span className="mt-1 block text-[15px] leading-snug text-body">{q.label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <h3 className="flex items-center gap-2.5 text-xl font-semibold text-ink">
            <ClipboardText size={24} weight="duotone" className="text-[var(--svc-ink)]" aria-hidden="true" />
            Lo que necesitamos de usted
          </h3>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-body">{service.needs}</p>
        </div>
        <div>
          <h3 className="flex items-center gap-2.5 text-xl font-semibold text-ink">
            <CheckCircle size={24} weight="duotone" className="text-[var(--svc-ink)]" aria-hidden="true" />
            Lo que se agrega solo si lo necesita
          </h3>
          <div className="mt-3 max-w-[52ch] space-y-2 text-base leading-relaxed text-body">
            <p>{EXTRAS_NOTE}</p>
            {service.notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Frecuente only: the version that fits each kind of business. Not plans. */
export function FrecuenteVersions() {
  return (
    <section aria-labelledby="versiones-titulo" className={SECTION}>
      <h2 id="versiones-titulo" className={H2}>
        Hecho para su tipo de negocio
      </h2>
      <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-body">
        Usted recibe la versión que le corresponde. No se compran por separado ni por niveles: es la misma idea, con las herramientas que cada negocio necesita.
      </p>
      <dl className="mt-8 divide-y divide-line border-y border-line">
        {FRECUENTE_VERSIONS.map((v) => (
          <div key={v.id} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
            <dt>
              <span className="block font-display text-2xl font-semibold text-[var(--svc-ink)]">{v.name}</span>
              <span className="mt-1 block text-[15px] text-muted">{v.forWho}</span>
            </dt>
            <dd className="max-w-[60ch] text-base leading-relaxed text-body">{v.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function IdealFor({ service }: { service: Service }) {
  return (
    <section aria-labelledby="ideal-titulo" className={SECTION}>
      <h2 id="ideal-titulo" className={H2}>
        Ideal para
      </h2>
      <ul className="mt-6 flex flex-wrap gap-2.5">
        {service.idealFor.map((c) => (
          <li key={c} className="rounded-full bg-[var(--svc-soft)] px-4 py-2 text-[15px] font-medium text-[var(--svc-ink)]">
            {c}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-base text-body">¿No ve el suyo? Cuéntenos y lo vemos juntos.</p>
    </section>
  );
}
