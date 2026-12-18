"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Lightbulb, Wrench } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { otherServices, type ServiceCopy } from "@/lib/services";
import { SERVICE_ICON } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

// "Qué hacemos": three plain things, as a calm list beside a sticky heading.
export function ServiceWhat({ service, title = "Qué hacemos por usted" }: { service: ServiceCopy; title?: string }) {
  const ServiceIcon = SERVICE_ICON[service.id];
  return (
    <section aria-labelledby="que-hacemos" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--svc-soft)] text-[var(--svc-ink)] ring-1 ring-inset ring-[var(--svc)]/25">
            <ServiceIcon size={30} weight="duotone" aria-hidden="true" />
          </span>
          <h2 id="que-hacemos" className="mt-5 max-w-[16ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-body">{service.outcome}</p>
        </div>

        <ul className="space-y-4">
          {service.what.map((w, i) => (
            <motion.li
              key={w.title}
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              className="group relative overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[var(--svc)]/50 hover:shadow-[0_24px_54px_-34px_rgb(var(--svc-glow)/0.65)] sm:p-7"
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-[var(--svc)] to-[var(--svc-2)] opacity-70 transition-opacity group-hover:opacity-100" />
              <div className="flex gap-4">
                <CheckCircle size={26} weight="duotone" className="mt-0.5 shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-semibold text-ink">{w.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-body">{w.text}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// "Por qué le conviene": three reasons on a dark band, split by hairlines.
export function ServiceWhy({ service, title = "Por qué le conviene" }: { service: ServiceCopy; title?: string }) {
  return (
    <section aria-labelledby="por-que" className="px-4 pt-20 sm:px-6 md:pt-28">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-plum px-5 py-12 text-plum-ink sm:px-12 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-drift absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[var(--svc)]/35 blur-3xl" />
          <div className="animate-drift absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-[var(--svc-2)]/20 blur-3xl [--drift-x:-50px]" />
        </div>
        <h2 id="por-que" className="max-w-[20ch] text-3xl font-semibold leading-tight text-plum-ink sm:text-4xl">
          {title}
        </h2>
        <ul className="mt-10 grid gap-0 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {service.why.map((w, i) => (
            <motion.li
              key={w.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
              className="py-7 md:px-8 md:py-2 md:first:pl-0 md:last:pr-0"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
                <Lightbulb size={22} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-plum-ink">{w.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-plum-muted">{w.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Pointer to the other two services, so nobody mistakes which is which.
export function OtherServices({ current }: { current: ServiceCopy["id"] }) {
  const items = otherServices(current);
  return (
    <section aria-labelledby="otros-servicios" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="otros-servicios" className="flex items-center gap-3 text-2xl font-semibold text-ink sm:text-3xl">
        <Wrench size={26} weight="duotone" className="text-muted" aria-hidden="true" />
        ¿Su necesidad es otra?
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((s) => (
          <Link
            key={s.id}
            href={s.href}
            className={cn(
              s.scope,
              "group relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-[var(--radius-panel)] p-6 text-plum-ink ring-1 ring-line",
            )}
          >
            <Image src={s.image} alt="" fill sizes="(min-width: 768px) 50vw, 90vw" className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-plum via-plum/75 to-plum/10" />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1.5 bg-linear-to-r from-[var(--svc)] to-[var(--svc-2)]" />
            <h3 className="flex flex-wrap items-center gap-3 font-display text-2xl font-semibold text-plum-ink">
              {s.name}
              {s.comingSoon && <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-plum-ink ring-1 ring-white/25">Próximamente</span>}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-plum-ink/85">{s.forWho}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
              {s.comingSoon ? "Ver y pedir aviso" : `Ver ${s.name}`}
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
