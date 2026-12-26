import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { DocumentCard } from "@/components/documents/DocumentCard";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RoadGrid } from "@/components/proceso/RoadGrid";
import { buttonClass } from "@/components/ui/button";
import { documentFor } from "@/lib/documents";
import { WHATSAPP_GENERAL, calUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { getServices } from "@/lib/services-server";
import { CTA } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cómo trabajamos",
  description:
    "El proceso de un proyecto en Purple Cove Labs, paso por paso: presentación, propuesta, aprobación escrita, pago inicial y configuración, construcción, revisión y entrega.",
  path: "/como-trabajamos",
});

// The same two actions at the start and at the end of the road, WhatsApp first.
// No closing block, so nothing competes with them.
function Actions({ location }: { location: string }) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <TrackedLink
        href={whatsappUrl(WHATSAPP_GENERAL)}
        event="whatsapp_click"
        market="do"
        location={location}
        className={buttonClass("primary", "lg", "w-full sm:w-auto")}
      >
        <WhatsappLogo size={22} weight="duotone" aria-hidden="true" />
        {CTA.whatsapp}
      </TrackedLink>
      <TrackedLink href={calUrl()} event="cal_click" location={location} className={buttonClass("secondary", "lg", "w-full sm:w-auto")}>
        {CTA.call}
      </TrackedLink>
    </div>
  );
}

export default async function ComoTrabajamosPage() {
  const services = await getServices();
  return (
    <>
      <Header />
      <main id="contenido">
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-16">
          <h1 className="text-gradient-brand pb-[0.1em] text-[2.35rem] font-semibold leading-[1.06] sm:text-5xl">
            Cómo trabajamos
          </h1>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-body">
            Todo inicia con una asesoría de diagnóstico, sin costo y sin compromiso. Desde la presentación del
            sistema en adelante, este es el camino que recorremos juntos. Siete pasos, sin sorpresas.
          </p>
          <Actions location="como_trabajamos_inicio" />
        </section>

        <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <RoadGrid />
        </div>

        <section aria-labelledby="documentos-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
          <h2 id="documentos-titulo" className="text-2xl font-semibold leading-tight sm:text-[1.75rem]">
            Lléveselo por escrito
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-body">
            La presentación de cada servicio, para verla con calma.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {services.map((s) => (
              <DocumentCard key={s.id} doc={documentFor(s)} location="como_trabajamos_docs" variant="compact" />
            ))}
          </div>
        </section>

        <section aria-labelledby="empezar-titulo" className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6">
          <h2 id="empezar-titulo" className="text-3xl font-semibold leading-tight sm:text-4xl">
            Ya conoce el camino
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-body">
            Escríbanos o agende su asesoría de 20 minutos, sin costo ni compromiso, y vemos qué le conviene.
          </p>
          <Actions location="como_trabajamos_final" />
        </section>
      </main>
      <Footer />
    </>
  );
}
