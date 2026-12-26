import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, MapPinLine } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { IconTile } from "@/components/ui/IconTile";
import { WHATSAPP_GENERAL, whatsappUrl } from "@/lib/links";
import type { LogoKey } from "@/lib/logos";
import { getCurrentMarket } from "@/lib/market";
import { getSeasonalState } from "@/lib/seasonal";
import { getServices } from "@/lib/services-server";
import { NAV_LINKS, SITE } from "@/lib/site";

// Brand logo sized to line up with the IconTile column.
function LogoMark({ logo }: { logo: LogoKey }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-3 motion-reduce:transition-none">
      <BrandLogo logo={logo} size={26} />
    </span>
  );
}

export async function Footer() {
  const [{ market }, services] = await Promise.all([getCurrentMarket(), getServices()]);
  const marketId = market?.id ?? "do";
  const seasonal = getSeasonalState(marketId);

  return (
    <footer className="relative border-t border-line bg-paper">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 -top-px h-0.5 bg-linear-to-r ${
          seasonal.isChristmas ? "from-rose via-warm to-teal" : "from-teal via-accent to-fuchsia"
        }`}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src={seasonal.logoSrc} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
            <p className="font-display text-lg font-semibold text-ink">{SITE.name}</p>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-body">
            Páginas web, atención por WhatsApp y clientes que vuelven, para negocios en {SITE.serviceAreas.join(", ").replace(/, ([^,]*)$/, " y $1")}.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="press group relative mt-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1 pr-4 text-sm font-medium text-ink hover:border-rose/50 hover:text-rose-ink"
          >
            <LogoMark logo="instagram" />
            <span>
              <span className="sr-only">Instagram: </span>
              {SITE.instagramHandle}
            </span>
          </a>
        </div>

        <nav aria-label="Pie de página">
          <p className="text-sm font-semibold text-ink">Sitio</p>
          <ul className="mt-3 space-y-2 text-sm text-body">
            <li>
              <Link href="/servicios" className="hover:text-accent">
                Servicios
              </Link>
              <ul className="mt-2 space-y-2 border-l border-line pl-3">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link href={s.href} className="hover:text-accent">
                      {s.name}
                      {s.availability === "coming_soon" && <span className="ml-2 text-xs text-muted">(próximamente)</span>}
                      <span className="block text-[13px] text-muted">{s.descriptor}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacidad" className="hover:text-accent">
                Política de privacidad
              </Link>
            </li>
          </ul>
        </nav>

        {/* NAP: must match the Google Business Profile exactly. */}
        <address className="not-italic">
          <p className="text-sm font-semibold text-ink">{SITE.name}</p>
          <ul className="mt-3 space-y-3 text-sm text-body">
            <li>
              <TrackedLink
                href={whatsappUrl(WHATSAPP_GENERAL)}
                event="whatsapp_click"
                market={marketId}
                location="footer"
                className="group flex items-center gap-3 hover:text-accent"
              >
                <LogoMark logo="whatsapp" />
                <span className="tabular">
                  <span className="sr-only">WhatsApp: </span>
                  {SITE.phoneDisplay}
                </span>
              </TrackedLink>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="group flex items-center gap-3 break-all hover:text-accent">
                <IconTile icon={EnvelopeSimple} tone="violet" size="sm" />
                <span>
                  <span className="sr-only">Correo: </span>
                  {SITE.email}
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <IconTile icon={MapPinLine} tone="rose" size="sm" />
              <span>Área de servicio: {SITE.serviceAreas.join(", ")}</span>
            </li>
          </ul>
        </address>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
