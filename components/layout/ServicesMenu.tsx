"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CaretDown, Compass } from "@phosphor-icons/react";
import { ComingSoonBadge } from "@/components/services/ComingSoonBadge";
import { SERVICE_ICON } from "@/components/services/icons";
import { cn } from "@/lib/cn";
import type { Service } from "@/lib/services";

// Desktop "Servicios" dropdown: the three Oryn services under one tab. Opens on
// hover or click, closes on Escape, outside click or navigation.
export function ServicesMenu({ services }: { services: readonly Service[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const active = pathname === "/servicios" || services.some((s) => pathname.startsWith(s.href));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const enter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  return (
    <li ref={root} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <span className={cn("inline-flex items-center gap-0.5 transition-colors hover:text-ink", (open || active) && "text-ink")}>
        <Link href="/servicios" aria-current={pathname === "/servicios" ? "page" : undefined} className="cursor-pointer py-1">
          Servicios
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls="menu-servicios"
          aria-label="Ver los servicios"
          onClick={() => setOpen(true)}
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-accent-soft"
        >
          <CaretDown size={14} weight="bold" className={cn("transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
        </button>
      </span>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-servicios"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full z-50 w-[27rem] -translate-x-1/2 pt-4"
          >
            <div className="overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-[0_40px_80px_-30px_rgb(28_16_48/0.45)]">
              <ul>
                {services.map((s, i) => {
                  const I = SERVICE_ICON[s.id];
                  return (
                    <motion.li key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }} className={s.scope}>
                      <Link
                        href={s.href}
                        className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-[var(--svc-soft)]"
                        aria-current={pathname.startsWith(s.href) ? "page" : undefined}
                      >
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white shadow-[0_10px_22px_-10px_rgb(var(--svc-glow)/0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                          <I size={24} weight="duotone" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 font-display text-base font-semibold text-[var(--svc-ink)]">
                            {s.name}
                            {s.availability === "coming_soon" && <ComingSoonBadge />}
                          </span>
                          <span className="block text-sm leading-snug text-muted">{s.descriptor}</span>
                        </span>
                        <ArrowRight size={18} className="shrink-0 text-[var(--svc-ink)] opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <Link
                href="/servicios#cuestionario"
                className="mt-1 flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
              >
                <Compass size={20} weight="duotone" className="text-accent" aria-hidden="true" />
                ¿No sabe cuál elegir? Responda 5 preguntas
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
