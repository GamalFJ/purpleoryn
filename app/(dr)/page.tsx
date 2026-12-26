import Link from "next/link";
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
import { StickyCta } from "@/components/services/StickyCta";
import { getPortfolio, getSiteSettings } from "@/lib/content";
import { WHATSAPP_GENERAL, calUrl, whatsappUrl } from "@/lib/links";
import { getCurrentMarket } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";
import { isComingSoon } from "@/lib/services";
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
  const marketId = currentMarket.market?.id ?? "do";
  // The home page sells what can be bought today. A service that is still
  // "coming soon" gets one link, and joins everything once the admin opens it.
  const available = services.filter((s) => !isComingSoon(s));
  const soon = services.filter(isComingSoon);

  return (
    <>
      <Header />
      <main id="contenido">
        <HomeHero headline={settings.heroHeadline} subheadline={settings.heroSubheadline} services={available} marketId={marketId} />
        <section aria-label="Los servicios" className="mx-auto max-w-6xl px-4 sm:px-6">
          <ServiceCards services={available} />
          {soon.map((s) => (
            <p key={s.id} className="mt-6 text-[15px] text-body">
              Próximamente:{" "}
              <Link href={s.href} className={`${s.scope} inline-flex min-h-11 items-center font-semibold text-[var(--svc-ink)] underline underline-offset-4`}>
                {s.name}
              </Link>
            </p>
          ))}
        </section>
        <Situations services={available} />
        <SeeItWorking services={available} />
        <ThreeSteps />
        <PortfolioPreview items={portfolio} />
        <About settings={settings} marketId={marketId} />
        <Faq services={available} />
        <ClosingCta location="home_closing" />
      </main>
      <StickyCta marketId={marketId} heroId="inicio-hero" hideOnId="cierre" callHref={calUrl()} whatsappHref={whatsappUrl(WHATSAPP_GENERAL)} />
      <Footer />
    </>
  );
}
