"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { Phone } from "@/components/scenes/Phone";
import { cn } from "@/lib/cn";
import { SCENES } from "@/lib/scenes";
import type { Service } from "@/lib/services";

// "Véalo trabajando": one tab per service, each with its example conversation.
export function SeeItWorking({ services }: { services: readonly Service[] }) {
  const [active, setActive] = useState(0);
  const service = services[active] ?? services[0];
  if (!service) return null;
  const scene = SCENES[service.id];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + services.length) % services.length;
    setActive(next);
    document.getElementById(`demo-tab-${services[next].id}`)?.focus();
  }

  return (
    <section aria-labelledby="demo-titulo" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 md:pt-32">
      <h2 id="demo-titulo" className="text-3xl font-semibold sm:text-4xl">
        Véalo trabajando
      </h2>
      <div role="tablist" aria-label="Elija un servicio" onKeyDown={onKey} className="mt-8 flex flex-wrap gap-2">
        {services.map((s, i) => (
          <button
            key={s.id}
            id={`demo-tab-${s.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="demo-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              s.scope,
              "h-11 cursor-pointer rounded-full border px-5 text-[15px] font-semibold transition-colors",
              i === active ? "border-transparent bg-[var(--svc-btn-a)] text-white" : "border-line bg-surface text-[var(--svc-ink)] hover:border-[var(--svc)]",
            )}
          >
            {s.name}
          </button>
        ))}
      </div>

      <motion.div
        key={service.id}
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-tab-${service.id}`}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={cn(service.scope, "mt-6 grid items-center gap-8 rounded-[28px] bg-[var(--svc-soft)]/60 p-5 sm:p-10 md:grid-cols-[1fr_1fr] md:gap-12")}
      >
        <Phone scene={scene.withUs} />
        <div>
          <p className="text-sm font-medium text-muted">Conversación de ejemplo</p>
          <p className="mt-3 text-base font-semibold text-[var(--svc-ink)]">{service.descriptor}</p>
          <p className="mt-3 max-w-[22ch] font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{scene.summary}</p>
          <Link href={service.href} className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-[var(--svc-ink)] underline-offset-4 hover:underline">
            Conocer {service.name}
            {service.availability === "coming_soon" ? " (próximamente)" : ""}
            <ArrowRight size={18} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
