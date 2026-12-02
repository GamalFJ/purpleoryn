import Link from "next/link";
import {
  ArrowRight,
  ChatCircleDots,
  CheckCircle,
  CurrencyDollar,
  Info,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { IconTile } from "@/components/ui/IconTile";
import { calUrl, whatsappUrl } from "@/lib/links";
import { ORYN_RESPONDE, ORYN_RESPONDE_PLANS, PRESENCE_VS_RESPONDE } from "@/lib/oryn-responde";

interface OrynRespondeShowcaseProps {
  marketId?: string;
  compact?: boolean;
  locationPrefix?: string;
}

export function OrynRespondeShowcase({
  marketId = "do",
  compact = false,
  locationPrefix = "oryn_responde",
}: OrynRespondeShowcaseProps) {
  return (
    <section
      id="oryn-responde"
      aria-labelledby="oryn-responde-titulo"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-28"
    >
      <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-accent/25 bg-surface p-6 sm:p-10 shadow-[0_24px_60px_-34px_rgb(109_47_216/0.35)]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-teal via-accent to-warm"
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              {ORYN_RESPONDE.badge}
            </span>

            <h2
              id="oryn-responde-titulo"
              className="mt-4 text-2xl xs:text-3xl font-semibold leading-tight text-ink sm:text-4xl"
            >
              {ORYN_RESPONDE.name}
            </h2>
            <p className="mt-3 text-lg font-medium leading-relaxed text-ink">
              {ORYN_RESPONDE.positioning}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-body">
              {ORYN_RESPONDE.shortPitch}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {ORYN_RESPONDE.targetBusinesses.map((niche) => (
                <span
                  key={niche}
                  className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-body"
                >
                  {niche}
                </span>
              ))}
            </div>

            {!compact && (
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {ORYN_RESPONDE.features.map((f) => (
                  <li key={f.title} className="flex gap-2.5 text-[14px] leading-relaxed text-body">
                    <CheckCircle
                      size={18}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-teal-ink"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold text-ink">{f.title}: </span>
                      <span>{f.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {compact && (
              <ul className="mt-6 space-y-2.5 text-[15px] text-body">
                {ORYN_RESPONDE.features.slice(0, 4).map((f) => (
                  <li key={f.title} className="flex gap-2.5">
                    <CheckCircle
                      size={19}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-teal-ink"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-ink">{f.title}:</strong> {f.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink
                href={whatsappUrl(ORYN_RESPONDE.whatsappMessage)}
                event="whatsapp_click"
                market={marketId}
                location={`${locationPrefix}_whatsapp`}
                className={buttonClass("primary", "lg", "w-full sm:w-auto")}
              >
                <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                {ORYN_RESPONDE.ctaPrimary}
              </TrackedLink>
              <TrackedLink
                href={calUrl(null, "Consulta sobre Oryn Responde")}
                event="cal_click"
                location={`${locationPrefix}_cal`}
                className={buttonClass("secondary", "lg", "w-full sm:w-auto")}
              >
                {ORYN_RESPONDE.ctaSecondary}
              </TrackedLink>
              {compact && (
                <Link
                  href="/oryn-responde"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-accent hover:underline sm:justify-start"
                >
                  Ver todos los detalles
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          <aside className="rounded-[var(--radius-panel)] border border-line bg-paper p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <IconTile icon={CurrencyDollar} tone="amber" size="sm" />
              <h3 className="text-lg font-semibold text-ink">Planes e inversión (RD)</h3>
            </div>

            <div className="mt-5 space-y-3.5">
              <div className="rounded-[var(--radius-field)] border border-line bg-surface p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Implementación ({ORYN_RESPONDE.pricing.implementationRule})
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-ink tabular">
                  {ORYN_RESPONDE.pricing.implementationRange}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-body">
                  {ORYN_RESPONDE.pricing.implementationNote}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Planes mensuales (aparte de la implementación)
                </p>
                {ORYN_RESPONDE_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`rounded-[var(--radius-field)] border bg-surface p-4 ${
                      plan.badge ? "border-accent/40" : "border-line"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-base font-semibold text-ink">{plan.name}</p>
                      {plan.badge && (
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-xl font-semibold text-ink tabular">{plan.monthlyDisplay}</p>
                      <p className="text-xs font-semibold text-teal-ink">{plan.conversationsLabel}</p>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-body">{plan.forWho}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex gap-2.5 rounded-[var(--radius-field)] border border-warm-line/60 bg-warm-soft/70 p-3.5 text-xs leading-relaxed text-body">
              <Info size={16} weight="fill" className="mt-0.5 shrink-0 text-warm-ink" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">{ORYN_RESPONDE.channels.title}</p>
                <p className="mt-1">{ORYN_RESPONDE.channels.summary}</p>
                <p className="mt-1.5 text-muted">{ORYN_RESPONDE.channels.disclosure}</p>
                <p className="mt-1.5 text-muted">{ORYN_RESPONDE.pricing.provisionalNote}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Clear distinction: Oryn Responde vs Oryn Presence */}
        <div className="mt-8 border-t border-line pt-7">
          <div className="flex items-center gap-2.5">
            <ChatCircleDots size={20} weight="duotone" className="text-accent" aria-hidden="true" />
            <h3 className="text-base font-semibold text-ink">
              ¿No sabe si elegir Oryn Responde u Oryn Presence?
            </h3>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {PRESENCE_VS_RESPONDE.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-[var(--radius-field)] border border-line bg-paper p-4"
              >
                <div>
                  <p className="font-display text-base font-semibold text-ink">{item.name}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{item.idealFor}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    <strong className="text-ink">Qué incluye:</strong> {item.includes}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-line/70 pt-3">
                  <span className="text-xs font-medium text-muted">{item.pricing}</span>
                  <Link
                    href={item.href}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-accent hover:underline"
                  >
                    {item.cta}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
