/**
 * Oryn Frecuente: announced, not yet on sale ("Próximamente"). 2026-12-17, D29.
 *
 * There are no plans and no prices here on purpose. Interested owners join a
 * waitlist (components/services/WaitlistSection.tsx). Do not add price,
 * availability dates or result claims until the owner provides them.
 *
 * Copy is the owner's brief word for word, in formal "usted".
 */

export interface FrecuenteVersion {
  id: "mesa-ia" | "retencion" | "membresia";
  name: string;
  /** Who this version is for. */
  forWho: string;
  /** What it includes. */
  features: readonly string[];
}

export const ORYN_FRECUENTE = {
  name: "Oryn Frecuente",
  whatsappMessage: "Hola Purple Cove Labs, quiero que me avisen cuando Oryn Frecuente esté disponible.",
  hero: {
    title: "Haga que sus clientes vuelvan.",
    subtitle: "Sistemas con QR, IA y WhatsApp para restaurantes, gimnasios, salones y clínicas.",
  },
  versions: {
    title: "Tres versiones, según su negocio",
    intro: "Cada versión resuelve una forma distinta de lograr que el cliente regrese.",
  },
  seo: {
    title: "Oryn Frecuente: haga que sus clientes vuelvan (próximamente)",
    description:
      "Sistemas con QR, IA y WhatsApp para restaurantes, gimnasios, salones y clínicas. Próximamente: déjenos sus datos y le avisamos cuando esté disponible.",
  },
  waitlist: {
    title: "Avíseme cuando esté disponible",
    intro: "Oryn Frecuente todavía no está a la venta. Déjenos sus datos y le escribimos por WhatsApp cuando abra. Sin costo ni compromiso.",
    consent: "Acepto que me avisen por WhatsApp cuando Oryn Frecuente esté disponible.",
    submit: "Avíseme cuando esté disponible",
    successTitle: "Quedó en la lista",
    successText: "Le escribiremos por WhatsApp cuando Oryn Frecuente esté disponible.",
  },
} as const;

export const ORYN_FRECUENTE_VERSIONS: readonly FrecuenteVersion[] = [
  {
    id: "mesa-ia",
    name: "Mesa IA",
    forWho: "Restaurantes, cafeterías y bares",
    features: [
      "Menú con código QR",
      "Asistente de IA que recomienda platos",
      "Pedido directo desde la mesa a la cocina",
      "Mensajes de WhatsApp que invitan al cliente a volver",
    ],
  },
  {
    id: "retencion",
    name: "Retención",
    forWho: "Gimnasios y estudios de fitness",
    features: [
      "Registro de entrada con QR",
      "Alertas cuando un miembro deja de venir",
      "Campañas para recuperarlo",
      "Recordatorios de pago",
    ],
  },
  {
    id: "membresia",
    name: "Membresía",
    forWho: "Salones, barberías y clínicas",
    features: [
      "Tarjeta de lealtad digital con sellos por QR",
      "Membresías",
      "Recordatorios de cita y renovación",
    ],
  },
] as const;

export const WAITLIST_SOURCE = "oryn-frecuente-waitlist";

export const WAITLIST_BUSINESS_TYPES = [
  "Restaurante, cafetería o bar",
  "Gimnasio o estudio de fitness",
  "Salón, barbería o clínica",
  "Otro",
] as const;
