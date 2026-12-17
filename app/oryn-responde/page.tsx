import type { Metadata } from "next";
import { CheckCircle, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd, serviceSchema } from "@/components/seo/JsonLd";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceOrderSection } from "@/components/services/ServiceOrderSection";
import { OtherServices, ServiceWhat, ServiceWhy } from "@/components/services/ServiceSections";
import { buttonClass } from "@/components/ui/button";
import { calUrl, whatsappUrl } from "@/lib/links";
import { getCurrentMarket } from "@/lib/market";
import { ORYN_RESPONDE, ORYN_RESPONDE_PLANS } from "@/lib/oryn-responde";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { CTA } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Oryn Responde | Asistente inteligente para consultas de clientes",
  description:
    "Un asistente inteligente que responde las consultas de sus clientes, organiza la información y le ayuda a dar seguimiento, incluso cuando está ocupado.",
  path: "/oryn-responde",
});

const service = getService("responde");

export default async function OrynRespondePage() {
  const currentMarket = await getCurrentMarket();
  const marketId = currentMarket.market?.id ?? "do";
  const R = ORYN_RESPONDE;

  return (
    <>
      <Header />
      <main id="contenido" className={service.scope}>
        <ServiceHero
          service={service}
          title={service.tagline}
          subtitle="Un asistente contesta las consultas de sus clientes y le entrega cada caso ordenado, aunque usted esté ocupado."
          chips={service.chips}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={whatsappUrl(R.whatsappMessage)}
              event="whatsapp_click"
              market={marketId}
              location="oryn_responde_hero_whatsapp"
              className={buttonClass("svc", "lg", "w-full sm:w-auto")}
            >
              <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
              {R.ctaPrimary}
            </TrackedLink>
            <TrackedLink
              href={calUrl(null, "Quiero saber cómo funciona Oryn Responde")}
              event="cal_click"
              location="oryn_responde_hero_cal"
              className={buttonClass("onPlumSecondary", "lg", "w-full sm:w-auto")}
            >
              {CTA.call}
            </TrackedLink>
          </div>
        </ServiceHero>

        <ServiceWhat service={service} />
        <ServiceWhy service={service} />

        {/* Who it fits and what the owner does: short, scannable. */}
        <section aria-labelledby="responde-para-quien" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 id="responde-para-quien" className="text-2xl font-semibold text-ink sm:text-3xl">
                Pensado para negocios como el suyo
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {R.targetBusinesses.map((b) => (
                  <li key={b} className="rounded-full border border-[var(--svc)]/30 bg-[var(--svc-soft)] px-4 py-2 text-[15px] font-medium text-[var(--svc-ink)]">
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
                No necesita una página web nueva. Si ya tiene redes, Google Maps o un sitio, empezamos desde ahí.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-ink sm:text-3xl">Lo que necesitamos de usted</h2>
              <p className="mt-2 text-[15px] text-muted">Nosotros hacemos toda la parte técnica.</p>
              <ol className="mt-5 space-y-3.5 text-base leading-relaxed text-body">
                {R.ownerSteps.map((step, i) => (
                  <li key={step} className="flex gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--svc-soft)] text-sm font-semibold text-[var(--svc-ink)]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <details className="mt-6 text-[15px] text-body">
                <summary className="cursor-pointer select-none font-medium text-[var(--svc-ink)] hover:underline">Ver todo lo que incluye</summary>
                <ul className="mt-3 space-y-2.5 leading-relaxed">
                  {R.features.map((f) => (
                    <li key={f.title} className="flex gap-2.5">
                      <CheckCircle size={19} weight="duotone" className="mt-0.5 shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-ink">{f.title}.</span> {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </section>

        <ServiceOrderSection
          service="responde"
          serviceName={R.name}
          marketId={marketId}
          plansTitle="Dos planes según cuántos mensajes recibe"
          plansIntro={[
            `Instalación: ${R.pricing.implementationRange}, en un único pago. La mensualidad se paga aparte.`,
            R.pricing.provisionalNote,
          ]}
          plans={ORYN_RESPONDE_PLANS.map((p) => ({
            id: p.id,
            name: p.name,
            forWho: p.forWho,
            price: p.monthlyDisplay,
            priceNote: p.conversationsLabel,
            badge: p.badge,
            features: [p.conversationsLabel, ...R.features.slice(0, 4).map((f) => f.title)],
          }))}
          smallPrint={[R.channels.disclosure]}
          formTitle="Cuéntenos de su negocio"
          formIntro="Déjenos sus datos y le explicamos cómo funcionaría Oryn Responde en su caso. Sin costo ni compromiso."
          whatsappMessage={R.whatsappMessage}
          calSummary="Consulta sobre Oryn Responde"
        />

        <OtherServices current="responde" />
        <ClosingCta location="oryn_responde_closing" />
      </main>
      <Footer />
      <JsonLd data={serviceSchema({ name: R.name, description: metadata.description as string, path: "/oryn-responde" })} />
    </>
  );
}
