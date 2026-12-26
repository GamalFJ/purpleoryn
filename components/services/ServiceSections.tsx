import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";
import type { Service } from "@/lib/services";

// Pointer to the other two services, so nobody mistakes which is which.
export function OtherServices({ current, services }: { current: Service["id"]; services: readonly Service[] }) {
  const items = services.filter((s) => s.id !== current);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="otros-servicios" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="otros-servicios" className="flex items-center gap-3 text-2xl font-semibold text-ink sm:text-3xl">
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
            <Image src={s.imageSmall} alt="" fill sizes="(min-width: 768px) 50vw, 90vw" className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-plum via-plum/75 to-plum/10" />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1.5 bg-linear-to-r from-[var(--svc)] to-[var(--svc-2)]" />
            <h3 className="flex flex-wrap items-center gap-3 font-display text-2xl font-semibold text-plum-ink">
              {s.name}
              {s.availability === "coming_soon" && <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-plum-ink ring-1 ring-white/25">Próximamente</span>}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-plum-ink/85">{s.tagline}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
              {s.availability === "coming_soon" ? "Conocerlo primero" : `Ver ${s.name}`}
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
