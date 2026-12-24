// Admin-only shapes for the private block of a service and for order payment
// stages. No prices live in this repository: only their structure.

export interface ExtraItem {
  name: string;
  unit: string;
  price: number | null;
}

export interface ServicePrivate {
  service_id: string;
  setup_price: number | null;
  monthly_price: number | null;
  prepaid_discount_pct: number | null;
  payment_split: string;
  internal_notes: string;
  extras: ExtraItem[];
}

export interface PaymentStage {
  label: string;
  amount: number;
  paid: boolean;
  /** Date the payment was marked as received (YYYY-MM-DD). */
  date: string | null;
}

/** The project payment schedule (D30). */
export const DEFAULT_SPLIT = "50/25/25";

/** "50/25/25" → [50, 25, 25]; anything that does not add to 100 falls back. */
export function parseSplit(value: string | null | undefined): number[] {
  const parts = String(value ?? "")
    .split("/")
    .map((p) => Number(p.replace("%", "").trim()))
    .filter((n) => Number.isFinite(n) && n > 0);
  const total = parts.reduce((a, b) => a + b, 0);
  return Math.abs(total - 100) < 0.01 ? parts : DEFAULT_SPLIT.split("/").map(Number);
}

/** Splits a total into stages whose amounts add up exactly, to the cent. */
export function buildStages(total: number, split: number[]): PaymentStage[] {
  const cents = Math.round(total * 100);
  let used = 0;
  return split.map((pct, i) => {
    const part = i === split.length - 1 ? cents - used : Math.round((cents * pct) / 100);
    used += part;
    return { label: `Payment ${i + 1} (${pct}%)`, amount: part / 100, paid: false, date: null };
  });
}

export function statusFromStages(stages: PaymentStage[]): "paid" | "partially_paid" | "pending_first_payment" {
  if (stages.length && stages.every((s) => s.paid)) return "paid";
  return stages.some((s) => s.paid) ? "partially_paid" : "pending_first_payment";
}
