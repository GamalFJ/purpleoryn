import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { DownloadLink } from "@/components/documents/DownloadLink";
import { SERVICE_DOCUMENT_SLUG } from "@/lib/documents";
import type { QuantityItem, Service } from "@/lib/services";

const quantity = (s: Service, key: NonNullable<QuantityItem["key"]>) => {
  const item = s.monthly.find((q) => q.key === key);
  return item ? item.value : "No aplica";
};

const ROWS: { label: string; value: (s: Service) => string }[] = [
  { label: "Qué logra", value: (s) => s.tagline },
  { label: "Ideal para", value: (s) => s.idealFor.join(", ") },
  { label: "Conversaciones al mes", value: (s) => quantity(s, "conversations") },
  { label: "Personas de su equipo", value: (s) => quantity(s, "people") },
  { label: "Su resumen", value: (s) => quantity(s, "summary") },
];

function Pdf({ service }: { service: Service }) {
  return (
    <DownloadLink
      slug={SERVICE_DOCUMENT_SLUG[service.id]}
      location="servicios_comparacion"
      className="inline-flex items-center gap-1.5 font-semibold text-[var(--svc-ink)] underline underline-offset-4"
    >
      <DownloadSimple size={16} weight="bold" aria-hidden="true" />
      Descargar PDF<span className="sr-only"> de {service.name}</span>
    </DownloadLink>
  );
}

const Name = ({ service }: { service: Service }) => (
  <>
    <Link href={service.href} className="font-display text-xl font-semibold text-[var(--svc-ink)] hover:underline">
      {service.name}
      {service.availability === "coming_soon" && <span className="ml-2 text-sm font-medium text-muted">(próximamente)</span>}
    </Link>
    <span className="mt-1 block text-[15px] font-normal text-body">{service.descriptor}</span>
  </>
);

// No prices and no "recommended" column: three independent services.
export function Comparison({ services }: { services: readonly Service[] }) {
  return (
    <section aria-labelledby="lado-titulo" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 sm:px-6 md:pt-28">
      {["comparacion", "planes", "elegir-plan", "calculadora"].map((id) => (
        <span key={id} id={id} className="block scroll-mt-24" />
      ))}
      <h2 id="lado-titulo" className="text-3xl font-semibold sm:text-4xl">
        Los tres, lado a lado
      </h2>

      <div className="mt-8 hidden overflow-x-auto rounded-[28px] border border-line bg-surface md:block">
        <table className="w-full table-fixed text-left">
          <thead>
            <tr className="border-b border-line">
              <td className="w-[19%]" />
              {services.map((s) => (
                <th key={s.id} scope="col" className={`${s.scope} p-5 align-top`}>
                  <Name service={s} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.label} className="border-b border-line">
                <th scope="row" className="p-5 align-top text-[15px] font-semibold text-ink">
                  {r.label}
                </th>
                {services.map((s) => (
                  <td key={s.id} className="p-5 align-top text-[15px] leading-relaxed text-body">
                    {r.value(s)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="p-5 text-[15px] font-semibold text-ink">
                Presentación
              </th>
              {services.map((s) => (
                <td key={s.id} className={`${s.scope} p-5 text-[15px]`}>
                  <Pdf service={s} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="mt-8 space-y-4 md:hidden">
        {services.map((s) => (
          <li key={s.id} className={`${s.scope} rounded-[var(--radius-panel)] border border-line bg-surface p-5`}>
            <Name service={s} />
            <dl className="mt-4 space-y-3 text-[15px]">
              {ROWS.map((r) => (
                <div key={r.label}>
                  <dt className="font-semibold text-ink">{r.label}</dt>
                  <dd className="leading-relaxed text-body">{r.value(s)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 text-[15px]">
              <Pdf service={s} />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-base text-body">Son servicios independientes. Elija uno; cada uno funciona por sí solo.</p>
    </section>
  );
}
