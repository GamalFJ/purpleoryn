"use client";

import { motion } from "framer-motion";
import { Barbell, CheckCircle, ForkKnife, Scissors } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { ORYN_FRECUENTE, ORYN_FRECUENTE_VERSIONS } from "@/lib/oryn-frecuente";

const EASE = [0.16, 1, 0.3, 1] as const;
const ICONS: Icon[] = [ForkKnife, Barbell, Scissors];

// The three versions of Oryn Frecuente, one card each. Replaces the plan cards
// of the other service pages: nothing here is priced or on sale yet.
export function FrecuenteVersions() {
  return (
    <section aria-labelledby="frecuente-versiones" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="frecuente-versiones" className="max-w-[20ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        {ORYN_FRECUENTE.versions.title}
      </h2>
      <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-body sm:text-lg">{ORYN_FRECUENTE.versions.intro}</p>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {ORYN_FRECUENTE_VERSIONS.map((v, i) => {
          const I = ICONS[i];
          return (
            <motion.article
              key={v.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-[var(--svc)]/50 hover:shadow-[0_24px_54px_-34px_rgb(var(--svc-glow)/0.6)] sm:p-7"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[var(--svc)] to-[var(--svc-2)]" />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white shadow-[0_12px_26px_-12px_rgb(var(--svc-glow)/0.9)] transition-transform duration-300 group-hover:-rotate-6">
                <I size={26} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{v.name}</h3>
              <p className="mt-1 text-[15px] font-medium text-[var(--svc-ink)]">{v.forWho}</p>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-body">
                {v.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <CheckCircle size={20} weight="duotone" className="mt-0.5 shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
