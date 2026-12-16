import Link from "next/link";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/content";
import { calUrl } from "@/lib/links";
import { getSeasonalState } from "@/lib/seasonal";
import { CTA } from "@/lib/site";
import { HeroImageMotion } from "./HeroImageMotion";
import { HeroVideo } from "./HeroVideo";
import { cn } from "@/lib/cn";
import { HeroPeek } from "./HeroPeek";
import { RotatingWord } from "./RotatingWord";

const DESCRIPTORS = ["creativo", "confiable", "rápido", "estratégico"];

// Ambient loop (DR only): a slow push-in over the Santo Domingo waterfront photo,
// played forward then back so it loops without a jump. Set to null to fall back
// to the color wash. Files live in public/media/hero/.
const HERO_VIDEO: { webm?: string; mp4: string; poster: string } | null = {
  webm: "/media/hero/hero.webm",
  mp4: "/media/hero/hero.mp4",
  poster: "/media/hero/poster.webp",
};

export function Hero({ settings }: { settings: SiteSettings }) {
  const seasonal = getSeasonalState("dr");

  return (
    <div className={cn("relative isolate overflow-hidden", HERO_VIDEO && "hero-night bg-plum pb-10 text-ink md:pb-0")}>
      {HERO_VIDEO && (
        <>
          <HeroVideo {...HERO_VIDEO} />
          {/* Darkens the footage enough for AA text contrast on the left. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-plum via-plum/80 to-plum/35" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-plum to-transparent" />
        </>
      )}
      {/* Ambient color wash: slow drift, static under reduced motion. */}
      <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]", HERO_VIDEO && "hidden")}>
        <div className="animate-drift absolute -left-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-3xl" />
        <div
          className="animate-drift absolute -top-10 right-[8%] h-[22rem] w-[22rem] rounded-full bg-fuchsia/15 blur-3xl [--drift-x:-60px] [--drift-y:40px] [animation-duration:19s]"
        />
        <div
          className={`animate-drift absolute bottom-[-8rem] left-[30%] h-[20rem] w-[20rem] rounded-full blur-3xl [--drift-x:50px] [--drift-y:-20px] [animation-duration:22s] ${
            seasonal.isChristmas ? "bg-warm/25" : "bg-warm/15"
          }`}
        />
        <div className="animate-drift absolute bottom-[-6rem] right-[-4rem] h-[18rem] w-[18rem] rounded-full bg-teal/15 blur-3xl [--drift-x:-30px] [animation-duration:18s]" />
      </div>
      <section className="mx-auto grid max-w-6xl items-end gap-10 px-4 pt-10 sm:px-6 md:grid-cols-[1.35fr_0.65fr] md:gap-12 md:pt-16">
        <div className="pb-2 md:pb-16">
          {seasonal.isChristmas && seasonal.greetingBadge && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-warm-line/60 bg-warm-soft/80 px-3.5 py-1.5 text-xs font-semibold text-warm-ink">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              <span>{seasonal.greetingBadge}</span>
            </p>
          )}
          <p className="mb-4 text-lg font-medium text-ink">
            <span className="sr-only">Para su negocio, un socio {DESCRIPTORS.slice(0, -1).join(", ")} y {DESCRIPTORS.at(-1)}.</span>
            {/* The word ends the line, so shorter words leave no visible gap. */}
            <span aria-hidden="true">
              Para su negocio, un socio <RotatingWord words={DESCRIPTORS} />
            </span>
          </p>
          {/* pb keeps descenders inside the clipped gradient. */}
          <h1 className="text-gradient-brand pb-[0.1em] text-[1.85rem] xs:text-[2.25rem] font-semibold leading-[1.08] sm:text-[2.75rem] lg:text-[3.25rem] break-words">
            {settings.heroHeadline}
          </h1>
          <p className="mt-4 sm:mt-5 max-w-[46ch] text-base sm:text-lg leading-relaxed text-body">{settings.heroSubheadline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/servicios#elegir-plan" className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
              {CTA.plan}
            </Link>
            <TrackedLink href={calUrl()} event="cal_click" location="hero" className={buttonClass("secondary", "lg", "w-full sm:w-auto")}>
              {CTA.call}
            </TrackedLink>
          </div>
        </div>

        <HeroImageMotion>
          <HeroPeek src={settings.heroImageUrl} />
        </HeroImageMotion>
      </section>
    </div>
  );
}
