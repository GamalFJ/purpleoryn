// The two quick choices on the consultation form. Stored in market_leads.answers
// and shown in the admin. Neither one turns anyone away.
export const MESSAGES_PER_DAY = ["Menos de 10", "De 10 a 30", "Más de 30", "No estoy seguro"] as const;
export const START_WHEN = ["Lo antes posible", "En uno o dos meses", "Solo estoy mirando"] as const;

export interface LeadAnswers {
  business_type?: string;
  messages_per_day?: string;
  start_when?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  landing_page?: string;
  referrer?: string;
}
