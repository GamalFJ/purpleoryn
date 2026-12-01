import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ClockCountdown, Handshake, ListChecks, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OrynRespondeShowcase } from "@/components/oryn-responde/OrynRespondeShowcase";
import { buttonClass } from "@/components/ui/button";
import { IconTile } from "@/components/ui/IconTile";
import { calUrl, whatsappUrl } from "@/lib/links";
import { getCurrentMarket } from "@/lib/market";
import { ORYN_RESPONDE } from "@/lib/oryn-responde";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Oryn Responde | Asistente inteligente para consultas de clientes",
  description:
    "Un asistente inteligente que responde las consultas de tus clientes, organiza la información y te ayuda a dar seguimiento, incluso cuando estás ocupado.",
  path: "/oryn-responde",
});

export default async function OrynRespondePage() {
  const currentMarket = await getCurrentMarket();
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido">
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Servicio independiente · República Dominicana</p>
          <h1 className="text-gradient-brand mt-2 max-w-[18ch] pb-[0.1em] text-[2.25rem] font-semibold leading-[1.06] sm:text-5xl">
            {ORYN_RESPONDE.name}
          </h1>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-body">
            {ORYN_RESPONDE.positioning}
          </p>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted">
            No necesita mandar a hacer una página web nueva. Si ya tiene redes sociales, Google Maps o un sitio web y su reto es responder a tiempo y ordenar los mensajes, este servicio está pensado para usted.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={whatsappUrl(ORYN_RESPONDE.whatsappMessage)}
              event="whatsapp_click"
              market={marketId}
              location="oryn_responde_hero_whatsapp"
              className={buttonClass("primary", "lg", "w-full sm:w-auto")}
            >
              <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
              {ORYN_RESPONDE.ctaPrimary}
            </TrackedLink>
            <TrackedLink
              href={calUrl(null, "Quiero saber cómo funciona Oryn Responde")}
              event="cal_click"
              location="oryn_responde_hero_cal"
              className={buttonClass("secondary", "lg", "w-full sm:w-auto")}
            >
              {ORYN_RESPONDE.ctaSecondary}
            </TrackedLink>
          </div>
        </section>

        <OrynRespondeShowcase marketId={marketId} locationPrefix="oryn_responde_page" />

        {/* Problems solved + What the business owner needs to do */}
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-24">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-6 sm:p-8">
              <IconTile icon={ClockCountdown} tone="rose" />
              <h2 className="mt-4 text-2xl font-semibold text-ink">Qué problema resuelve</h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-body">
                {ORYN_RESPONDE.problemsSolved.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle size={19} weight="duotone" className="mt-0.5 shrink-0 text-rose-ink" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-6 sm:p-8">
              <IconTile icon={ListChecks} tone="teal" />
              <h2 className="mt-4 text-2xl font-semibold text-ink">Qué necesita hacer usted para empezar</h2>
              <p className="mt-2 text-sm text-muted">
                Nosotros nos encargamos de toda la configuración técnica. De su parte solo necesitamos:
              </p>
              <ol className="mt-4 space-y-3 text-[15px] leading-relaxed text-body">
                {ORYN_RESPONDE.ownerSteps.map((step, idx) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-soft text-xs font-semibold text-teal-ink">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-sm text-muted">
                <Handshake size={18} className="shrink-0 text-accent" aria-hidden="true" />
                <span>
                  ¿También necesita página web y aparecer en Google?{" "}
                  <Link href="/servicios" className="font-semibold text-accent hover:underline">
                    Conozca Oryn Presence
                  </Link>
                  .
                </span>
              </div>
            </div>
          </div>
        </section>

        <ClosingCta location="oryn_responde_closing" />
      </main>
      <Footer />
    </>
  );
}
