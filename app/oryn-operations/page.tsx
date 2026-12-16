import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowsClockwise,
  BellRinging,
  CalendarCheck,
  ChatCircleDots,
  CheckCircle,
  ClipboardText,
  Drop,
  HouseLine,
  Lightning,
  Snowflake,
  UsersThree,
  Gear,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FlowScene } from "@/components/oryn-operations/FlowScene";
import { HowSteps } from "@/components/oryn-operations/HowSteps";
import { OoButtons, OoWhatsAppButton } from "@/components/oryn-operations/OoButtons";
import { PdfCard } from "@/components/oryn-operations/PdfCard";
import { Reveal } from "@/components/oryn-operations/Reveal";
import { JsonLd, faqSchema, serviceSchema } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { cn } from "@/lib/cn";
import { getCurrentMarket } from "@/lib/market";
import {
  ORYN_OPERATIONS,
  ORYN_OPERATIONS_FAQ,
  ORYN_OPERATIONS_PLANS,
  SERVICE_COMPARISON,
} from "@/lib/oryn-operations";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/oryn-operations";
const O = ORYN_OPERATIONS;

export const metadata: Metadata = pageMetadata({
  title: O.seo.title,
  description: O.seo.description,
  path: PATH,
});

const DOES_ICONS: Icon[] = [ChatCircleDots, ClipboardText, CalendarCheck, ArrowsClockwise, BellRinging];
const CHIP_ICONS: Icon[] = [Snowflake, Drop, Lightning, HouseLine];

export default async function OrynOperationsPage() {
  const currentMarket = await getCurrentMarket();
  const marketId = currentMarket.market?.id ?? "do";

  return (
    <>
      <Header />
      <main id="contenido">
        {/* 1. Hero */}
        <section aria-labelledby="oo-hero-titulo" className="px-4 pt-6 sm:px-6 md:pt-10">
          <div className="relative isolate mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[28px] bg-plum px-5 py-10 text-plum-ink sm:px-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="animate-drift absolute -left-24 -top-24 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />
              <div className="animate-drift absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-warm/20 blur-3xl [--drift-x:-40px] [animation-duration:22s]" />
            </div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal">{O.hero.eyebrow}</p>
              <h1 id="oo-hero-titulo" className="mt-3 max-w-[16ch] text-[2.25rem] font-semibold leading-[1.06] text-plum-ink sm:text-5xl lg:text-[3.4rem]">
                {O.hero.title}
              </h1>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-plum-muted">{O.hero.subtitle}</p>
              <div className="mt-8">
                <OoButtons location="oryn_operations_hero" marketId={marketId} tone="plum" />
              </div>
            </Reveal>
            <Reveal delay={0.15} className="relative mx-auto w-full max-w-[360px] lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] ring-1 ring-plum-ink/10">
                <Image src={O.images.hero} alt="" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. Problem */}
        <section aria-labelledby="oo-problema-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <Reveal className="relative mx-auto w-full max-w-[340px] md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-panel)]">
                <Image src={O.images.problem} alt="" fill sizes="(min-width: 768px) 35vw, 90vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="oo-problema-titulo" className="max-w-[26ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {O.problem.title}
              </h2>
              <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-body">{O.problem.paragraphs[0]}</p>
              <p className="mt-4 max-w-[56ch] border-l-2 border-teal pl-4 text-lg font-medium leading-relaxed text-ink">
                {O.problem.paragraphs[1]}
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3. What it does */}
        <section aria-labelledby="oo-hace-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <h2 id="oo-hace-titulo" className="text-3xl font-semibold text-ink sm:text-4xl">
            {O.does.title}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {O.does.items.map((item, i) => {
              const ItemIcon = DOES_ICONS[i] ?? CheckCircle;
              return (
                <li key={item}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <div className="group h-full rounded-[var(--radius-panel)] border border-line bg-surface p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-teal/50 motion-reduce:transition-none">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal-ink ring-1 ring-inset ring-teal/25 transition-transform duration-300 group-hover:-rotate-6">
                        <ItemIcon size={24} weight="duotone" aria-hidden="true" />
                      </span>
                      <p className="mt-4 text-base font-semibold leading-snug text-ink">{item}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-muted">{O.does.note}</p>
        </section>

        {/* 4. One request, start to finish */}
        <FlowScene title={O.flow.title} steps={O.flow.steps} caption={O.flow.caption} />

        {/* 5. How it works */}
        <section aria-labelledby="oo-como-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
            <div>
              <h2 id="oo-como-titulo" className="max-w-[22ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {O.how.title}
              </h2>
              <p className="mt-4 text-lg text-body">{O.how.text}</p>
              <HowSteps steps={O.how.steps} />
            </div>
            <Reveal delay={0.1} className="relative mx-auto w-full max-w-[340px] md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-panel)]">
                <Image src={O.images.how} alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. What stays with the client's team */}
        <section aria-labelledby="oo-mando-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <h2 id="oo-mando-titulo" className="text-3xl font-semibold text-ink sm:text-4xl">
            {O.control.title}
          </h2>
          <p className="mt-4 max-w-[56ch] text-lg text-body">{O.control.text}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { col: O.control.system, icon: Gear, tone: "teal" as const },
              { col: O.control.team, icon: UsersThree, tone: "warm" as const },
            ].map(({ col, icon: ColIcon, tone }, ci) => (
              <Reveal key={col.label} delay={ci * 0.1} className="h-full">
                <div
                  className={cn(
                    "h-full rounded-[var(--radius-panel)] border bg-surface p-6 sm:p-8",
                    tone === "teal" ? "border-teal/35" : "border-warm/45",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-inset",
                        tone === "teal" ? "bg-teal-soft text-teal-ink ring-teal/25" : "bg-warm-soft text-warm-ink ring-warm/30",
                      )}
                    >
                      <ColIcon size={24} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold text-ink">{col.label}</h3>
                  </div>
                  <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-body">
                    {col.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <CheckCircle
                          size={19}
                          weight="duotone"
                          className={cn("mt-0.5 shrink-0", tone === "teal" ? "text-teal-ink" : "text-warm-ink")}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7. Who it is for */}
        <section aria-labelledby="oo-para-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <h2 id="oo-para-titulo" className="max-w-[28ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {O.audience.title}
          </h2>
          <ul className="mt-7 flex flex-wrap gap-3">
            {O.audience.chips.map((chip, i) => {
              const ChipIcon = CHIP_ICONS[i] ?? HouseLine;
              return (
                <li
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-4 py-2.5 text-[15px] font-medium text-ink"
                >
                  <ChipIcon size={18} weight="duotone" className="text-accent" aria-hidden="true" />
                  {chip}
                </li>
              );
            })}
          </ul>
        </section>

        {/* 8. Plans */}
        <section aria-labelledby="oo-planes-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <h2 id="oo-planes-titulo" className="text-3xl font-semibold text-ink sm:text-4xl">
            {O.plans.title}
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {ORYN_OPERATIONS_PLANS.map((plan, i) => {
              const featured = plan.id === "growth";
              return (
                <Reveal key={plan.id} delay={i * 0.08} className="h-full">
                  <article
                    className={cn(
                      "relative flex h-full flex-col rounded-[var(--radius-panel)] border bg-surface p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:rotate-[-0.4deg] motion-reduce:transition-none sm:p-7",
                      featured
                        ? "border-2 border-warm shadow-[0_24px_60px_-30px_rgb(245_158_11/0.7)] hover:shadow-[0_30px_70px_-28px_rgb(245_158_11/0.85)]"
                        : "border-line hover:shadow-[0_24px_50px_-30px_rgb(109_47_216/0.45)]",
                    )}
                  >
                    {plan.badge && (
                      <span className="absolute -top-3 left-6 rounded-full bg-warm px-3 py-1 text-xs font-semibold text-on-warm">
                        {plan.badge}
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-semibold text-ink">{plan.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body">{plan.forWho}</p>
                    <ul className="mt-5 flex-1 space-y-2.5 text-[15px] leading-relaxed text-body">
                      {plan.features.map((f) => (
                        <li key={f} className="flex gap-2.5">
                          <CheckCircle
                            size={19}
                            weight="duotone"
                            className={cn("mt-0.5 shrink-0", featured ? "text-warm-ink" : "text-teal-ink")}
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-line pt-5">
                      <p className="font-display text-lg font-semibold text-ink">{O.plans.priceLabel}</p>
                      <div className="mt-4">
                        <OoWhatsAppButton location="oryn_operations_plans" marketId={marketId} className="w-full" />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-6 max-w-[70ch] text-[15px] leading-relaxed text-body">{O.plans.below}</p>
          <p className="mt-3 max-w-[80ch] text-xs leading-relaxed text-muted">{O.plans.smallPrint}</p>
          <PdfCard href={O.pdf} title={O.name} />
        </section>

        {/* 9. Comparison + FAQ */}
        <section aria-labelledby="oo-comparar-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
          <h2 id="oo-comparar-titulo" className="text-3xl font-semibold text-ink sm:text-4xl">
            {O.compare.title}
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {SERVICE_COMPARISON.map((s, i) => (
              <li key={s.name}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Link
                    href={s.href}
                    aria-current={s.current ? "page" : undefined}
                    className={cn(
                      "group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[var(--radius-panel)] p-6 text-plum-ink",
                      s.current ? "ring-2 ring-warm ring-offset-2 ring-offset-paper" : "ring-1 ring-line",
                    )}
                  >
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 90vw"
                      className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-plum via-plum/75 to-plum/10" />
                    <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-plum-ink/85">{s.text}</p>
                    {!s.current && (
                      <ArrowRight
                        size={22}
                        className="mt-4 text-plum-accent transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <h2 className="text-3xl font-semibold sm:text-4xl">{O.faqTitle}</h2>
            <Accordion
              items={ORYN_OPERATIONS_FAQ.map(({ q, a }, i) => ({ id: `oo-faq-${i}`, title: q, content: <p>{a}</p> }))}
            />
          </div>
        </section>

        {/* 10. Final CTA */}
        <section aria-labelledby="oo-final-titulo" className="px-4 pb-16 pt-24 sm:px-6 md:pt-32">
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-plum px-5 py-12 text-plum-ink sm:px-12 sm:py-20">
            <Image src={O.images.final} alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_65%]" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-plum via-plum/85 to-plum/40" />
            <Reveal>
              <h2 id="oo-final-titulo" className="max-w-[24ch] text-2xl font-semibold leading-tight xs:text-3xl sm:text-[2.6rem]">
                {O.final.title}
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-plum-muted sm:text-lg">{O.final.text}</p>
              <div className="mt-8">
                <OoButtons location="oryn_operations_final" marketId={marketId} tone="plum" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={serviceSchema({ name: O.name, description: O.seo.description, path: PATH })} />
      <JsonLd data={faqSchema([...ORYN_OPERATIONS_FAQ])} />
    </>
  );
}
