import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd, serviceSchema } from "@/components/seo/JsonLd";
import { Comparison } from "@/components/services/Comparison";
import { ServiceCards } from "@/components/services/ServiceCards";
import { ServiceQuiz } from "@/components/services/ServiceQuiz";
import { ServicesIntro } from "@/components/services/ServicesIntro";
import { getCurrentMarket } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";
import { getServices } from "@/lib/services-server";

export const revalidate = 300;

const DESCRIPTION =
  "Páginas web y Google, atención por WhatsApp y clientes que vuelven: tres servicios independientes para negocios en Santo Domingo y República Dominicana.";

export const metadata = pageMetadata({
  title: "Servicios | Páginas web, atención por WhatsApp y clientes que vuelven",
  description: DESCRIPTION,
  path: "/servicios",
});

export default async function ServiciosPage() {
  const [currentMarket, services] = await Promise.all([getCurrentMarket(), getServices()]);
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido">
        <ServicesIntro />
        <section aria-label="Los servicios" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 md:pt-10">
          <ServiceCards services={services} detailed />
        </section>
        <Comparison services={services} />
        <div className="pt-20 md:pt-28">
          <ServiceQuiz marketId={marketId} services={services} />
        </div>
        <ClosingCta location="servicios_closing" />
      </main>
      <Footer />
      <JsonLd data={serviceSchema({ name: "Servicios de Purple Cove Labs", description: DESCRIPTION, path: "/servicios" })} />
    </>
  );
}
