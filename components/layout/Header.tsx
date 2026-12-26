import Image from "next/image";
import Link from "next/link";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { WHATSAPP_GENERAL, whatsappUrl } from "@/lib/links";
import { getSeasonalState } from "@/lib/seasonal";
import { getServices } from "@/lib/services-server";
import { CTA, NAV_LINKS, SITE } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { ServicesMenu } from "./ServicesMenu";
import { ThemeToggle } from "./ThemeToggle";

export async function Header() {
  const seasonal = getSeasonalState("dr");
  const services = await getServices();

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md ${
        seasonal.isChristmas ? "border-warm-line/50 bg-paper/90" : "border-line/70 bg-paper/85"
      }`}
    >
      {seasonal.isChristmas && (
        <span
          aria-hidden="true"
          className="block h-0.5 w-full bg-linear-to-r from-rose via-warm to-teal"
        />
      )}
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${SITE.name}, inicio`}>
          <Image
            src={seasonal.logoSrc}
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
            priority
          />
          <span className="hidden font-display text-[17px] font-semibold tracking-tight sm:inline">{SITE.name}</span>
        </Link>

        {/* xl, not lg: the nav plus the CTA button do not fit next to the logo
            at 1024px without overflowing the viewport. */}
        <nav aria-label="Principal" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-5 text-[15px] text-muted xl:gap-7">
            <ServicesMenu services={services} />
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nav-link hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Visible at every width: roughly half the traffic is mobile. */}
        <TrackedLink
          href={whatsappUrl(WHATSAPP_GENERAL)}
          event="whatsapp_click"
          market="do"
          location="header"
          aria-label={CTA.whatsapp}
          className={buttonClass("primary", "sm", "ml-auto h-11 xl:ml-6")}
        >
          <WhatsappLogo size={18} weight="duotone" aria-hidden="true" />
          {/* The full label does not fit beside the logo and menu on a phone. */}
          <span>
            Escríbanos<span className="hidden sm:inline"> por WhatsApp</span>
          </span>
        </TrackedLink>

        <ThemeToggle />

        <MobileMenu links={NAV_LINKS} services={services} />
      </div>
    </header>
  );
}
