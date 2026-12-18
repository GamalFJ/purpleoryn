import type { Metadata } from "next";
import { BellRinging } from "@phosphor-icons/react/dist/ssr";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FrecuenteVersions } from "@/components/services/FrecuenteVersions";
import { ServiceHero } from "@/components/services/ServiceHero";
import { OtherServices, ServiceWhy } from "@/components/services/ServiceSections";
import { WaitlistSection } from "@/components/services/WaitlistSection";
import { buttonClass } from "@/components/ui/button";
import { getCurrentMarket } from "@/lib/market";
import { ORYN_FRECUENTE } from "@/lib/oryn-frecuente";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: ORYN_FRECUENTE.seo.title,
  description: ORYN_FRECUENTE.seo.description,
  path: "/oryn-frecuente",
});

const service = getService("frecuente");

// Announced, not on sale: same layout as the other service pages, with a
// waitlist form where the plan cards would be. No plans, no prices.
export default async function OrynFrecuentePage() {
  const currentMarket = await getCurrentMarket();
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido" className={service.scope}>
        <ServiceHero service={service} title={ORYN_FRECUENTE.hero.title} subtitle={ORYN_FRECUENTE.hero.subtitle} chips={service.chips}>
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-plum-ink ring-1 ring-white/25">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="animate-svc-ping absolute inline-flex h-full w-full rounded-full bg-[var(--svc-2)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--svc-2)]" />
              </span>
              Próximamente
            </span>
            <a href="#lista-de-espera" className={buttonClass("svc", "lg", "w-full sm:w-auto")}>
              <BellRinging size={20} weight="duotone" aria-hidden="true" />
              {ORYN_FRECUENTE.waitlist.submit}
            </a>
          </div>
        </ServiceHero>

        <FrecuenteVersions />
        <ServiceWhy service={service} />
        <WaitlistSection marketId={marketId} />

        <OtherServices current="frecuente" />
        <ClosingCta location="oryn_frecuente_closing" />
      </main>
      <Footer />
    </>
  );
}
