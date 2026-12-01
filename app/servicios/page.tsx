import { DownloadLink } from "@/components/documents/DownloadLink";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OrynRespondeShowcase } from "@/components/oryn-responde/OrynRespondeShowcase";
import { JsonLd, offerCatalogSchema } from "@/components/seo/JsonLd";
import { AddonSection } from "@/components/servicios/AddonSection";
import { HowItWorksSummary } from "@/components/servicios/HowItWorksSummary";
import { OfferBlock } from "@/components/servicios/OfferBlock";
import { LeadForm } from "@/components/servicios/LeadForm";
import { PlanSelectionProvider } from "@/components/servicios/PlanSelection";
import { TierComparison } from "@/components/servicios/TierComparison";
import { getAddons, getTiers } from "@/lib/content";
import { DOCUMENTS, documentMeta } from "@/lib/documents";
import { getCurrentMarket } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Planes y alcance",
  description:
    "Compare los planes Presencia, Conversión y Autoridad: sitio web, SEO local, Google Business Profile, analítica y agente de IA. Agende una asesoría para evaluar si califica para Oryn Presence.",
  path: "/servicios",
});

export default async function ServiciosPage() {
  const [tiers, addons, currentMarket] = await Promise.all([getTiers(), getAddons(), getCurrentMarket()]);
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido">
        <PlanSelectionProvider>
          <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-16">
            <h1 className="text-gradient-brand pb-[0.1em] text-[2.35rem] font-semibold leading-[1.06] sm:text-5xl">Planes y alcance</h1>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-body">
              Compare nuestros planes de Oryn Presence en lenguaje claro. Si ya tiene sitio web o redes activas y solo necesita mejorar la atención a sus mensajes, también puede ver{" "}
              <a href="#oryn-responde" className="font-semibold text-accent underline-offset-4 hover:underline">
                Oryn Responde
              </a>{" "}
              más abajo.
            </p>
            <p className="mt-3 text-[15px] text-muted">
              ¿Desea todo el detalle del sistema antes de agendar?{" "}
              <DownloadLink
                slug="oryn-presence"
                location="servicios_intro"
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                Descargue Oryn Presence
              </DownloadLink>{" "}
              ({documentMeta(DOCUMENTS["oryn-presence"])}).
            </p>
          </div>
          <TierComparison tiers={tiers} />
          <HowItWorksSummary />
          <OrynRespondeShowcase marketId={marketId} locationPrefix="servicios_oryn_responde" />
          <AddonSection addons={addons} marketId={marketId} />
          <OfferBlock />
          <LeadForm tiers={tiers} addons={addons} marketId={marketId} />
        </PlanSelectionProvider>
        <ClosingCta location="servicios_closing" />
      </main>
      <Footer />
      <JsonLd data={offerCatalogSchema(tiers, addons)} />
    </>
  );
}
