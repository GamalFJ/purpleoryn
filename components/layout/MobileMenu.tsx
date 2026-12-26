"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { buttonClass } from "@/components/ui/button";
import { ComingSoonBadge } from "@/components/services/ComingSoonBadge";
import { SERVICE_ICON } from "@/components/services/icons";
import { CTA } from "@/lib/site";
import type { Service } from "@/lib/services";

export function MobileMenu({ links, services }: { links: readonly { href: string; label: string }[]; services: readonly Service[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // Matches Header's `xl:block` nav switch: below 1280px this is the only
    // way to reach the nav links.
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-accent-soft"
      >
        {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-paper px-4 pb-6 pt-2 shadow-[0_24px_40px_-24px_rgb(28_16_48/0.35)]"
          >
            <nav aria-label="Menú móvil">
              <Link href="/servicios" onClick={() => setOpen(false)} className="flex h-12 items-center text-lg font-semibold text-ink">
                Servicios
              </Link>
              <ul className="mt-1 space-y-1">
                {services.map((s) => {
                  const I = SERVICE_ICON[s.id];
                  return (
                    <li key={s.id} className={s.scope}>
                      <Link href={s.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl p-2.5 active:bg-[var(--svc-soft)]">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
                          <I size={22} weight="duotone" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="flex items-center gap-2 font-semibold text-[var(--svc-ink)]">
                            {s.name}
                            {s.availability === "coming_soon" && <ComingSoonBadge />}
                          </span>
                          <span className="block text-sm leading-snug text-muted">{s.descriptor}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href="/servicios#cuestionario" onClick={() => setOpen(false)} className="flex h-12 items-center px-2.5 text-[15px] font-medium text-accent">
                    ¿No sabe cuál elegir? Responda 5 preguntas
                  </Link>
                </li>
              </ul>
              <ul className="mt-2 divide-y divide-line border-t border-line">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex h-14 items-center text-lg font-medium" onClick={() => setOpen(false)}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Link href="/servicios" className={buttonClass("secondary", "lg", "mt-4 w-full")} onClick={() => setOpen(false)}>
              {CTA.explore}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
