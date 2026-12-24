"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { ArrowsClockwise, type Icon } from "@phosphor-icons/react";
import { ComingSoonBadge } from "@/components/services/ComingSoonBadge";
import { cn } from "@/lib/cn";
import type { Service, ServiceId } from "@/lib/services";

const EASE = [0.16, 1, 0.3, 1] as const;

// One card per sentence of the headline, in the same order and color.
const CARDS: { id: ServiceId; logo?: string; icon?: Icon; title: string; text: string; place: string }[] = [
  { id: "presence", logo: "/media/logos/google-maps.svg", title: "Lo encuentran", text: "Su negocio aparece en el mapa", place: "self-start" },
  { id: "operations", logo: "/media/logos/whatsapp.svg", title: "Le responden", text: "Mensaje contestado al momento", place: "self-end" },
  { id: "frecuente", icon: ArrowsClockwise, title: "Vuelve", text: "Su cliente regresa por más", place: "self-start lg:ml-6" },
];

// The illustration beside the home headline: Oryn at work, and the three things
// the headline promises arriving one after another.
export function HeroScene({ services }: { services: readonly Service[] }) {
  const cards = CARDS.flatMap((card) => {
    const service = services.find((s) => s.id === card.id);
    return service ? [{ ...card, service }] : [];
  });

  return (
    // The owner wants the motion shown even with reduced motion on in the OS.
    <MotionConfig reducedMotion="never">
      <div aria-hidden="true" className="relative mx-auto flex w-full max-w-sm flex-col gap-3">
        <div className="pointer-events-none absolute left-1/2 top-4 h-56 w-56 -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
        <motion.div
          className="relative self-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{ opacity: { duration: 0.7 }, scale: { duration: 0.7, ease: EASE }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
        >
          <Image src="/media/oryn-hero.webp" alt="" width={292} height={287} priority className="h-auto w-32 lg:w-44" />
        </motion.div>

        {cards.map((card, i) => {
          const CardIcon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 + i * 0.3, ease: EASE }}
              className={cn(card.service.scope, card.place)}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, delay: i * 0.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-3 rounded-[var(--radius-panel)] border border-[var(--svc)]/35 bg-surface/90 py-3 pl-3 pr-5 shadow-[0_20px_44px_-24px_rgb(var(--svc-glow)/0.9)] backdrop-blur"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--svc-soft)] text-[var(--svc-ink)]">
                  {card.logo ? <Image src={card.logo} alt="" width={26} height={26} className="h-6.5 w-6.5 object-contain" /> : null}
                  {CardIcon ? <CardIcon size={24} weight="bold" /> : null}
                </span>
                <span>
                  <span className="flex flex-wrap items-center gap-2 font-display text-base font-semibold text-[var(--svc-ink)]">
                    {card.title}
                    {card.service.availability === "coming_soon" && <ComingSoonBadge />}
                  </span>
                  <span className="block text-sm leading-snug text-muted">{card.text}</span>
                </span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
