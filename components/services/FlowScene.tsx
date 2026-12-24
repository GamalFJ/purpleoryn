"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowsClockwise,
  CalendarCheck,
  ChartBar,
  ChatCircleDots,
  CheckCircle,
  ClipboardText,
  UserCircle,
  type Icon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

const ICONS: Icon[] = [ChatCircleDots, CheckCircle, ClipboardText, UserCircle, CalendarCheck, ArrowsClockwise, ChartBar];

const STEPS = [
  "Un cliente escribe pidiendo un servicio o una cita",
  "El sistema le responde y confirma que recibió el mensaje",
  "Captura nombre, servicio y detalle de lo que necesita",
  "La solicitud llega a la persona correcta de su equipo",
  "Se coordina la cita o la visita",
  "La cotización recibe seguimiento",
  "Usted ve qué está pendiente y qué se cerró",
];

// Oryn Operations only. "Así viaja una solicitud": the illustrative request card
// stays pinned while the seven steps scroll past; each step lights the card up as
// it reaches the middle. The mock carries no names, numbers, prices or times.
export function FlowScene() {
  const [active, setActive] = useState(0);
  const ActiveIcon = ICONS[active] ?? ChatCircleDots;

  return (
    <section aria-labelledby="flujo-titulo" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="flujo-titulo" className="max-w-[24ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        Así viaja una solicitud
      </h2>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Pinned mock */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <figure className="relative overflow-hidden rounded-[var(--radius-panel)] bg-plum p-6 text-plum-ink shadow-[0_30px_60px_-30px_rgb(24_15_40/0.7)] sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal/25 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-warm/20 blur-3xl" />
            <div aria-hidden="true" className="relative">
              <div className="flex items-center gap-4">
                <motion.span
                  key={active}
                  initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-teal to-plum-accent text-plum"
                >
                  <ActiveIcon size={30} weight="duotone" />
                </motion.span>
                <div className="flex-1 space-y-2">
                  <span className="block h-2.5 w-2/3 rounded-full bg-plum-ink/80" />
                  <span className="block h-2 w-1/2 rounded-full bg-plum-muted/50" />
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {[0.92, 0.75, 0.84, 0.6].map((w, i) => (
                  <motion.span
                    key={i}
                    className="block h-2 origin-left rounded-full bg-plum-muted/35"
                    style={{ width: `${w * 100}%` }}
                    animate={{ scaleX: active >= i + 2 ? 1 : 0.35, backgroundColor: active >= i + 2 ? "rgb(45 212 191 / 0.55)" : "rgb(185 174 203 / 0.35)" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}
              </div>
              {/* Progress rail: one dot per step */}
              <div className="mt-8 flex items-center gap-2">
                {STEPS.map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-2 flex-1 rounded-full transition-colors duration-500",
                      i <= active ? (i === STEPS.length - 1 ? "bg-warm" : "bg-teal") : "bg-plum-muted/25",
                    )}
                  />
                ))}
              </div>
            </div>
            <figcaption className="relative mt-5 text-xs font-medium uppercase tracking-wide text-plum-muted">Ejemplo ilustrativo</figcaption>
          </figure>
        </div>

        {/* Steps */}
        <ol className="relative space-y-4 border-l border-line pl-6 sm:pl-8">
          {STEPS.map((step, i) => (
            <motion.li
              key={step}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-45% 0px -45% 0px" }}
              className={cn(
                "relative rounded-[var(--radius-field)] border px-5 py-5 transition-colors duration-500 sm:py-7",
                i === active ? "border-accent/40 bg-accent-soft" : "border-line bg-surface",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[calc(1.5rem+0.4375rem)] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 transition-colors duration-500 sm:-left-[calc(2rem+0.4375rem)]",
                  i <= active ? "border-accent bg-accent" : "border-line bg-paper",
                )}
              />
              <span className="font-display text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 text-lg font-medium leading-snug text-ink">{step}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
