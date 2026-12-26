"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bell,
  CalendarCheck,
  ChatCircleDots,
  CursorClick,
  MapPinArea,
  QrCode,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import type { Service, ServiceId } from "@/lib/services";
import { SERVICE_ICON } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

// Small glass "live event" chips that float over the photo. They are labels of
// what the service does, not data: no numbers, no claims.
const CHIPS: Record<ServiceId, { icon: Icon; label: string; pos: string }[]> = {
  presence: [
    { icon: MapPinArea, label: "Aparece en Google", pos: "-left-3 top-8 sm:-left-8" },
    { icon: CursorClick, label: "Visita a su página", pos: "-right-2 top-1/3 sm:-right-6" },
    { icon: WhatsappLogo, label: "Le escriben por WhatsApp", pos: "-left-2 bottom-10 sm:-left-10" },
  ],
  frecuente: [
    { icon: QrCode, label: "Escanea el código", pos: "-left-3 top-10 sm:-left-8" },
    { icon: Sparkle, label: "Suma su visita", pos: "-right-2 top-1/2 sm:-right-6" },
    { icon: WhatsappLogo, label: "Lo invita a volver", pos: "-left-2 bottom-8 sm:-left-10" },
  ],
  operations: [
    { icon: ChatCircleDots, label: "Cliente respondido", pos: "-left-3 top-8 sm:-left-8" },
    { icon: CalendarCheck, label: "Cita agendada", pos: "-right-2 top-1/3 sm:-right-6" },
    { icon: Bell, label: "Seguimiento al día", pos: "-left-2 bottom-10 sm:-left-10" },
  ],
};

function FloatChip({ icon: ChipIcon, label, pos, delay }: { icon: Icon; label: string; pos: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5 + delay, ease: EASE }}
      className={cn("absolute z-10", pos)}
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut", delay }}
        className="flex items-center gap-2.5 rounded-2xl border border-white/25 bg-plum/70 py-2 pl-2 pr-4 text-[13px] font-medium text-plum-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.7)] backdrop-blur-md"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
          <ChipIcon size={18} weight="duotone" aria-hidden="true" />
        </span>
        {label}
      </motion.div>
    </motion.div>
  );
}

export function ServiceHero({
  service,
  children,
}: {
  service: Service;
  /** The call-to-action buttons. */
  children: ReactNode;
}) {
  const ServiceIcon = SERVICE_ICON[service.id];
  const floating = CHIPS[service.id];

  return (
    <section id="servicio-hero" aria-labelledby="servicio-titulo" className="px-4 pt-6 sm:px-6 md:pt-10">
      <div className="relative isolate mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-[32px] bg-plum px-5 py-10 text-plum-ink sm:px-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-14 lg:py-16">
        {/* Ambient light in the service color. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="animate-svc-sweep absolute -right-1/4 -top-1/2 h-[140%] w-[90%] rounded-full opacity-45 blur-3xl [background:conic-gradient(from_0deg,var(--svc),transparent_30%,var(--svc-2),transparent_70%,var(--svc))]" />
          <div className="animate-drift absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[var(--svc)]/30 blur-3xl" />
          <div className="absolute inset-0 bg-linear-to-r from-plum via-plum/85 to-plum/30" />
        </div>

        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-3xl border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold backdrop-blur"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
              <ServiceIcon size={16} weight="fill" aria-hidden="true" />
            </span>
            <span>
              {service.name}: <span className="font-medium text-plum-muted">{service.descriptor}</span>
            </span>
            {service.availability === "coming_soon" && (
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold ring-1 ring-white/25">Próximamente</span>
            )}
          </motion.span>

          <motion.h1
            id="servicio-titulo"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-6 max-w-[16ch] text-[2.4rem] font-semibold leading-[1.04] text-plum-ink sm:text-5xl lg:text-[3.6rem]"
          >
            {service.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="mt-5 max-w-[44ch] text-lg leading-relaxed text-plum-muted"
          >
            {service.outcome}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38, ease: EASE }}
            className="mt-8"
          >
            {children}
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 flex flex-wrap gap-2">
            {service.chips.map((c) => (
              <li key={c} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-plum-muted">
                {c}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="relative mx-auto w-full max-w-[420px] lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-white/20 shadow-[0_40px_90px_-40px_rgb(var(--svc-glow)/0.9)]">
            <Image src={service.image} alt="" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[var(--svc)]/45 via-transparent to-plum/20 mix-blend-multiply" />
            <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-plum/55 via-transparent to-transparent" />
          </div>
          {floating.map((c, i) => (
            <FloatChip key={c.label} {...c} delay={i * 0.45} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
