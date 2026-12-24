import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ChatLauncher } from "@/components/agent/ChatLauncher";
import { AttributionCapture } from "@/components/analytics/Attribution";
import { GoogleTagManagerNoScript, GoogleTagManagerScript } from "@/components/analytics/GoogleTagManager";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd, businessSchema, websiteSchema } from "@/components/seo/JsonLd";
import { ChristmasAccents } from "@/components/seasonal/ChristmasAccents";
import { getSeasonalState } from "@/lib/seasonal";
import { SITE } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Runs before first paint so the page never flashes the wrong theme: the saved
// choice wins, otherwise the device setting.
const THEME_SCRIPT = `try{var s=localStorage.getItem("theme"),d=s?s==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}`;

const searchConsoleToken = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Purple Cove Labs | Páginas web, atención por WhatsApp y clientes que vuelven",
    template: "%s | Purple Cove Labs",
  },
  description:
    "Páginas web que se encuentran en Google, atención por WhatsApp y programas para que sus clientes vuelvan, para negocios en Santo Domingo y República Dominicana.",
  applicationName: SITE.name,
  openGraph: { type: "website", locale: SITE.locale, siteName: SITE.name },
  twitter: { card: "summary_large_image" },
  verification: searchConsoleToken ? { google: searchConsoleToken } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f8" },
    { media: "(prefers-color-scheme: dark)", color: "#1e0b3a" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const reqHeaders = await headers();
  const market = reqHeaders.get("x-market") || "dr";
  const locale =
    reqHeaders.get("x-market-locale") ||
    (market === "dr" ? "es" : market === "us" ? "en" : market === "ht" ? "fr" : "en");
  const htmlLang = locale === "es" ? "es-DO" : locale === "fr" ? "fr" : "en";
  const seasonal = getSeasonalState(market);

  return (
    <html
      lang={htmlLang}
      data-market={market}
      data-season={seasonal.season}
      className={`${bricolage.variable} ${geist.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <GoogleTagManagerScript />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-road-mask]{stroke-dasharray:none!important;stroke-dashoffset:0!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-[100dvh]">
        <GoogleTagManagerNoScript />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Saltar al contenido
        </a>
        <MotionProvider>{children}</MotionProvider>
        {seasonal.isChristmas && market === "dr" && <ChristmasAccents />}
        <AttributionCapture />
        <ChatLauncher market={market} locale={locale} orynIconSrc={seasonal.orynIconSrc} isChristmas={seasonal.isChristmas} />
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
        <Analytics />
      </body>
    </html>
  );
}
