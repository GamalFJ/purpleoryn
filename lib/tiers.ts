import { formatCount } from "@/lib/format";

// Tier data shape + the launch content. Once Supabase is connected the admin
// panel owns this data (table `tiers`); DEFAULT_TIERS is only the seed and the
// fallback when the database is unreachable.
export type TierSlug = "presencia" | "conversion" | "autoridad";

export interface Tier {
  slug: TierSlug;
  name: string;
  oneTime: number;
  monthly: number;
  website: string;
  seo: string;
  gbp: string;
  analytics: string;
  aiAgent: string;
  // Agent conversations included per month, and the price of each extra one.
  conversationsIncluded: number;
  conversationOverage: number;
  support: string;
  // Condensed home-page preview, editable in the admin panel.
  tagline: string;
  highlights: string[];
  // Gets the amber "Recomendado" badge and is the calculators' default plan.
  recommended: boolean;
}

export interface TierClarity {
  forWho: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  rows: {
    website: string;
    seo: string;
    gbp: string;
    analytics: string;
    aiAgent: string;
    support: string;
  };
}

// Outcome-focused Dominican Spanish copy for each Oryn Presence tier.
// Preserves all capabilities and pricing while translating technical jargon
// into clear business benefits.
export const TIER_CLARITY: Record<TierSlug, TierClarity> = {
  presencia: {
    forWho: "Ideal para negocios que quieren empezar a aparecer en Google y atender por WhatsApp sin complicaciones.",
    summary:
      "Le damos una página profesional y un asistente que responde dudas básicas, toma los datos del interesado y se lo pasa a su WhatsApp.",
    highlights: [
      "Que sus clientes lo encuentren cuando buscan su servicio en Google",
      "Una página clara con sus servicios, confianza y botón directo a WhatsApp",
      "Asistente que responde preguntas frecuentes aunque usted esté ocupado",
      "Cada interesado llega a su WhatsApp con sus datos ya organizados",
    ],
    ctaLabel: "Empezar con Presencia",
    rows: {
      website: "Página principal enfocada en convertir visitas: presentación clara, servicios, reseñas y botón directo a su WhatsApp.",
      seo: "Preparación completa para que Google entienda qué vende, dónde trabaja y muestre su negocio correctamente.",
      gbp: "Configuración completa de su ficha en Google Maps: categorías, horarios, fotos reales y publicaciones iniciales.",
      analytics: "Medición básica para saber cuántas personas visitan su página y hacen clic para escribirle.",
      aiAgent: "Responde preguntas frecuentes, hace de 3 a 5 preguntas clave y le envía al cliente por WhatsApp con el resumen listo.",
      support: "Atención estándar por correo y WhatsApp.",
    },
  },
  conversion: {
    forWho: "Ideal para negocios con varios servicios que ya reciben consultas y quieren convertir más visitas en clientes.",
    summary:
      "Cada servicio tiene su propia página, su ficha en Google se mantiene activa y el asistente da seguimiento automático para que no se enfríe ningún interesado.",
    highlights: [
      "Páginas dedicadas para cada servicio, catálogo o solicitud de citas",
      "Contenido mensual y actividad constante para ganar visibilidad local en Google",
      "Respuestas asistidas a reseñas y reporte mensual claro de resultados",
      "Seguimiento automático a las 24 horas si un interesado no completó su consulta",
    ],
    ctaLabel: "Elegir Conversión",
    rows: {
      website: "Sitio de varias páginas: una página dedicada por cada servicio principal más sección de reservas o catálogo.",
      seo: "Todo lo de Presencia, más presencia en directorios locales, mejoras para destacar en Google y 1 artículo útil al mes.",
      gbp: "Todo lo de Presencia, más publicaciones mensuales en Google y ayuda para responder las reseñas de sus clientes.",
      analytics: "Todo lo de Presencia, más un reporte mensual claro para ver qué está funcionando mejor.",
      aiAgent: "Todo lo de Presencia, más prioridad según el interés del cliente, seguimiento automático a las 24 horas y vista simple de oportunidades.",
      support: "Todo lo de Presencia, más una reunión mensual de seguimiento.",
    },
  },
  autoridad: {
    forWho: "Ideal para negocios en crecimiento que buscan mayor volumen de citas, pedidos organizados y atención prioritaria.",
    summary:
      "El nivel más completo: optimizamos su página de forma continua, impulsamos sus reseñas y su asistente agenda citas o toma pedidos directamente.",
    highlights: [
      "Asistente completo que agenda citas en su calendario y toma pedidos",
      "Campaña activa para conseguir más reseñas reales y publicaciones semanales",
      "Panel ordenado para ver y dar seguimiento a todas sus oportunidades",
      "Mejoras continuas en su página y revisión estratégica trimestral",
    ],
    ctaLabel: "Solicitar Autoridad",
    rows: {
      website: "Todo lo de Conversión, más mejoras y pruebas continuas para que cada vez más visitantes se conviertan en clientes.",
      seo: "Todo lo de Conversión, más seguimiento a su competencia, calendario completo de contenido y prioridad de indexación.",
      gbp: "Todo lo de Conversión, más publicaciones semanales y campaña para invitar a sus clientes satisfechos a dejar reseñas.",
      analytics: "Todo lo de Conversión, más recomendaciones prácticas cada mes y llamada estratégica trimestral.",
      aiAgent: "Asistente completo: agenda citas en Google Calendar, toma pedidos y organiza cada oportunidad en un panel claro.",
      support: "Llamada estratégica trimestral y canal de atención prioritario.",
    },
  },
};

export function conversationsText(t: Pick<Tier, "conversationsIncluded" | "conversationOverage">): string {
  return `${formatCount(t.conversationsIncluded)} conversaciones incluidas al mes.`;
}

// Rows of the comparison table (and the agent's plan facts), in order.
export const TIER_ROWS: { label: string; value: (t: Tier) => string }[] = [
  { label: "Para quién es", value: (t) => TIER_CLARITY[t.slug]?.forWho ?? t.tagline },
  { label: "Su página web", value: (t) => TIER_CLARITY[t.slug]?.rows.website ?? t.website },
  { label: "Visibilidad en Google", value: (t) => TIER_CLARITY[t.slug]?.rows.seo ?? t.seo },
  { label: "Ficha en Google Maps", value: (t) => TIER_CLARITY[t.slug]?.rows.gbp ?? t.gbp },
  { label: "Reportes y medición", value: (t) => TIER_CLARITY[t.slug]?.rows.analytics ?? t.analytics },
  { label: "Asistente de IA", value: (t) => TIER_CLARITY[t.slug]?.rows.aiAgent ?? t.aiAgent },
  { label: "Conversaciones al mes", value: conversationsText },
  { label: "Acompañamiento", value: (t) => TIER_CLARITY[t.slug]?.rows.support ?? t.support },
];

// Each plan's call to action.
export const TIER_CTA: Record<TierSlug, { label: string; action: "form" | "call" }> = {
  presencia: { label: TIER_CLARITY.presencia.ctaLabel, action: "form" },
  conversion: { label: TIER_CLARITY.conversion.ctaLabel, action: "form" },
  autoridad: { label: TIER_CLARITY.autoridad.ctaLabel, action: "form" },
};

export function recommendedTier(tiers: Tier[]): Tier {
  return tiers.find((t) => t.recommended) ?? tiers[0];
}

export const DEFAULT_TIERS: Tier[] = [
  {
    slug: "presencia",
    name: "Presencia",
    oneTime: 15499.99,
    monthly: 4499.99,
    website: TIER_CLARITY.presencia.rows.website,
    seo: TIER_CLARITY.presencia.rows.seo,
    gbp: TIER_CLARITY.presencia.rows.gbp,
    analytics: TIER_CLARITY.presencia.rows.analytics,
    aiAgent: TIER_CLARITY.presencia.rows.aiAgent,
    conversationsIncluded: 150,
    conversationOverage: 18,
    support: TIER_CLARITY.presencia.rows.support,
    tagline: TIER_CLARITY.presencia.forWho,
    highlights: TIER_CLARITY.presencia.highlights,
    recommended: false,
  },
  {
    slug: "conversion",
    name: "Conversión",
    oneTime: 21999.99,
    monthly: 8499.99,
    website: TIER_CLARITY.conversion.rows.website,
    seo: TIER_CLARITY.conversion.rows.seo,
    gbp: TIER_CLARITY.conversion.rows.gbp,
    analytics: TIER_CLARITY.conversion.rows.analytics,
    aiAgent: TIER_CLARITY.conversion.rows.aiAgent,
    conversationsIncluded: 300,
    conversationOverage: 16,
    support: TIER_CLARITY.conversion.rows.support,
    tagline: TIER_CLARITY.conversion.forWho,
    highlights: TIER_CLARITY.conversion.highlights,
    recommended: true,
  },
  {
    slug: "autoridad",
    name: "Autoridad",
    oneTime: 28999.99,
    monthly: 13499.99,
    website: TIER_CLARITY.autoridad.rows.website,
    seo: TIER_CLARITY.autoridad.rows.seo,
    gbp: TIER_CLARITY.autoridad.rows.gbp,
    analytics: TIER_CLARITY.autoridad.rows.analytics,
    aiAgent: TIER_CLARITY.autoridad.rows.aiAgent,
    conversationsIncluded: 600,
    conversationOverage: 14,
    support: TIER_CLARITY.autoridad.rows.support,
    tagline: TIER_CLARITY.autoridad.forWho,
    highlights: TIER_CLARITY.autoridad.highlights,
    recommended: false,
  },
];

export function isTierSlug(value: unknown): value is TierSlug {
  return value === "presencia" || value === "conversion" || value === "autoridad";
}
