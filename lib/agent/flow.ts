// Conversation-flow bookkeeping kept in chat_sessions.flow (jsonb), separate from the visitor's
// own words in `qualification`. Written only by /api/chat through chat_apply_state. Nothing here
// is shown to the visitor.
import type { Objection } from "@/lib/agent/objections";
import { QUALIFICATION_KEYS, type QualificationKey } from "@/lib/agent/qualification";
import { isServiceId, type ServiceId } from "@/lib/services";

export const SALES_STAGES = ["discovery", "recommended", "objection_1", "objection_2", "released"] as const;
export type SalesStage = (typeof SALES_STAGES)[number];

// Telegram alerts already sent for this conversation; each kind is sent at most once.
export const ALERT_KINDS = ["handoff", "call"] as const;
export type AlertKind = (typeof ALERT_KINDS)[number];

export interface Flow {
  sales_stage?: SalesStage;
  // The service recommended in this conversation (the old recommended_plan column only takes plan names).
  recommended_service?: ServiceId;
  // The receptionist made an offer a bare "Sí" would accept; the next turn resolves it.
  pending_offer?: "sales";
  // That offer was already made once in this conversation; it is not repeated.
  sales_offered?: boolean;
  // Questions already asked once. A question is never asked twice: a skipped answer is not pressed.
  asked?: QualificationKey[];
  // Consecutive turns that ended on an unknown fact or a repeated question.
  failed_turns?: number;
  // The "this chat is the agent we install" line may be used once per conversation.
  demo_line_used?: boolean;
  alerts?: AlertKind[];
}

export function sanitizeFlow(raw: unknown): Flow {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const out: Flow = {};
  if (typeof src.sales_stage === "string" && (SALES_STAGES as readonly string[]).includes(src.sales_stage)) {
    out.sales_stage = src.sales_stage as SalesStage;
  }
  if (src.pending_offer === "sales") out.pending_offer = "sales";
  if (src.sales_offered === true) out.sales_offered = true;
  if (isServiceId(src.recommended_service)) out.recommended_service = src.recommended_service;
  if (Array.isArray(src.asked)) {
    const keys = src.asked.filter((k): k is QualificationKey => (QUALIFICATION_KEYS as readonly unknown[]).includes(k));
    if (keys.length) out.asked = [...new Set(keys)];
  }
  if (typeof src.failed_turns === "number" && Number.isInteger(src.failed_turns) && src.failed_turns >= 0 && src.failed_turns <= 50) {
    out.failed_turns = src.failed_turns;
  }
  if (src.demo_line_used === true) out.demo_line_used = true;
  if (Array.isArray(src.alerts)) {
    const kinds = src.alerts.filter((k): k is AlertKind => (ALERT_KINDS as readonly unknown[]).includes(k));
    if (kinds.length) out.alerts = [...new Set(kinds)];
  }
  return out;
}

const AFTER_RECOMMENDATION: readonly SalesStage[] = ["recommended", "objection_1", "objection_2"];

// The sales stage after this turn. Only code advances it, never the model.
//   discovery -> recommended when a service button is shown this turn;
//   recommended -> objection_1 -> objection_2 on each objection;
//   a second objection round that still ends in an objection, a clear no or "not now" -> released.
// `released` is final: the agent stops pitching.
export function nextSalesStage(current: SalesStage | undefined, recommendedThisTurn: boolean, objection: Objection | null = null): SalesStage | undefined {
  if (current === "released") return current;
  if (current === undefined || current === "discovery") return recommendedThisTurn ? "recommended" : current;
  if (!AFTER_RECOMMENDATION.includes(current) || !objection) return current;
  if (objection === "decline" || objection === "not_now") return "released";
  if (current === "recommended") return "objection_1";
  if (current === "objection_1") return "objection_2";
  return "released"; // objection_2 and another objection
}

export interface FlowTurn {
  // The service recommended this turn, if any.
  recommended: ServiceId | null;
  objection: Objection | null;
  // The question this turn asked the visitor (sales or booking), if any.
  asks: QualificationKey | null;
  // The receptionist offered to help choose a plan: a bare "Sí" next turn means yes.
  offeredSales: boolean;
  newAlerts: readonly AlertKind[];
}

// The whole flow after this turn, computed in one place so it can be tested.
export function nextFlow(stored: Flow, turn: FlowTurn): Flow {
  const next: Flow = { ...stored };
  delete next.pending_offer; // a pending offer lives for exactly one turn
  if (turn.offeredSales) {
    next.pending_offer = "sales";
    next.sales_offered = true;
  }

  const stage = nextSalesStage(stored.sales_stage, Boolean(turn.recommended), turn.objection);
  if (stage) next.sales_stage = stage;

  if (turn.asks && !(stored.asked ?? []).includes(turn.asks)) next.asked = [...(stored.asked ?? []), turn.asks];
  if (turn.recommended) next.recommended_service = turn.recommended;
  if (turn.newAlerts.length) next.alerts = [...new Set([...(stored.alerts ?? []), ...turn.newAlerts])];
  return next;
}

export function sameFlow(a: Flow, b: Flow): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
