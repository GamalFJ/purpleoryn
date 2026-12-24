import { serviceName, type ServiceId } from "@/lib/services";
import { CAL_URL, SITE } from "@/lib/site";

// Cal.com booking link for the Dominican site. The service travels with the
// booking as `metadata[service]` and `metadata[market]` (read by the webhook)
// and as a note the visitor sees. A summary never carries contact details.
export function calUrl(service?: ServiceId | null, summary?: string): string {
  const params = new URLSearchParams();
  if (service) params.set("metadata[service]", service);
  params.set("metadata[market]", "do");
  const notes = [service ? `Servicio de interés: ${serviceName(service)}` : "", summary ? `Resumen: ${summary}` : ""]
    .filter(Boolean)
    .join(". ");
  if (notes) params.set("notes", notes);
  return `${CAL_URL}?${params.toString()}`;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.phoneE164.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_GENERAL = "Hola Purple Cove Labs, quiero información sobre sus servicios.";

// Visitors type this field in whatever form is natural to them: a bare
// handle ("@negocio"), a handle with no @, or a full URL to any platform.
// A full URL is trusted as-is; anything else is treated as an Instagram
// handle, since that's what the field is for.
export function socialProfileUrl(input: string): string {
  const value = input.trim();
  if (/^https?:\/\//i.test(value)) return value;
  return `https://instagram.com/${value.replace(/^@/, "")}`;
}
