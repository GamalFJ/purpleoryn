import { redirect } from "next/navigation";
import { CalendarCheck, BellRinging, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { DocumentCard } from "@/components/documents/DocumentCard";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd, faqSchema, serviceSchema } from "@/components/seo/JsonLd";
import { BeforeAfter } from "@/components/services/BeforeAfter";
import { FlowScene } from "@/components/services/FlowScene";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { FrecuenteVersions, IdealFor, ServiceQuantities, ServiceScope } from "@/components/services/ServiceScope";
import { OtherServices } from "@/components/services/ServiceSections";
import { ServicePayment } from "@/components/services/ServicePayment";
import { StickyCta } from "@/components/services/StickyCta";
import { Accordion } from "@/components/ui/Accordion";
import { buttonClass } from "@/components/ui/button";
import { getPortfolio } from "@/lib/content";
import { documentFor } from "@/lib/documents";
import { serviceFaq } from "@/lib/faq";
import { calUrl, whatsappUrl } from "@/lib/links";
import { getCurrentMarket } from "@/lib/market";
import { isComingSoon, whatsappMessage, type ServiceId } from "@/lib/services";
import { getService, getServices } from "@/lib/services-server";
import { CTA } from "@/lib/site";

// The one template for the three service pages. Everything it says comes from
// the services source, so the admin's edits and availability apply at once.
export async function ServicePage({ id }: { id: ServiceId }) {
  const [service, services, currentMarket, portfolio] = await Promise.all([
    getService(id),
    getServices(),
    getCurrentMarket(),
    id === "presence" ? getPortfolio(3) : Promise.resolve([]),
  ]);
  if (service.availability === "hidden") redirect("/servicios");

  const marketId = currentMarket.market?.id ?? "do";
  const soon = isComingSoon(service);
  const doc = documentFor(service);
  const faq = serviceFaq(service);

  const heroWhatsapp = (
    <TrackedLink
      href={whatsappUrl(whatsappMessage(id))}
      event="whatsapp_click"
      market={marketId}
      service={id}
      location={`${id}_hero`}
      className={buttonClass(soon ? "onPlumSecondary" : "svc", "lg", "w-full sm:w-auto")}
    >
      <WhatsappLogo size={22} weight="duotone" aria-hidden="true" />
      {CTA.whatsapp}
    </TrackedLink>
  );

  return (
    <>
      <Header />
      <main id="contenido" className={service.scope}>
        <ServiceHero service={service}>
          <div className="flex flex-col gap-3 sm:flex-row">
            {soon ? (
              <>
                <a href="#solicitar" className={buttonClass("svc", "lg", "w-full sm:w-auto")}>
                  <BellRinging size={20} weight="duotone" aria-hidden="true" />
                  Quiero ser de los primeros
                </a>
                {heroWhatsapp}
              </>
            ) : (
              <>
                {heroWhatsapp}
                <TrackedLink href={calUrl(id)} event="cal_click" service={id} location={`${id}_hero`} className={buttonClass("onPlumSecondary", "lg", "w-full sm:w-auto")}>
                  <CalendarCheck size={20} weight="duotone" aria-hidden="true" />
                  {CTA.call}
                </TrackedLink>
              </>
            )}
          </div>
        </ServiceHero>

        <BeforeAfter service={id} serviceName={service.name} />
        <ServiceScope service={service} />
        {id === "operations" && <FlowScene />}
        <ServiceQuantities service={service} />
        {!soon && <ServicePayment />}
        {id === "frecuente" && <FrecuenteVersions />}
        <IdealFor service={service} />
        {portfolio.length > 0 && <PortfolioPreview items={portfolio} title="Páginas que ya hicimos" />}

        <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <DocumentCard doc={doc} location={`${id}_before_form`} />
        </div>
        <ServiceLeadForm service={id} serviceName={service.name} earlyList={soon} marketId={marketId} />

        <section aria-labelledby="faq-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <h2 id="faq-titulo" className="text-3xl font-semibold sm:text-4xl">
              Preguntas sobre {service.name}
            </h2>
            <Accordion items={faq.map((f) => ({ id: f.id, title: f.q, content: <p>{f.a}</p> }))} />
          </div>
        </section>

        <OtherServices current={id} services={services} />
        <ClosingCta location={`${id}_closing`} service={id} earlyList={soon} />
      </main>
      <StickyCta
        service={id}
        marketId={marketId}
        heroId="servicio-hero"
        hideOnId="solicitar"
        callHref={soon ? undefined : calUrl(id)}
        whatsappHref={whatsappUrl(whatsappMessage(id))}
      />
      <Footer />
      <JsonLd data={serviceSchema({ name: service.name, description: service.outcome, path: service.href })} />
      <JsonLd data={faqSchema(faq)} />
    </>
  );
}
