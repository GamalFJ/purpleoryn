// Business identity. NAP (name, phone) and category must match the Google
// Business Profile exactly — it is set up as a Service-Area Business, so no
// street address is published anywhere on the site.
export const SITE = {
  name: "Purple Cove Labs",
  url: "https://www.purpleoryn.com",
  gbpCategory: "Website Designer",
  phoneDisplay: "+1 809-603-4113",
  phoneE164: "+18096034113",
  email: "gamal.jastram@purpleoryn.com",
  founder: "Gamal Jastram",
  serviceAreas: ["Santo Domingo", "Santo Domingo Este", "Santo Domingo Oeste"],
  locale: "es_DO",
  instagram: "https://www.instagram.com/purplecovelabs.ai/",
  instagramHandle: "@purplecovelabs.ai",
} as const;

// Dominican site: every "Agendar asesoría" button (Spanish, 20 min, Google Meet,
// Santo Domingo time). All DR buttons go through calUrl(), which defaults to this.
export const CAL_URL = "https://cal.com/purple-cove-labs/20-min-cafe-virtual";
// The U.S. link lives in lib/site-us.ts (CAL_URL_US).

// Link to paste into the Google Business Profile "website" field so GA4 can
// attribute Business Profile traffic. Canonical tags ignore the query string.
export const GBP_WEBSITE_URL = `${SITE.url}/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing`;

// The three services live under one "Servicios" menu (see ServicesMenu).
export const NAV_LINKS = [
  { href: "/como-trabajamos", label: "Cómo trabajamos" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/#preguntas", label: "Preguntas" },
] as const;

// One label per intent, used identically everywhere on the site.
export const CTA = {
  call: "Agendar asesoría",
  explore: "Conocer los servicios",
  whatsapp: "Escríbanos por WhatsApp",
} as const;

// Show the delivery guarantee (page block, short note above the order button,
// FAQ entry and the agent's knowledge). Off until the owner turns it on.
export const SHOW_GUARANTEE = false;

// Show the Oryn website chat (floating button) and answer on /api/chat. Off
// since 2026-12-25 (D33): the code, tables and admin history stay in place.
export const SHOW_CHAT: boolean = false;
