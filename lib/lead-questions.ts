// What the consultation form stores in market_leads.answers, shown in the admin.
// The form asks for the type of business only (D33); messages_per_day and
// start_when are kept because older leads have them.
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
