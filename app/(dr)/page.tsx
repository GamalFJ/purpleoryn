import { About } from "@/components/home/About";
import { Faq } from "@/components/home/Faq";
import { HomeHero } from "@/components/home/HomeHero";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { SeeItWorking } from "@/components/home/SeeItWorking";
import { Situations } from "@/components/home/Situations";
import { ThreeSteps } from "@/components/home/ThreeSteps";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ServiceCards } from "@/components/services/ServiceCards";
import { getPortfolio, getSiteSettings } from "@/lib/content";
import { getCurrentMarket } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";
import { getServices } from "@/lib/services-server";

// Admin edits call revalidatePath; this is the safety net.
export const revalidate = 300;

export const metadata = pageMetadata({
  // The root layout title template does not apply to its own segment.
  title: "Purple Cove Labs | Páginas web, atención por WhatsApp y clientes que vuelven",
  description:
    "Páginas web que se encuentran en Google, atención por WhatsApp y programas para que sus clientes vuelvan, para negocios en Santo Domingo y República Dominicana. Asesoría gratis de 20 minutos.",
  path: "/",
});

export default async function HomePage() {
  const [settings, portfolio, currentMarket, services] = await Promise.all([
    getSiteSettings(),
    getPortfolio(3),
    getCurrentMarket(),
    getServices(),
  ]);

  return (
    <>
      <Header />
      <main id="contenido">
        <HomeHero headline={settings.heroHeadline} subheadline={settings.heroSubheadline} services={services} />
        <section aria-label="Los servicios" className="mx-auto max-w-6xl px-4 sm:px-6">
          <ServiceCards services={services} />
        </section>
        <Situations services={services} />
        <SeeItWorking services={services} />
        <ThreeSteps />
        <PortfolioPreview items={portfolio} />
        <About settings={settings} marketId={currentMarket.market?.id ?? "do"} />
        <Faq services={services} />
        <ClosingCta location="home_closing" />
      </main>
      <Footer />
    </>
  );
}
