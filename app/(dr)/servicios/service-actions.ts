"use server";

import { after } from "next/server";
import { z } from "zod";
import { phone } from "@/lib/leads";
import type { LeadAnswers } from "@/lib/lead-questions";
import { SERVICE_IDS, WAITLIST_SOURCE, isComingSoon, type ServiceId } from "@/lib/services";
import { getService } from "@/lib/services-server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { serviceClient } from "@/lib/supabase/service";
import { sendTelegramMessage } from "@/lib/telegram";
import { SITE } from "@/lib/site";

// The one form for the three services: a request for a consultation, or the
// early list while the service is "coming soon" (D30). Never an order. The row
// lands in market_leads and pings Telegram.

const MIN_FILL_MS = 2500;

const schema = z.object({
  service: z.enum(SERVICE_IDS),
  name: z.string().trim().min(2, "Escriba su nombre.").max(120),
  whatsapp: phone,
  businessType: z.string().trim().min(2, "Escriba qué tipo de negocio tiene.").max(120),
  message: z.string().trim().max(1500),
  consent: z.string().refine((v) => v === "on", "Marque la casilla para que podamos escribirle."),
  utmSource: z.string().max(120),
  utmMedium: z.string().max(120),
  utmCampaign: z.string().max(120),
  landingPage: z.string().max(300),
  referrer: z.string().max(300),
});

export type ServiceLeadFieldErrors = Partial<Record<"name" | "whatsapp" | "businessType" | "consent", string>>;

export type ServiceLeadState =
  | { status: "idle" }
  | { status: "success"; service: ServiceId; earlyList: boolean }
  | { status: "error"; message: string; fieldErrors?: ServiceLeadFieldErrors };

const FAILED: ServiceLeadState = {
  status: "error",
  message: "No pudimos guardar sus datos. Vuelva a intentarlo o escríbanos por WhatsApp.",
};

export async function submitServiceLead(_prev: ServiceLeadState, formData: FormData): Promise<ServiceLeadState> {
  const field = (name: string) => String(formData.get(name) ?? "");

  const parsed = schema.safeParse({
    service: field("service"),
    name: field("name"),
    whatsapp: field("whatsapp"),
    businessType: field("businessType"),
    message: field("message"),
    consent: field("consent"),
    utmSource: field("utm_source"),
    utmMedium: field("utm_medium"),
    utmCampaign: field("utm_campaign"),
    landingPage: field("landing_page"),
    referrer: field("referrer"),
  });

  // Spam guards: hidden honeypot + minimum time on the form.
  if (field("company_website")) return { status: "success", service: parsed.data?.service ?? "presence", earlyList: false };
  const startedAt = Number(field("started_at"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "No pudimos enviar el formulario. Espere un momento y vuelva a intentarlo." };
  }

  if (!parsed.success) {
    const fieldErrors: ServiceLeadFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ServiceLeadFieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Revise los campos marcados.", fieldErrors };
  }

  const lead = parsed.data;
  // The server, not the browser, says whether this is the early list.
  const service = await getService(lead.service);
  if (service.availability === "hidden") {
    return { status: "error", message: "Este servicio no está disponible ahora. Escríbanos por WhatsApp." };
  }
  const earlyList = isComingSoon(service);

  if (!isSupabaseConfigured()) {
    console.error("[service-lead] Supabase is not configured; lead was not saved.");
    return { status: "error", message: "El formulario todavía no está conectado. Escríbanos por WhatsApp mientras tanto." };
  }

  const answers: LeadAnswers = {
    business_type: lead.businessType,
    utm_source: lead.utmSource || undefined,
    utm_medium: lead.utmMedium || undefined,
    utm_campaign: lead.utmCampaign || undefined,
    landing_page: lead.landingPage || undefined,
    referrer: lead.referrer || undefined,
  };

  const { error } = await serviceClient()
    .from("market_leads")
    .insert({
      market_id: "do",
      name: lead.name,
      phone: lead.whatsapp,
      channel: "form",
      service: lead.service,
      tier_interest: earlyList ? `${service.name} (lista de espera)` : service.name,
      message: lead.message || null,
      answers,
      source: earlyList ? WAITLIST_SOURCE : `${lead.service}_form`,
      status: "new",
    });

  if (error) {
    console.error("[service-lead] insert failed:", error.message);
    return FAILED;
  }

  // Sent after the response so the visitor never waits on Telegram.
  after(() =>
    sendTelegramMessage(
      [
        earlyList ? `Nueva persona en la lista de espera: ${service.name}` : `Nueva solicitud de asesoría: ${service.name}`,
        "",
        `Nombre: ${lead.name}`,
        `Tipo de negocio: ${lead.businessType}`,
        `WhatsApp: ${lead.whatsapp} (https://wa.me/${lead.whatsapp.replace("+", "")})`,
        lead.message ? `Mensaje: ${lead.message.slice(0, 500)}` : null,
        `Origen: ${lead.utmSource || "directo"}${lead.landingPage ? `, entró por ${lead.landingPage}` : ""}`,
        "",
        `${SITE.url}/admin/leads`,
      ]
        .filter((l): l is string => l !== null)
        .join("\n"),
    ),
  );

  return { status: "success", service: lead.service, earlyList };
}
