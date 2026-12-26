import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SERVICE_ICON } from "@/components/services/icons";
import type { Service, ServiceId } from "@/lib/services";

const SITUATIONS: { id: ServiceId; text: string }[] = [
  { id: "presence", text: "Me buscan y no me encuentran" },
  { id: "operations", text: "Me escriben y no doy abasto" },
  { id: "frecuente", text: "Vienen una vez y no vuelven" },
];

// The visitor recognises their own situation and goes to the service for it.
export function Situations({ services }: { services: readonly Service[] }) {
  const items = SITUATIONS.flatMap((s) => {
    const service = services.find((x) => x.id === s.id);
    return service ? [{ ...s, service }] : [];
  });
  return (
    <section aria-labelledby="situaciones-titulo" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 md:pt-32">
      <h2 id="situaciones-titulo" className="text-3xl font-semibold sm:text-4xl">
        ¿Le suena familiar?
      </h2>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {items.map(({ id, text, service }) => {
          const Icon = SERVICE_ICON[id];
          return (
            <li key={id} className={service.scope}>
              <Link href={service.href} className="group flex items-center gap-4 py-6 transition-colors hover:bg-[var(--svc-soft)]/50 sm:gap-6 sm:px-3">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white">
                  <Icon size={26} weight="duotone" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold leading-snug text-ink sm:text-3xl">&ldquo;{text}&rdquo;</span>
                  <span className="mt-1 block text-[15px] font-medium text-[var(--svc-ink)]">
                    {service.name}: {service.descriptor}
                    {service.availability === "coming_soon" ? " (próximamente)" : ""}
                  </span>
                </span>
                <ArrowRight size={22} weight="bold" className="shrink-0 text-[var(--svc-ink)] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
