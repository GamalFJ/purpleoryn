import "server-only";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { publicClient } from "@/lib/supabase/server";
import {
  AVAILABILITIES,
  DEFAULT_CONTENT,
  DEFAULT_SERVICES,
  SERVICE_IDS,
  buildService,
  isComingSoon,
  type Availability,
  type QuantityItem,
  type ReceiveItem,
  type Service,
  type ServiceContent,
  type ServiceId,
} from "@/lib/services";

type Row = Record<string, unknown>;

const text = (v: unknown, fallback: string) => (typeof v === "string" && v.trim() ? v : fallback);
const list = <T>(v: unknown, fallback: T[], ok: (item: unknown) => boolean): T[] =>
  Array.isArray(v) && v.every(ok) && v.length ? (v as T[]) : fallback;
const isString = (v: unknown) => typeof v === "string";
const isReceive = (v: unknown) => !!v && typeof (v as Row).title === "string" && typeof (v as Row).text === "string";
const isQuantity = (v: unknown) => !!v && typeof (v as Row).value === "string" && typeof (v as Row).label === "string";

export function rowToContent(id: ServiceId, r: Row): ServiceContent {
  const d = DEFAULT_CONTENT[id];
  return {
    availability: AVAILABILITIES.includes(r.availability as Availability) ? (r.availability as Availability) : d.availability,
    tagline: text(r.tagline, d.tagline),
    outcome: text(r.outcome, d.outcome),
    chips: list<string>(r.chips, d.chips, isString),
    idealFor: list<string>(r.ideal_for, d.idealFor, isString),
    receives: list<ReceiveItem>(r.receives, d.receives, isReceive),
    monthly: list<QuantityItem>(r.monthly, d.monthly, isQuantity),
    needs: text(r.needs, d.needs),
    // An empty list of notes is a valid edit, unlike an empty scope.
    notes: Array.isArray(r.notes) ? (r.notes.filter(isString) as string[]) : d.notes,
    pdfUrl: typeof r.pdf_url === "string" && r.pdf_url ? r.pdf_url : null,
    pdfMeta: typeof r.pdf_meta === "string" && r.pdf_meta ? r.pdf_meta : null,
  };
}

async function load(): Promise<readonly Service[]> {
  if (!isSupabaseConfigured()) return DEFAULT_SERVICES;
  const task = (async () => {
    try {
      const { data, error } = await publicClient().from("services").select("*");
      if (error || !data) return DEFAULT_SERVICES;
      const rows = data as Row[];
      // Row security hides "hidden" services from visitors, so a service that
      // is missing from a successful read is hidden, not unknown.
      return SERVICE_IDS.map((id) => {
        const row = rows.find((r) => r.id === id);
        return buildService(id, row ? rowToContent(id, row) : { ...DEFAULT_CONTENT[id], availability: "hidden" });
      });
    } catch {
      return DEFAULT_SERVICES;
    }
  })();
  const timeout = new Promise<readonly Service[]>((resolve) => setTimeout(() => resolve(DEFAULT_SERVICES), 1200));
  return Promise.race([task, timeout]);
}

/** All three, including hidden ones. One read per request. */
export const getAllServices = cache(load);

/** What visitors may see, the ones they can buy today first. */
export async function getServices(): Promise<Service[]> {
  const visible = (await getAllServices()).filter((s) => s.availability !== "hidden");
  return [...visible.filter((s) => !isComingSoon(s)), ...visible.filter(isComingSoon)];
}

export async function getService(id: ServiceId): Promise<Service> {
  const all = await getAllServices();
  return all.find((s) => s.id === id) ?? buildService(id);
}
