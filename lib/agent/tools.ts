import type { ToolCall, ToolDefinition } from "@/lib/ai/types";
import type { AgentToolName } from "@/lib/agent/orchestrator";
import { AGENT_PAGES, AGENT_PAGE_KEYS, buildHandoffUrl, HANDOFF_REASONS, isAgentPage, isHandoffReason, type AgentPageKey, type HandoffReason } from "@/lib/agent/handoff";
import { chooseService } from "@/lib/agent/service-rubric";
import { APPOINTMENTS_OR_ORDERS, sanitizeQualification, type Qualification } from "@/lib/agent/qualification";
import { SERVICE_IDS, isServiceId, serviceHref, type Service, type ServiceId } from "@/lib/services";

// UI actions the chat widget renders under the assistant's reply.
export type AgentAction =
  | { type: "recommend_service"; service: ServiceId; name: string; href: string; comingSoon: boolean }
  | { type: "offer_call"; service: ServiceId | null; summary: string }
  | { type: "handoff_whatsapp"; reason: HandoffReason; url: string; summary: string }
  | { type: "show_page"; page: AgentPageKey; label: string; href: string; newTab: boolean };

// What a tool may need to know about the conversation; read from what is stored, never from the model.
export interface ToolContext {
  known: Qualification;
  // The service already recommended in this conversation, if any.
  service: ServiceId | null;
  // The visitor's last message, read by the rubric.
  message?: string;
}

const SERVICE_ENUM = { type: "string", enum: [...SERVICE_IDS] };

export const AGENT_TOOLS: ToolDefinition[] = [
  {
    name: "recommend_service",
    description:
      "Show the visitor a button to the page of the one service that fits what they told you. Nothing is ordered or booked by this tool. A service that is coming soon must be presented as coming soon, with its early list.",
    parameters: {
      type: "object",
      properties: { service: SERVICE_ENUM },
      required: ["service"],
      additionalProperties: false,
    },
  },
  {
    name: "offer_call",
    description: "Offer the free 20-minute consultation via Cal.com. Shows a button that opens Cal.com so the visitor picks their own time; it does not book anything.",
    parameters: {
      type: "object",
      properties: {
        service: { ...SERVICE_ENUM, description: "Service discussed, if any." },
        summary: { type: "string", description: "Max 200 characters: business type, main goal, timing. No contact details." },
      },
      required: ["summary"],
      additionalProperties: false,
    },
  },
  {
    name: "handoff_whatsapp",
    description:
      "Show the visitor a WhatsApp button that opens a chat with the Purple Cove Labs team with a summary already written. Use it when the visitor asks for a person, when a fact is not in the prompt, when they decline the call, or when they have decided not to go ahead for now. The summary is built by the system; you only choose the reason. Nothing is sent and nobody is notified by this tool.",
    parameters: {
      type: "object",
      properties: { reason: { type: "string", enum: [...HANDOFF_REASONS] } },
      required: ["reason"],
      additionalProperties: false,
    },
  },
  {
    name: "show_page",
    description: "Show the visitor a button to one page or document of the site (the services, how we work, or the presentations). Use it when the full answer lives there. You only choose the page; the link comes from the system.",
    parameters: {
      type: "object",
      properties: { page: { type: "string", enum: [...AGENT_PAGE_KEYS] } },
      required: ["page"],
      additionalProperties: false,
    },
  },
  {
    name: "record_qualification",
    description:
      "Save facts the visitor has told you about their business so you don't ask again. Include only the fields the visitor actually gave you; leave out anything they did not state. Never infer, guess or default a value, and never contact details (phone, email, links, handles). Nothing is shown to the visitor.",
    parameters: {
      type: "object",
      properties: {
        business_type: { type: "string", description: "Type of business, at most 80 characters." },
        pain: { type: "string", description: "What is not working in their business today, in their own words, at most 120 characters." },
        goal: { type: "string", description: "Their main goal, at most 120 characters." },
        timing: { type: "string", description: "How soon they want to start, at most 60 characters." },
        has_website: { type: "boolean", description: "Whether they already have a website." },
        has_google_profile: { type: "boolean", description: "Whether they already have a Google Business Profile." },
        customer_channel: { type: "string", description: "How customers find them today, at most 80 characters." },
        appointments_or_orders: { type: "string", enum: [...APPOINTMENTS_OR_ORDERS], description: "Whether their customers book appointments, place orders, both or neither." },
      },
      additionalProperties: false,
    },
  },
];

// The tools the orchestrator allows for this turn's capability.
export function toolsFor(allowed: readonly AgentToolName[]): ToolDefinition[] {
  return AGENT_TOOLS.filter((tool) => (allowed as readonly string[]).includes(tool.name));
}

export interface ToolResult {
  content: string;
  action?: AgentAction;
  // Whitelisted facts to merge into chat_sessions.qualification.
  qualification?: Qualification;
}

export function runTool(call: ToolCall, services: readonly Service[], context: ToolContext = { known: {}, service: null }): ToolResult {
  const args = call.arguments;
  const offered = (id: unknown) => (isServiceId(id) ? services.find((s) => s.id === id && s.availability !== "hidden") : undefined);

  switch (call.name) {
    case "recommend_service": {
      const service = offered(args.service);
      if (!service) return { content: JSON.stringify({ ok: false, error: "Invalid service." }) };
      // The service is chosen in code from what the visitor said; the model explains it.
      const chosen = chooseService(context.known, services, context.message ?? "");
      if (!chosen) return { content: JSON.stringify({ ok: false, error: "Not enough is known yet to choose a service. Ask one more question instead." }) };
      if (chosen.service !== service.id) {
        return { content: JSON.stringify({ ok: false, error: `Not allowed. The service chosen from what the visitor told you is ${chosen.service}. Reason: ${chosen.reason} Recommend that one.` }) };
      }
      const comingSoon = service.availability === "coming_soon";
      return {
        content: JSON.stringify({
          ok: true,
          shown_to_visitor: `Botón a la página de ${service.name}`,
          note: comingSoon ? "It is coming soon and NOT available. Say so, give no date, and mention the early list on its page." : undefined,
        }),
        action: { type: "recommend_service", service: service.id, name: service.name, href: serviceHref(service.id), comingSoon },
      };
    }
    case "offer_call": {
      const service = offered(args.service)?.id ?? context.service;
      const summary = String(args.summary ?? "").slice(0, 200);
      return {
        content: JSON.stringify({
          ok: true,
          shown_to_visitor: "Botón que abre Cal.com para que el visitante elija día y hora de la asesoría gratis de 20 minutos",
          note: "Nada quedó agendado. El visitante todavía tiene que elegir el horario en Cal.com.",
        }),
        action: { type: "offer_call", service, summary },
      };
    }
    case "handoff_whatsapp": {
      if (!isHandoffReason(args.reason)) return { content: JSON.stringify({ ok: false, error: "Invalid reason." }) };
      const name = services.find((s) => s.id === context.service)?.name ?? null;
      const { url, summary } = buildHandoffUrl(args.reason, context.known, name);
      return {
        content: JSON.stringify({
          ok: true,
          shown_to_visitor: 'Botón "Escribir por WhatsApp" que abre el chat con el resumen ya escrito',
          note: "Nothing was sent and nobody was notified. The visitor still has to press send in WhatsApp. Never say the team was notified or will answer by a certain time.",
        }),
        action: { type: "handoff_whatsapp", reason: args.reason, url, summary },
      };
    }
    case "show_page": {
      if (!isAgentPage(args.page)) return { content: JSON.stringify({ ok: false, error: "Invalid page." }) };
      // A hidden service has no page or presentation to point to.
      const key = args.page.replace("pdf_", "");
      if (isServiceId(key) && !offered(key)) return { content: JSON.stringify({ ok: false, error: "Invalid page." }) };
      const page = AGENT_PAGES[args.page];
      return {
        content: JSON.stringify({ ok: true, shown_to_visitor: `Botón "${page.label}"` }),
        action: { type: "show_page", page: args.page, label: page.label, href: page.href, newTab: page.newTab },
      };
    }
    case "record_qualification": {
      const qualification = sanitizeQualification(args);
      const saved = Object.keys(qualification);
      if (!saved.length) return { content: JSON.stringify({ ok: false, error: "No había nada válido para guardar." }) };
      return { content: JSON.stringify({ ok: true, saved }), qualification };
    }
    default:
      return { content: JSON.stringify({ error: `Unknown tool ${call.name}` }) };
  }
}
