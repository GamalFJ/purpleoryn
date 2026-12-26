"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import type { Service } from "@/lib/services";
import { SERVICE_ICON } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

function ServiceCard({ service, index, detailed }: { service: Service; index: number; detailed: boolean }) {
  const soon = service.availability === "coming_soon";
  const ServiceIcon = SERVICE_ICON[service.id];
  // Pointer position lives in motion values, never React state, so tracking the
  // cursor does not re-render the card.
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgb(var(--svc-glow) / 0.20), transparent 70%)`;

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <motion.li
      // Movement only: a card that starts transparent is a blank screen to
      // anyone who scrolls faster than the fade.
      initial={{ y: 56 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay: index * 0.14, ease: EASE }}
      className={cn(service.scope)}
    >
      <Link
        href={service.href}
        onMouseMove={onMove}
        aria-label={`${service.name}${soon ? " (próximamente)" : ""}, ${service.descriptor}: ${service.tagline}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-[translate,scale,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.34,1.6,0.5,1)] active:scale-[0.97] active:duration-100 hover:-translate-y-2 hover:border-[var(--svc)]/60 hover:shadow-[0_36px_80px_-40px_rgb(var(--svc-glow)/0.85)]"
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          <Image
            src={service.imageSmall}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[var(--svc)]/55 via-[var(--svc)]/10 to-transparent mix-blend-multiply" />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" />
          {/* A sheen sweeps across the photo once on hover. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-linear-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:animate-[svc-sheen_1.1s_ease-out_1] group-hover:opacity-100"
          />
          {soon && (
            <span className="absolute right-5 top-5 rounded-full bg-plum/85 px-3.5 py-1.5 text-[13px] font-semibold text-plum-ink ring-1 ring-white/25 backdrop-blur">
              Próximamente
            </span>
          )}
          <span className="absolute left-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white shadow-[0_14px_30px_-12px_rgb(var(--svc-glow)/0.95)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
            <ServiceIcon size={26} weight="duotone" aria-hidden="true" />
          </span>
        </div>

        <div className="relative flex flex-1 flex-col px-6 pb-6 pt-2 sm:px-7 sm:pb-7">
          <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: spotlight }} />

          <h3 className="font-display text-2xl font-semibold text-[var(--svc-ink)]">{service.name}</h3>
          <p className="mt-1 text-base font-medium text-body">{service.descriptor}</p>
          <p className="mt-4 text-xl font-semibold leading-snug text-ink">{service.tagline}</p>
          {detailed && <p className="mt-3 text-[15px] leading-relaxed text-body">{service.outcome}</p>}

          <ul className="mt-5 flex flex-wrap gap-2">
            {service.chips.map((c) => (
              <li key={c} className="rounded-full bg-[var(--svc-soft)] px-3 py-1 text-[13px] font-medium text-[var(--svc-ink)]">
                {c}
              </li>
            ))}
          </ul>

          <span className="mt-auto inline-flex items-center gap-2 pt-7 text-base font-semibold text-[var(--svc-ink)]">
            {soon ? "Conocerlo primero" : "Ver detalles"}
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--svc-soft)] transition-[background-color,transform,color] duration-300 group-hover:translate-x-1 group-hover:bg-[var(--svc)] group-hover:text-white">
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
    </motion.li>
  );
}

export function ServiceCards({ services, detailed = false }: { services: readonly Service[]; detailed?: boolean }) {
  return (
    <ul className={cn("grid gap-6 md:grid-cols-2 lg:gap-7", services.length > 2 && "lg:grid-cols-3")}>
      {services.map((s, i) => (
        <ServiceCard key={s.id} service={s} index={i} detailed={detailed} />
      ))}
    </ul>
  );
}
