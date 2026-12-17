import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { JsonLd, offerCatalogSchema } from "@/components/seo/JsonLd";
import { ServiceHero } from "@/components/services/ServiceHero";
import { OtherServices, ServiceWhat, ServiceWhy } from "@/components/services/ServiceSections";
import { AddonSection } from "@/components/servicios/AddonSection";
import { LeadForm } from "@/components/servicios/LeadForm";
import { OfferBlock } from "@/components/servicios/OfferBlock";
import { PlanSelectionProvider } from "@/components/servicios/PlanSelection";
import { TierComparison } from "@/components/servicios/TierComparison";
import { buttonClass } from "@/components/ui/button";
import { getAddons, getTiers } from "@/lib/content";
import { calUrl } from "@/lib/links";
import { getCurrentMarket } from "@/lib/market";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { CTA } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Oryn Presence | Página web y presencia en Google",
  description:
    "Su página web, su ficha en Google y un asistente que atiende a sus visitantes. Compare los planes Presencia, Conversión y Autoridad y agende una asesoría.",
  path: "/oryn-presence",
});

const service = getService("presence");

export default async function OrynPresencePage() {
  const [tiers, addons, currentMarket] = await Promise.all([getTiers(), getAddons(), getCurrentMarket()]);
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido" className={service.scope}>
        <ServiceHero
          service={service}
          title={service.tagline}
          subtitle="Le armamos su página web, dejamos su negocio listo en Google y ponemos un asistente a atender a quien lo visite."
          chips={service.chips}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="#comparacion" className={buttonClass("svc", "lg", "w-full sm:w-auto")}>
              {CTA.plan}
            </Link>
            <TrackedLink
              href={calUrl(null, "Consulta sobre Oryn Presence")}
              event="cal_click"
              location="oryn_presence_hero"
              className={buttonClass("onPlumSecondary", "lg", "w-full sm:w-auto")}
            >
              {CTA.call}
            </TrackedLink>
          </div>
        </ServiceHero>

        <ServiceWhat service={service} />
        <ServiceWhy service={service} />

        <PlanSelectionProvider>
          <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
            <h2 className="max-w-[22ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">Elija el plan de su negocio</h2>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-body">
              Son tres planes. Cada uno incluye todo lo del anterior y suma más. Si no está seguro, agende una asesoría y lo vemos juntos.
            </p>
          </div>
          <TierComparison tiers={tiers} />
          <AddonSection addons={addons} marketId={marketId} />
          <OfferBlock />
          <LeadForm tiers={tiers} addons={addons} marketId={marketId} />
        </PlanSelectionProvider>

        <OtherServices current="presence" />
        <ClosingCta location="oryn_presence_closing" />
      </main>
      <Footer />
      <JsonLd data={offerCatalogSchema(tiers, addons)} />
    </>
  );
}
