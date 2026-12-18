import type { Metadata } from "next";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FlowScene } from "@/components/oryn-operations/FlowScene";
import { OoButtons } from "@/components/oryn-operations/OoButtons";
import { PdfCard } from "@/components/oryn-operations/PdfCard";
import { JsonLd, faqSchema, serviceSchema } from "@/components/seo/JsonLd";
import { OperationsAudience } from "@/components/oryn-operations/OperationsAudience";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceOrderSection } from "@/components/services/ServiceOrderSection";
import { OtherServices, ServiceWhat, ServiceWhy } from "@/components/services/ServiceSections";
import { Accordion } from "@/components/ui/Accordion";
import { getCurrentMarket } from "@/lib/market";
import { ORYN_OPERATIONS, ORYN_OPERATIONS_FAQ, ORYN_OPERATIONS_PLANS } from "@/lib/oryn-operations";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/oryn-operations";
const O = ORYN_OPERATIONS;

export const metadata: Metadata = pageMetadata({
  title: O.seo.title,
  description: O.seo.description,
  path: PATH,
});

const service = getService("operations");

export default async function OrynOperationsPage() {
  const currentMarket = await getCurrentMarket();
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido" className={service.scope}>
        <ServiceHero
          service={service}
          title={O.hero.title}
          subtitle={`${service.tagline} Nosotros la instalamos, la operamos y la mantenemos.`}
          chips={O.audience.chips}
        >
          <OoButtons location="oryn_operations_hero" marketId={marketId} tone="plum" />
        </ServiceHero>

        <ServiceWhat service={service} />

        <OperationsAudience />

        {/* One request, start to finish: the one visual that explains the service. */}
        <FlowScene title={O.flow.title} steps={O.flow.steps} caption={O.flow.caption} />

        <ServiceWhy service={service} />

        <ServiceOrderSection
          service="operations"
          serviceName={O.name}
          marketId={marketId}
          plansTitle={O.plans.title}
          plansIntro={[O.plans.below]}
          plans={ORYN_OPERATIONS_PLANS.map((p) => ({
            id: p.id,
            name: p.name,
            forWho: p.forWho,
            price: O.plans.priceLabel,
            priceNote: "Le explicamos instalación y mensualidad en la asesoría.",
            badge: p.badge,
            features: p.features,
          }))}
          smallPrint={[O.plans.smallPrint]}
          formTitle="Cuéntenos de su empresa"
          formIntro="Déjenos sus datos y le decimos qué plan le conviene según su volumen de clientes. Sin costo ni compromiso."
          whatsappMessage="Hola Purple Cove Labs, quiero saber cómo funciona Oryn Operations para mi empresa."
          calSummary="Consulta sobre Oryn Operations"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PdfCard href={O.pdf} title={O.name} />
        </div>

        <section aria-labelledby="oo-faq-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <h2 id="oo-faq-titulo" className="text-3xl font-semibold sm:text-4xl">
              {O.faqTitle}
            </h2>
            <Accordion items={ORYN_OPERATIONS_FAQ.map(({ q, a }, i) => ({ id: `oo-faq-${i}`, title: q, content: <p>{a}</p> }))} />
          </div>
        </section>

        <OtherServices current="operations" />
        <ClosingCta location="oryn_operations_closing" />
      </main>
      <Footer />
      <JsonLd data={serviceSchema({ name: O.name, description: O.seo.description, path: PATH })} />
      <JsonLd data={faqSchema([...ORYN_OPERATIONS_FAQ])} />
    </>
  );
}
