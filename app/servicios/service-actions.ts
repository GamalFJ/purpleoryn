"use server";

import { after } from "next/server";
import { z } from "zod";
import { phone } from "@/lib/leads";
import { ORYN_OPERATIONS_PLANS } from "@/lib/oryn-operations";
import { WAITLIST_BUSINESS_TYPES, WAITLIST_SOURCE } from "@/lib/oryn-frecuente";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { serviceClient } from "@/lib/supabase/service";
import { sendTelegramMessage } from "@/lib/telegram";
import { SITE } from "@/lib/site";

// Forms for Oryn Operations (request) and Oryn Frecuente (waitlist). Oryn
// Presence keeps its plan/order form (submitLead). Operations is quoted in a
// call and Frecuente is not on sale yet, so both are information requests, not
// orders: they land in market_leads (the unified Admin Leads view) and ping
// Telegram. No new table, no migration. Old Oryn Responde rows in market_leads
// (source "responde_form...") are left untouched.

const MIN_FILL_MS = 2500;

const PLAN_NAMES: Record<string, string> = Object.fromEntries(
  ORYN_OPERATIONS_PLANS.map((p) => [p.id, `Oryn Operations ${p.name}`]),
);

const schema = z.object({
  service: z.literal("operations"),
  plan: z.string().trim().max(40),
  name: z.string().trim().min(2, "Escriba su nombre.").max(120),
  whatsapp: phone,
  business: z.string().trim().min(2, "Escriba el nombre de su negocio.").max(160),
  businessNiche: z.string().trim().max(120),
  email: z
    .string()
    .trim()
    .max(160)
    .refine((v) => v === "" || z.email().safeParse(v).success, "Revise el correo o déjelo en blanco."),
  message: z.string().trim().max(1500),
  consent: z.string().refine((v) => v === "on", "Marque la casilla para que podamos contactarle."),
  landingPage: z.string().max(300),
  utmSource: z.string().max(120),
  referrer: z.string().max(300),
});

export type ServiceLeadFieldErrors = Partial<Record<"name" | "whatsapp" | "business" | "email" | "consent" | "plan", string>>;

export type ServiceLeadState =
  | { status: "idle" }
  | { status: "success"; service: "operations"; planName: string | null }
  | { status: "error"; message: string; fieldErrors?: ServiceLeadFieldErrors };

export async function submitServiceLead(_prev: ServiceLeadState, formData: FormData): Promise<ServiceLeadState> {
  const field = (name: string) => String(formData.get(name) ?? "");

  // Spam guards: hidden honeypot + minimum time on the form.
  if (field("company_website")) return { status: "success", service: "operations", planName: null };
  const startedAt = Number(field("started_at"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "No pudimos enviar el formulario. Espere un momento y vuelva a intentarlo." };
  }

  const parsed = schema.safeParse({
    service: field("service"),
    plan: field("plan"),
    name: field("name"),
    whatsapp: field("whatsapp"),
    business: field("business"),
    businessNiche: field("businessNiche"),
    email: field("email"),
    message: field("message"),
    consent: field("consent"),
    landingPage: field("landing_page"),
    utmSource: field("utm_source"),
    referrer: field("referrer"),
  });

  if (!parsed.success) {
    const fieldErrors: ServiceLeadFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ServiceLeadFieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Revise los campos marcados.", fieldErrors };
  }

  const lead = parsed.data;
  const planName = lead.plan ? (PLAN_NAMES[lead.plan] ?? null) : null;
  const serviceName = "Oryn Operations";

  if (!isSupabaseConfigured()) {
    console.error("[service-lead] Supabase is not configured; lead was not saved.");
    return { status: "error", message: "El formulario todavía no está conectado. Escríbanos por WhatsApp mientras tanto." };
  }

  const { error } = await serviceClient()
    .from("market_leads")
    .insert({
      market_id: "do",
      name: lead.name,
      business_name: lead.business,
      email: lead.email || null,
      phone: lead.whatsapp,
      channel: "whatsapp",
      tier_interest: planName ?? serviceName,
      message: `Servicio: ${serviceName}. Rubro: ${lead.businessNiche || "No indicado"}. Notas: ${lead.message || "Ninguna"}`,
      source: `operations_form${lead.utmSource ? `:${lead.utmSource}` : ""}`,
      status: "new",
    });

  if (error) {
    console.error("[service-lead] insert failed:", error.message);
    return { status: "error", message: "No pudimos guardar su solicitud. Vuelva a intentarlo o escríbanos por WhatsApp." };
  }

  // Sent after the response so the visitor never waits on Telegram.
  after(() =>
    sendTelegramMessage(
      [
        `Nueva solicitud: ${serviceName}`,
        "",
        planName ? `Plan: ${planName}` : null,
        `Nombre: ${lead.name}`,
        `Negocio: ${lead.business}`,
        lead.businessNiche ? `Rubro: ${lead.businessNiche}` : null,
        `WhatsApp: ${lead.whatsapp} (https://wa.me/${lead.whatsapp.replace("+", "")})`,
        lead.email ? `Correo: ${lead.email}` : null,
        lead.message ? `Mensaje: ${lead.message.slice(0, 500)}` : null,
        `Origen: ${lead.utmSource || "directo"}${lead.landingPage ? `, entró por ${lead.landingPage}` : ""}`,
        "",
        `${SITE.url}/admin/market-leads`,
      ]
        .filter((l): l is string => l !== null)
        .join("\n"),
    ),
  );

  return { status: "success", service: lead.service, planName };
}

// ─── Oryn Frecuente waitlist ────────────────────────────────────────────────

const waitlistSchema = z.object({
  name: z.string().trim().min(2, "Escriba su nombre.").max(120),
  business: z.string().trim().min(2, "Escriba el nombre de su negocio.").max(160),
  whatsapp: phone,
  businessType: z.enum(WAITLIST_BUSINESS_TYPES, { error: "Elija el tipo de negocio." }),
  consent: z.string().refine((v) => v === "on", "Marque la casilla para que podamos avisarle."),
  landingPage: z.string().max(300),
  utmSource: z.string().max(120),
});

export type WaitlistFieldErrors = Partial<Record<"name" | "business" | "whatsapp" | "businessType" | "consent", string>>;

export type WaitlistState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: WaitlistFieldErrors };

export async function submitWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const field = (name: string) => String(formData.get(name) ?? "");

  // Same spam guards as the request form: honeypot + minimum time on the form.
  if (field("company_website")) return { status: "success" };
  const startedAt = Number(field("started_at"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "No pudimos enviar el formulario. Espere un momento y vuelva a intentarlo." };
  }

  const parsed = waitlistSchema.safeParse({
    name: field("name"),
    business: field("business"),
    whatsapp: field("whatsapp"),
    businessType: field("businessType"),
    consent: field("consent"),
    landingPage: field("landing_page"),
    utmSource: field("utm_source"),
  });

  if (!parsed.success) {
    const fieldErrors: WaitlistFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof WaitlistFieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Revise los campos marcados.", fieldErrors };
  }

  const lead = parsed.data;

  if (!isSupabaseConfigured()) {
    console.error("[waitlist] Supabase is not configured; lead was not saved.");
    return { status: "error", message: "El formulario todavía no está conectado. Escríbanos por WhatsApp mientras tanto." };
  }

  const { error } = await serviceClient()
    .from("market_leads")
    .insert({
      market_id: "do",
      name: lead.name,
      business_name: lead.business,
      phone: lead.whatsapp,
      channel: "whatsapp",
      tier_interest: "Oryn Frecuente (lista de espera)",
      message: `Servicio: Oryn Frecuente (lista de espera). Tipo de negocio: ${lead.businessType}.`,
      source: WAITLIST_SOURCE,
      status: "new",
    });

  if (error) {
    console.error("[waitlist] insert failed:", error.message);
    return { status: "error", message: "No pudimos guardar sus datos. Vuelva a intentarlo o escríbanos por WhatsApp." };
  }

  after(() =>
    sendTelegramMessage(
      [
        "Nueva solicitud: Oryn Frecuente (lista de espera)",
        "",
        `Nombre: ${lead.name}`,
        `Negocio: ${lead.business}`,
        `Tipo de negocio: ${lead.businessType}`,
        `WhatsApp: ${lead.whatsapp} (https://wa.me/${lead.whatsapp.replace("+", "")})`,
        `Origen: ${lead.utmSource || "directo"}${lead.landingPage ? `, entró por ${lead.landingPage}` : ""}`,
        "",
        `${SITE.url}/admin/market-leads`,
      ].join("\n"),
    ),
  );

  return { status: "success" };
}
