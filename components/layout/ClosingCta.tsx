import { RocketLaunch, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { calUrl, whatsappUrl, WHATSAPP_GENERAL } from "@/lib/links";
import { whatsappMessage, type ServiceId } from "@/lib/services";
import { CTA } from "@/lib/site";

// The single deep-plum block on the page, lit by drifting color glows. On a
// service page the buttons carry that service. WhatsApp leads; while the
// service is coming soon the early list does.
export function ClosingCta({ location, service, earlyList = false }: { location: string; service?: ServiceId; earlyList?: boolean }) {
  const whatsapp = (
    <TrackedLink
      href={whatsappUrl(service ? whatsappMessage(service) : WHATSAPP_GENERAL)}
      event="whatsapp_click"
      market="do"
      service={service}
      location={location}
      className={buttonClass(earlyList ? "onPlumSecondary" : "onPlum", "lg", "w-full sm:w-auto")}
    >
      <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
      {CTA.whatsapp}
    </TrackedLink>
  );

  return (
    <section id="cierre" aria-labelledby="cierre-titulo" className="px-4 pb-16 pt-24 sm:px-6 md:pt-32">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-plum px-5 py-10 text-plum-ink sm:px-12 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#2563eb]/35 blur-3xl" />
          <div className="animate-drift absolute -bottom-28 right-1/3 h-72 w-72 rounded-full bg-[#059669]/30 blur-3xl [--drift-x:-50px] [animation-duration:20s]" />
          <div className="animate-drift absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#ea580c]/30 blur-3xl [--drift-x:40px] [--drift-y:-40px] [animation-duration:24s]" />
        </div>
        <span className="animate-float mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-plum-accent to-[#f0abfc] text-plum shadow-[0_12px_30px_-12px_rgb(185_138_255/0.8)]">
          <RocketLaunch size={30} weight="duotone" aria-hidden="true" />
        </span>
        <h2 id="cierre-titulo" className="max-w-[22ch] break-words text-2xl font-semibold leading-tight text-plum-ink xs:text-3xl sm:text-[2.6rem]">
          ¿Conversamos?
        </h2>
        <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-plum-muted sm:text-lg">
          {earlyList
            ? "Déjenos sus datos y le escribimos primero a usted cuando abra."
            : "Cuéntenos de su negocio y le decimos cuál le conviene."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {earlyList ? (
            <>
              <a href="#solicitar" className={buttonClass("onPlum", "lg", "w-full sm:w-auto")}>
                Quiero ser de los primeros
              </a>
              {whatsapp}
            </>
          ) : (
            <>
              {whatsapp}
              <TrackedLink href={calUrl(service)} event="cal_click" service={service} location={location} className={buttonClass("onPlumSecondary", "lg", "w-full sm:w-auto")}>
                {CTA.call}
              </TrackedLink>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
