import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { OoWhatsAppButton } from "@/components/oryn-operations/OoButtons";
import { Reveal } from "@/components/oryn-operations/Reveal";
import { buttonClass } from "@/components/ui/button";
import { ORYN_OPERATIONS } from "@/lib/oryn-operations";

const O = ORYN_OPERATIONS;

// Home teaser for Oryn Operations, right after Oryn Responde. Deep plum with the
// violet light-wave photo behind a glass checklist; calmer than Oryn Responde.
export function OrynOperationsSection({ marketId }: { marketId: string }) {
  return (
    <section id="oryn-operations" aria-labelledby="oryn-operations-titulo" className="px-4 pt-16 sm:px-6 md:pt-28">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-plum px-5 py-10 text-plum-ink sm:px-10 sm:py-14 lg:px-14">
        <Image src={O.images.homeBackground} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="-z-20 object-cover opacity-70" />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-br from-plum via-plum/80 to-plum/40" />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-warm/50 bg-warm/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#fcd679]">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              {O.home.eyebrow}
            </span>
            <h2 id="oryn-operations-titulo" className="mt-4 max-w-[22ch] text-2xl font-semibold leading-tight xs:text-3xl sm:text-4xl">
              {O.home.title}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-plum-muted sm:text-lg">{O.home.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/oryn-operations" className={buttonClass("onPlum", "lg", "w-full sm:w-auto")}>
                {O.buttons.page}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <OoWhatsAppButton
                location="home_oryn_operations"
                marketId={marketId}
                variant="onPlumSecondary"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-[var(--radius-panel)] border border-plum-ink/15 bg-plum-ink/[0.06] p-6 backdrop-blur-md sm:p-7">
              <h3 className="text-lg font-semibold text-plum-ink">{O.does.title}</h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
                {O.does.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle size={20} weight="duotone" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-plum-muted">{O.does.note}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
