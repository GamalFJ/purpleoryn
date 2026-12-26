import Link from "next/link";
import { Sparkle, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { HeroScene } from "@/components/home/HeroScene";
import { buttonClass } from "@/components/ui/button";
import { WHATSAPP_GENERAL, calUrl, whatsappUrl } from "@/lib/links";
import { getSeasonalState } from "@/lib/seasonal";
import type { Service } from "@/lib/services";
import { CTA } from "@/lib/site";

// One color per sentence of the headline, in the order of the promise:
// found, answered, coming back. --svc-ink is the AA-safe shade of each.
const INKS = ["svc-presence", "svc-operations", "svc-frecuente"];

// Same opening as /servicios: light paper, three slow color lights, a large
// Bricolage headline. The headline is editable, so it is split by sentence.
export function HomeHero({
  headline,
  subheadline,
  services,
  marketId,
}: {
  headline: string;
  subheadline: string;
  services: readonly Service[];
  marketId: string;
}) {
  const seasonal = getSeasonalState("dr");
  const sentences = headline.split(/(?<=[.!?])\s+/).filter(Boolean);

  return (
    <section id="inicio-hero" aria-labelledby="inicio-titulo" className="relative isolate overflow-hidden px-4 pb-8 pt-10 sm:px-6 md:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
        <div className="animate-drift absolute -left-24 -top-24 h-[24rem] w-[24rem] rounded-full bg-[#2563eb]/25 blur-3xl" />
        <div className="animate-drift absolute -top-32 left-[38%] h-[22rem] w-[22rem] rounded-full bg-[#059669]/22 blur-3xl [--drift-x:-50px] [--drift-y:40px] [animation-duration:19s]" />
        <div className="animate-drift absolute -right-16 -top-16 h-[24rem] w-[24rem] rounded-full bg-[#ea580c]/22 blur-3xl [--drift-x:-30px] [animation-duration:22s]" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          {seasonal.isChristmas && seasonal.greetingBadge && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-warm-line/60 bg-warm-soft/80 px-3.5 py-1.5 text-xs font-semibold text-warm-ink">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              {seasonal.greetingBadge}
            </p>
          )}
          {/* Each sentence is an inline block, so it breaks between promises. */}
          <h1 id="inicio-titulo" className="max-w-[22ch] text-[2.5rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.1rem]">
            {sentences.map((s, i) => (
              <span key={i} className={`${INKS[i % INKS.length]} mr-[0.25em] inline-block`}>
                <span className="text-[var(--svc-ink)]">{s}</span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-body">{subheadline}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={whatsappUrl(WHATSAPP_GENERAL)}
              event="whatsapp_click"
              market={marketId}
              location="hero"
              className={buttonClass("primary", "lg", "w-full sm:w-auto")}
            >
              <WhatsappLogo size={22} weight="duotone" aria-hidden="true" />
              {CTA.whatsapp}
            </TrackedLink>
            <TrackedLink href={calUrl()} event="cal_click" location="hero" className={buttonClass("secondary", "lg", "w-full sm:w-auto")}>
              {CTA.call}
            </TrackedLink>
          </div>
          <p className="mt-3 text-sm text-muted">La asesoría es gratis: 20 minutos, por video y sin compromiso.</p>
          <Link
            href="/servicios#cuestionario"
            className="mt-1 inline-flex min-h-11 items-center text-[15px] font-medium text-accent underline-offset-4 hover:underline"
          >
            ¿No sabe cuál elegir? Responda 5 preguntas
          </Link>
        </div>
        <HeroScene services={services} />
      </div>
    </section>
  );
}
