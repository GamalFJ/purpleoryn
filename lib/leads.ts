import { z } from "zod";

// Dominican numbers: 809/829/849 + 7 digits, optionally with the +1 country code.
export const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/\D/g, ""))
  .refine((d) => /^1?(809|829|849)\d{7}$/.test(d), "Escriba un número dominicano de 10 dígitos, por ejemplo 809-555-1234.")
  .transform((d) => `+1${d.slice(-10)}`);

// Suggestions for the "rubro o tipo de negocio" field, offered through a
// native <datalist> so typing is never blocked: picking one is a shortcut,
// not a requirement. Matches the niches Purple Cove Labs actually serves.
export const BUSINESS_NICHE_SUGGESTIONS = [
  "Restaurante o comida",
  "Colmado o minimarket",
  "Tienda o boutique",
  "Ferretería",
  "Salón de belleza o spa",
  "Clínica dental",
  "Consultorio médico",
  "Veterinaria",
  "Bienes raíces",
  "Construcción",
  "Taller mecánico o autopartes",
  "Abogados o servicios legales",
  "Contabilidad o consultoría",
  "Educación o academia",
  "Fotografía o eventos",
  "Gimnasio o fitness",
  "Joyería",
  "Farmacia",
  "Imprenta o rotulación",
] as const;

export const LEAD_STATUSES = ["nuevo", "contactado", "propuesta", "ganado", "perdido"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

// Displayed in the (English) admin panel; the keys themselves stay Spanish
// because they're the actual `leads.status` database values.
export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  nuevo: "New",
  contactado: "Contacted",
  propuesta: "Proposal sent",
  ganado: "Won",
  perdido: "Lost",
};
