"use client";

import { motion } from "framer-motion";
import { Buildings, FirstAid, Hammer, House, Scissors } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { ORYN_OPERATIONS } from "@/lib/oryn-operations";

const EASE = [0.16, 1, 0.3, 1] as const;

// One icon per audience, in the same order as ORYN_OPERATIONS.audience.items.
const ICONS: Icon[] = [House, Buildings, FirstAid, Scissors, Hammer];

// Who Oryn Operations is for. Home services lead (first, larger); the other four
// follow so an owner of a clinic, salon, workshop or agency sees themselves.
export function OperationsAudience() {
  const A = ORYN_OPERATIONS.audience;
  const [lead, ...rest] = A.items;
  const LeadIcon = ICONS[0];
  return (
    <section aria-labelledby="oo-audiencia" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="oo-audiencia" className="max-w-[24ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        {A.title}
      </h2>
      <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-body sm:text-lg">{A.intro}</p>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-plum p-7 text-plum-ink lg:row-span-2 lg:p-9"
        >
          <div aria-hidden="true" className="animate-drift pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full bg-[var(--svc)]/40 blur-3xl" />
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
            <LeadIcon size={30} weight="duotone" aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-3xl font-semibold text-plum-ink">{lead.title}</h3>
          <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-plum-muted">{lead.text}</p>
        </motion.div>

        {rest.map((a, i) => {
          const I = ICONS[i + 1];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.08 * (i + 1), ease: EASE }}
              className="rounded-[var(--radius-panel)] border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[var(--svc)]/50 hover:shadow-[0_24px_54px_-34px_rgb(var(--svc-glow)/0.65)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--svc-soft)] text-[var(--svc-ink)]">
                <I size={24} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink">{a.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-body">{a.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
