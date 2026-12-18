import { ClosingCta } from "@/components/layout/ClosingCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ServiceCards } from "@/components/services/ServiceCards";
import { ServiceQuiz } from "@/components/services/ServiceQuiz";
import { ServicesIntro } from "@/components/services/ServicesIntro";
import { getCurrentMarket } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Servicios",
  description:
    "Oryn Presence, Oryn Operations y Oryn Frecuente (próximamente): servicios para negocios en República Dominicana. Elija el suyo o responda cinco preguntas y le decimos cuál le conviene.",
  path: "/servicios",
});

// Chooser only. Each service has its own page with its own plans and form.
export default async function ServiciosPage() {
  const currentMarket = await getCurrentMarket();
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido">
        <ServicesIntro />
        <section aria-label="Los tres servicios" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 md:pt-10">
          <ServiceCards detailed />
        </section>
        <div className="pt-20 md:pt-28">
          <ServiceQuiz marketId={marketId} />
        </div>
        <ClosingCta location="servicios_closing" />
      </main>
      <Footer />
    </>
  );
}
