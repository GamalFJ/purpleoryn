import { headers } from "next/headers";
import Link from "next/link";
import { CheckCircle, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { DownloadLink } from "@/components/documents/DownloadLink";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { buttonClass } from "@/components/ui/button";
import { documentFor } from "@/lib/documents";
import { calUrl, whatsappUrl, WHATSAPP_GENERAL } from "@/lib/links";
import { getCurrentMarket } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";
import { isServiceId, whatsappMessage } from "@/lib/services";
import { getService, getServices } from "@/lib/services-server";
import { CTA } from "@/lib/site";
import { LeadConversion } from "./LeadConversion";

type SearchParams = Promise<{ servicio?: string; origen?: string; plan?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const { origen } = await searchParams;
  const fromCall = origen === "llamada";
  return pageMetadata({
    title: fromCall ? "Llamada agendada" : "Recibimos sus datos",
    description: fromCall ? "Su llamada quedó agendada." : "Recibimos sus datos.",
    path: "/gracias",
    noIndex: true,
  });
}

// Three arrivals: after the consultation form (?servicio=), after joining the
// early list (&origen=lista) and after booking a call (?origen=llamada). Old
// ?plan= links were Oryn Presence plans.
export default async function GraciasPage({ searchParams }: { searchParams: SearchParams }) {
  const { servicio, origen, plan } = await searchParams;
  const id = isServiceId(servicio) ? servicio : plan ? "presence" : null;
  const [currentMarket, services, service] = await Promise.all([getCurrentMarket((await headers()).get("x-market") ?? "dr"), getServices(), id ? getService(id) : null]);
  const marketId = currentMarket.market?.id ?? "do";
  const fromCall = origen === "llamada";
  const earlyList = origen === "lista" && service !== null;
  const whatsapp = (
    <TrackedLink
      href={whatsappUrl(id ? whatsappMessage(id) : WHATSAPP_GENERAL)}
      event="whatsapp_click"
      market={marketId}
      service={id ?? undefined}
      location="gracias"
      className={buttonClass("secondary", "lg")}
    >
      {CTA.whatsapp}
    </TrackedLink>
  );

  return (
    <>
      <Header />
      <main id="contenido" className={`mx-auto max-w-3xl px-4 pb-24 pt-12 sm:px-6 md:pt-20 ${service?.scope ?? ""}`}>
        {!fromCall && <LeadConversion service={id ?? undefined} />}
        <CheckCircle size={44} weight="duotone" className="text-success" aria-hidden="true" />

        {fromCall ? (
          <>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Su llamada está agendada</h1>
            <p className="mt-4 text-lg leading-relaxed text-body">
              Le llegará la confirmación por correo con el enlace de la reunión. Si necesita cambiar la hora, use el enlace de ese correo.
            </p>
            <Link href="/servicios" className={buttonClass("secondary", "lg", "mt-8")}>
              {CTA.explore}
            </Link>
          </>
        ) : earlyList ? (
          <>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Quedó en la lista</h1>
            <p className="mt-4 text-lg leading-relaxed text-body">Le escribimos por WhatsApp cuando abra.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DownloadLink slug={documentFor(service).slug} location="gracias" className={buttonClass("svc", "lg")}>
                <DownloadSimple size={20} weight="bold" aria-hidden="true" />
                Descargar la presentación
              </DownloadLink>
              {whatsapp}
            </div>
            <ul className="mt-10 space-y-3">
              {services
                .filter((s) => s.id !== service.id)
                .map((s) => (
                  <li key={s.id} className={s.scope}>
                    <Link href={s.href} className="font-semibold text-[var(--svc-ink)] underline underline-offset-4">
                      {s.name}
                    </Link>
                    <span className="text-body">: {s.tagline}</span>
                  </li>
                ))}
            </ul>
          </>
        ) : (
          <>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Recibimos sus datos</h1>
            <p className="mt-4 text-lg leading-relaxed text-body">Elija el día y la hora que mejor le queden.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href={calUrl(id)} event="cal_click" location="gracias" service={id ?? undefined} className={buttonClass(id ? "svc" : "primary", "lg")}>
                {CTA.call}
              </TrackedLink>
              {whatsapp}
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
