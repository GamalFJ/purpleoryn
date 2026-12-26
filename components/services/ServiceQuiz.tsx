"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, Compass, WhatsappLogo } from "@phosphor-icons/react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { calUrl, whatsappUrl } from "@/lib/links";
import { QUIZ, scoreQuiz, whatsappMessage, type Service, type ServiceId } from "@/lib/services";
import { CTA } from "@/lib/site";
import { SERVICE_ICON } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServiceQuiz({ marketId, services, id = "cuestionario" }: { marketId: string; services: readonly Service[]; id?: string }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [direction, setDirection] = useState(1);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  const step = answers.length;
  const done = step >= QUIZ.length;
  const result = done ? scoreQuiz(answers, services) : null;
  const winner = result ? (services.find((s) => s.id === result.winner) ?? null) : null;
  const also = result?.alsoConsider ? (services.find((s) => s.id === result.alsoConsider) ?? null) : null;
  const soon = winner?.availability === "coming_soon";
  // The reason, in the visitor's own words: the answers that pointed here.
  const reasons = winner
    ? QUIZ.flatMap((q, i) => {
        const option = q.options[answers[i] ?? -1];
        return option?.score[winner.id] ? [option.label] : [];
      }).slice(0, 3)
    : [];

  // Move focus to the new question or result so keyboard and screen-reader
  // users land on what changed. Skipped on first render.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function pick(optionIndex: number) {
    setDirection(1);
    setAnswers((a) => [...a, optionIndex]);
  }
  function back() {
    setDirection(-1);
    setAnswers((a) => a.slice(0, -1));
  }
  function restart() {
    setDirection(-1);
    setAnswers([]);
  }

  const question = QUIZ[step];
  const progress = done ? 100 : (step / QUIZ.length) * 100;

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="px-4 sm:px-6">
      <div
        className={cn(
          "relative isolate mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-plum px-5 py-10 text-plum-ink sm:px-12 sm:py-14",
          winner?.scope,
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[#2563eb]/30 blur-3xl" />
          <div className="animate-drift absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#059669]/25 blur-3xl [--drift-x:-50px]" />
          <div className="animate-drift absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#ea580c]/25 blur-3xl [--drift-y:40px] [animation-duration:20s]" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur">
              <Compass size={30} weight="duotone" aria-hidden="true" />
            </span>
            <h2 id={`${id}-titulo`} className="mt-5 max-w-[16ch] text-3xl font-semibold leading-tight text-plum-ink sm:text-4xl">
              ¿Cuál servicio necesita su negocio?
            </h2>
            <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-plum-muted">Cinco preguntas rápidas. Le decimos cuál le conviene.</p>

            <div
              role="progressbar"
              aria-label="Progreso del cuestionario"
              aria-valuemin={0}
              aria-valuemax={QUIZ.length}
              aria-valuenow={Math.min(step, QUIZ.length)}
              className="mt-8 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/15"
            >
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-[#60a5fa] via-[#34d399] to-[#fb923c]"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </div>
            <p className="mt-2 text-sm text-plum-muted">{done ? "Listo" : `Pregunta ${step + 1} de ${QUIZ.length}`}</p>
          </div>

          <div className="relative min-h-[26rem]">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              {!done && question ? (
                <motion.div
                  key={`q-${step}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold leading-snug text-plum-ink outline-none sm:text-3xl">
                    {question.question}
                  </h3>
                  <ul className="mt-6 grid gap-3">
                    {question.options.map((o, i) => (
                      <motion.li key={o.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.06 * i, ease: EASE }}>
                        <button
                          type="button"
                          onClick={() => pick(i)}
                          className="press group relative flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-3.5 text-left text-base font-medium text-plum-ink backdrop-blur hover:border-white/50 hover:bg-white/[0.14] sm:text-[17px]"
                        >
                          <span>{o.label}</span>
                          <ArrowRight size={20} className="shrink-0 opacity-40 transition-[opacity,transform] duration-200 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                  {step > 0 && (
                    <button type="button" onClick={back} className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-plum-muted hover:text-plum-ink">
                      <ArrowLeft size={16} aria-hidden="true" />
                      Pregunta anterior
                    </button>
                  )}
                </motion.div>
              ) : (
                winner && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="overflow-hidden rounded-[28px] border border-white/20 bg-white/[0.07] backdrop-blur"
                  >
                    <div className="relative aspect-[16/8] w-full overflow-hidden">
                      <Image src={winner.imageSmall} alt="" fill sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
                      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-plum via-[var(--svc)]/25 to-transparent" />
                    </div>
                    <div className="px-6 pb-7 pt-1 sm:px-8 sm:pb-9">
                      <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[var(--svc-2)]">
                        Su mejor opción
                        {soon && (
                          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-plum-ink ring-1 ring-white/25">Próximamente</span>
                        )}
                      </p>
                      <h3 ref={headingRef} tabIndex={-1} className="mt-1 flex items-center gap-3 text-3xl font-semibold text-plum-ink outline-none sm:text-4xl">
                        <ResultIcon id={winner.id} />
                        {winner.name}
                      </h3>
                      <p className="mt-3 text-lg font-medium leading-snug text-plum-ink">{winner.tagline}</p>
                      <p className="mt-2 text-base leading-relaxed text-plum-muted">
                        {soon ? `${winner.outcome} Está en preparación y todavía no está disponible.` : winner.outcome}
                      </p>
                      {reasons.length > 0 && (
                        <div className="mt-4">
                          <p className="text-sm font-semibold text-plum-ink">Porque nos dijo:</p>
                          <ul className="mt-2 space-y-1 text-[15px] leading-snug text-plum-muted">
                            {reasons.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        {soon ? (
                          <>
                            <Link href={`${winner.href}#solicitar`} className={buttonClass("svc", "lg", "w-full sm:w-auto")}>
                              Quiero ser de los primeros
                              <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                            <TrackedLink
                              href={whatsappUrl(whatsappMessage(winner.id))}
                              event="whatsapp_click"
                              market={marketId}
                              service={winner.id}
                              location="cuestionario_resultado"
                              className={buttonClass("onPlumSecondary", "lg", "w-full sm:w-auto")}
                            >
                              <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                              {CTA.whatsapp}
                            </TrackedLink>
                          </>
                        ) : (
                          <>
                            <TrackedLink
                              href={whatsappUrl(whatsappMessage(winner.id))}
                              event="whatsapp_click"
                              market={marketId}
                              service={winner.id}
                              location="cuestionario_resultado"
                              className={buttonClass("svc", "lg", "w-full sm:w-auto")}
                            >
                              <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                              {CTA.whatsapp}
                            </TrackedLink>
                            <TrackedLink
                              href={calUrl(winner.id)}
                              event="cal_click"
                              service={winner.id}
                              location="cuestionario_resultado"
                              className={buttonClass("onPlumSecondary", "lg", "w-full sm:w-auto")}
                            >
                              {CTA.call}
                            </TrackedLink>
                          </>
                        )}
                      </div>
                      {!soon && (
                        <Link href={winner.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-plum-ink underline-offset-4 hover:underline">
                          Ver lo que incluye
                          <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                      )}

                      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-plum-muted">
                        {also && (
                          <span>
                            También podría interesarle{" "}
                            <Link href={also.href} className="font-semibold text-plum-ink underline underline-offset-4 hover:text-white">
                              {also.name}
                            </Link>
                            {also.availability === "coming_soon" ? " (próximamente)" : ""}
                            .
                          </span>
                        )}
                        <button type="button" onClick={restart} className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-plum-ink hover:underline">
                          <ArrowCounterClockwise size={16} aria-hidden="true" />
                          Volver a empezar
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultIcon({ id }: { id: ServiceId }) {
  const I = SERVICE_ICON[id];
  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
      <I size={26} weight="duotone" aria-hidden="true" />
    </span>
  );
}
