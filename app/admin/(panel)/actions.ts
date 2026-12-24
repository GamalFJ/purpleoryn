"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { DOCS_BUCKET, MEDIA_BUCKET, docsPathFromUrl, storagePathFromUrl } from "@/lib/storage";
import { MARKET_CONTENT_SECTIONS } from "@/lib/marketContent";
import { MARKET_LEAD_STATUSES } from "@/lib/marketLeads";
import { serviceClient } from "@/lib/supabase/service";
import { statusFromStages, type PaymentStage } from "@/lib/admin-services";
import { AVAILABILITIES, SERVICE_IDS, isServiceId } from "@/lib/services";

export type AdminActionState = { status: "idle" } | { status: "saved"; message: string } | { status: "error"; message: string };

const text = (max: number) => z.string().trim().max(max);

// Public pages cache for 5 minutes; saving refreshes them immediately.
function refreshPublicSite() {
  revalidatePath("/", "layout");
}

async function removeStorageObjects(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], urls: (string | null | undefined)[]) {
  const paths = urls.map(storagePathFromUrl).filter((p): p is string => Boolean(p));
  if (paths.length) await supabase.storage.from(MEDIA_BUCKET).remove(paths);
}

async function removeDocObjects(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], urls: (string | null | undefined)[]) {
  const paths = urls.map(docsPathFromUrl).filter((p): p is string => Boolean(p));
  if (paths.length) await supabase.storage.from(DOCS_BUCKET).remove(paths);
}

function parsePrice(raw: FormDataEntryValue | null) {
  const n = Number(String(raw ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN;
}

// market pricing_tiers columns are nullable (unset until a market's real
// cost is confirmed), unlike tiers' NOT NULL prices above.
function parseNullablePrice(raw: FormDataEntryValue | null) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  const n = Number(s.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN;
}

function parseNullableWhole(raw: FormDataEntryValue | null) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  const digits = s.replace(/[^\d]/g, "");
  return digits ? Number(digits) : NaN;
}

// ─── services ───────────────────────────────────────────────────────────────
const lines = (raw: FormDataEntryValue | null) =>
  String(raw ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

const fieldRows = (formData: FormData, fields: string[]) => {
  const columns = fields.map((f) => formData.getAll(f).map((v) => String(v).trim()));
  return (columns[0] ?? []).map((_, i) => columns.map((c) => c[i] ?? ""));
};

const serviceSchema = z.object({
  availability: z.enum(AVAILABILITIES),
  tagline: text(140).min(2, "Tagline is required."),
  outcome: text(400).min(2, "Outcome is required."),
  chips: z.array(text(40)).max(6, "Maximum 6 chips."),
  ideal_for: z.array(text(60)).max(12, "Maximum 12 \"ideal for\" entries."),
  receives: z
    .array(z.object({ title: text(90).min(2, "Every item needs a title."), text: text(400).min(2, "Every item needs a text.") }))
    .min(1, "Keep at least one item.")
    .max(14),
  monthly: z
    .array(z.object({ key: z.string().optional(), value: text(40).min(1, "Every quantity needs a value."), label: text(160).min(1) }))
    .min(1, "Keep at least one quantity.")
    .max(14),
  needs: text(600),
  notes: z.array(text(300)).max(4),
  pdf_url: text(500),
  pdf_pages: z.number().int().min(1).max(400),
});

export async function updateServiceContent(id: string, _prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();
  if (!isServiceId(id)) return { status: "error", message: "Unknown service." };

  const parsed = serviceSchema.safeParse({
    availability: formData.get("availability"),
    tagline: formData.get("tagline"),
    outcome: formData.get("outcome"),
    chips: lines(formData.get("chips")),
    ideal_for: lines(formData.get("ideal_for")),
    receives: fieldRows(formData, ["receive_title", "receive_text"]).map(([title, body]) => ({ title, text: body })),
    monthly: fieldRows(formData, ["quantity_value", "quantity_label", "quantity_key"]).map(([value, label, key]) => ({
      ...(key ? { key } : {}),
      value,
      label,
    })),
    needs: formData.get("needs"),
    notes: lines(formData.get("notes")),
    pdf_url: formData.get("pdf_url"),
    pdf_pages: Number(formData.get("pdf_pages") || 8),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Check the fields." };

  const { pdf_url: pdfUrl, pdf_pages: pages, ...content } = parsed.data;
  if (pdfUrl && !docsPathFromUrl(pdfUrl)) return { status: "error", message: "Upload the PDF with the button above." };

  const { data: before } = await supabase.from("services").select("pdf_url, pdf_meta").eq("id", id).maybeSingle();
  let pdfMeta: string | null = null;
  if (pdfUrl) {
    const head = await fetch(pdfUrl, { method: "HEAD", cache: "no-store" }).catch(() => null);
    const bytes = Number(head?.headers.get("content-length") ?? 0);
    pdfMeta = `PDF, ${pages} páginas${bytes ? `, ${(bytes / 1_000_000).toFixed(1)} MB` : ""}`;
  }

  const { error } = await supabase
    .from("services")
    .update({ ...content, pdf_url: pdfUrl || null, pdf_meta: pdfMeta })
    .eq("id", id);
  if (error) return { status: "error", message: "Couldn't save. Try again." };

  if (before?.pdf_url && before.pdf_url !== pdfUrl) await removeDocObjects(supabase, [before.pdf_url]);
  refreshPublicSite();
  revalidatePath("/admin/servicios", "layout");
  return { status: "saved", message: "Public content saved." };
}

const optionalAmount = (label: string, max = 100_000_000) =>
  z
    .union([z.null(), z.number()])
    .refine((v) => v === null || (Number.isFinite(v) && v >= 0 && v <= max), `Invalid ${label}.`);

const privateSchema = z.object({
  setup_price: optionalAmount("setup price"),
  monthly_price: optionalAmount("monthly price"),
  prepaid_discount_pct: optionalAmount("discount", 100),
  payment_split: text(40).refine(
    (v) => v === "" || Math.abs(v.split("/").reduce((a, b) => a + Number(b.replace("%", "")), 0) - 100) < 0.01,
    "The payment split must add up to 100, like 50/25/25.",
  ),
  internal_notes: text(4000),
  extras: z.array(z.object({ name: text(80).min(1, "Every extra needs a name."), unit: text(40), price: optionalAmount("extra price") })).max(20),
});

export async function updateServicePrivate(id: string, _prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();
  if (!isServiceId(id)) return { status: "error", message: "Unknown service." };

  const parsed = privateSchema.safeParse({
    setup_price: parseNullablePrice(formData.get("setup_price")),
    monthly_price: parseNullablePrice(formData.get("monthly_price")),
    prepaid_discount_pct: parseNullablePrice(formData.get("prepaid_discount_pct")),
    payment_split: formData.get("payment_split"),
    internal_notes: formData.get("internal_notes"),
    extras: fieldRows(formData, ["extra_name", "extra_unit", "extra_price"]).map(([name, unit, price]) => ({
      name,
      unit,
      price: parseNullablePrice(price ?? ""),
    })),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Check the fields." };

  const { error } = await supabase.from("service_private").upsert({ service_id: id, ...parsed.data });
  if (error) return { status: "error", message: "Couldn't save. Try again." };

  revalidatePath("/admin", "layout");
  return { status: "saved", message: "Private block saved." };
}

// ─── site settings ──────────────────────────────────────────────────────────
const settingsSchema = z.object({
  hero_headline: text(140),
  hero_subheadline: text(220),
  hero_image_url: text(500),
  about_image_url: text(500),
  about_bio: text(1200),
});

export async function updateSettings(_prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();
  const parsed = settingsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Check the fields." };

  const { data: before } = await supabase
    .from("site_settings")
    .select("hero_image_url, about_image_url")
    .eq("id", 1)
    .single();
  const { error } = await supabase.from("site_settings").update(parsed.data).eq("id", 1);
  if (error) return { status: "error", message: "Couldn't save. Try again." };

  // Delete images that were replaced or removed.
  await removeStorageObjects(supabase, [
    before?.hero_image_url !== parsed.data.hero_image_url ? before?.hero_image_url : null,
    before?.about_image_url !== parsed.data.about_image_url ? before?.about_image_url : null,
  ]);
  refreshPublicSite();
  return { status: "saved", message: "Settings saved." };
}

// ─── portfolio ──────────────────────────────────────────────────────────────
const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const portfolioSchema = z
  .object({
    title: text(120).min(2, "Title is required."),
    slug: text(80),
    summary: text(300),
    description: text(4000),
    results: text(400),
    results_source: text(200),
    link: text(300).refine((v) => v === "" || /^https?:\/\//.test(v), "The link must start with https://"),
    cover_image_url: text(500),
    image_urls: z.array(text(500)).max(12, "Maximum 12 gallery images."),
    published: z.boolean(),
    sort_order: z.number().int().min(0).max(999),
  })
  .refine((v) => !v.published || v.results === "" || v.results_source !== "", {
    message: "To publish results, say where they come from (source).",
  });

export async function savePortfolioItem(id: string | null, _prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const parsed = portfolioSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    summary: formData.get("summary"),
    description: formData.get("description"),
    results: formData.get("results"),
    results_source: formData.get("results_source"),
    link: formData.get("link"),
    cover_image_url: formData.get("cover_image_url"),
    image_urls: formData.getAll("image_urls").map(String).filter(Boolean),
    published: formData.get("published") === "on",
    sort_order: Number(formData.get("sort_order") || 0),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Check the fields." };

  const v = parsed.data;
  const row = {
    title: v.title,
    slug: slugify(v.slug || v.title) || crypto.randomUUID().slice(0, 8),
    summary: v.summary,
    description: v.description,
    results: v.results,
    results_source: v.results_source,
    link: v.link || null,
    cover_image_url: v.cover_image_url || null,
    cover_image_path: storagePathFromUrl(v.cover_image_url),
    image_urls: v.image_urls,
    image_paths: v.image_urls.map(storagePathFromUrl).filter((p): p is string => Boolean(p)),
    published: v.published,
    sort_order: v.sort_order,
  };

  if (id) {
    const { data: before } = await supabase.from("portfolio_items").select("cover_image_url, image_urls").eq("id", id).single();
    const { error } = await supabase.from("portfolio_items").update(row).eq("id", id);
    if (error) {
      return { status: "error", message: error.code === "23505" ? "A case study with that slug already exists." : "Couldn't save." };
    }
    const keep = new Set([row.cover_image_url, ...row.image_urls]);
    await removeStorageObjects(
      supabase,
      [before?.cover_image_url, ...((before?.image_urls as string[] | null) ?? [])].filter((u) => u && !keep.has(u)),
    );
    refreshPublicSite();
    return { status: "saved", message: v.published ? "Case study saved and published." : "Draft saved." };
  }

  const { data: created, error } = await supabase.from("portfolio_items").insert(row).select("id").single();
  if (error || !created) {
    return { status: "error", message: error?.code === "23505" ? "A case study with that slug already exists." : "Couldn't create the case study." };
  }
  refreshPublicSite();
  redirect(`/admin/portafolio/${created.id}?created=1`);
}

export async function deletePortfolioItem(id: string) {
  const { supabase } = await requireAdmin();
  const { data: before } = await supabase.from("portfolio_items").select("cover_image_url, image_urls").eq("id", id).single();
  const { error } = await supabase.from("portfolio_items").delete().eq("id", id);
  if (!error) {
    await removeStorageObjects(supabase, [before?.cover_image_url, ...((before?.image_urls as string[] | null) ?? [])]);
    refreshPublicSite();
  }
  redirect("/admin/portafolio");
}

export async function signOut() {
  const { supabase } = await requireAdmin();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ─── multi-market: pricing / content / leads / orders ──────────────────────
// markets, pricing_tiers, market_content, market_leads and orders have RLS
// enabled with NO policies (service-role only by design, see the Phase 1
// migration) -- requireAdmin()'s session client can't read or write them at
// all. requireAdmin() is still called first in every action below: it's the
// only thing standing between these tables and an unauthenticated caller,
// since the service-role client itself bypasses RLS entirely.

const nullableNonNegative = (message: string) =>
  z.union([z.null(), z.number()]).refine((v) => v === null || (Number.isFinite(v) && v >= 0), message);
const nullableNonNegativeInt = (message: string) =>
  z.union([z.null(), z.number()]).refine((v) => v === null || (Number.isInteger(v) && v >= 0), message);

const marketPricingTierSchema = z.object({
  tier_name: text(60).min(1, "Name is required."),
  one_time_price: nullableNonNegative("Invalid one-time price."),
  monthly_price: nullableNonNegative("Invalid monthly price."),
  conversation_cap: nullableNonNegativeInt("Invalid conversation cap."),
  overage_rate: nullableNonNegative("Invalid overage rate."),
  recommended: z.boolean(),
});

export async function updateMarketPricingTier(id: string, _prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  await requireAdmin();
  const parsed = marketPricingTierSchema.safeParse({
    tier_name: formData.get("tier_name"),
    one_time_price: parseNullablePrice(formData.get("one_time_price")),
    monthly_price: parseNullablePrice(formData.get("monthly_price")),
    conversation_cap: parseNullableWhole(formData.get("conversation_cap")),
    overage_rate: parseNullablePrice(formData.get("overage_rate")),
    recommended: formData.get("recommended") === "on",
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Check the fields." };

  const supabase = serviceClient();
  // No unique partial index here (unlike tiers.recommended): enforce
  // "at most one recommended tier per market" in code instead.
  if (parsed.data.recommended) {
    const { data: row } = await supabase.from("pricing_tiers").select("market_id").eq("id", id).single();
    if (row) await supabase.from("pricing_tiers").update({ recommended: false }).eq("market_id", row.market_id).neq("id", id);
  }
  const { error } = await supabase.from("pricing_tiers").update(parsed.data).eq("id", id);
  if (error) return { status: "error", message: "Couldn't save. Try again." };

  revalidatePath("/", "layout");
  revalidatePath("/admin/market-pricing", "layout");
  return { status: "saved", message: `${parsed.data.tier_name} saved.` };
}

export async function upsertMarketContent(marketId: string, _prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  await requireAdmin();
  const rows = MARKET_CONTENT_SECTIONS.filter(({ key }) => marketId !== "do" || !key.startsWith("hero_")).map(({ key }) => ({
    market_id: marketId,
    section_key: key,
    content: String(formData.get(key) ?? "").trim().slice(0, 5000),
  }));

  const { error } = await serviceClient().from("market_content").upsert(rows, { onConflict: "market_id,section_key" });
  if (error) return { status: "error", message: "Couldn't save. Try again." };

  revalidatePath("/", "layout");
  revalidatePath("/admin/market-content", "layout");
  return { status: "saved", message: "Content saved." };
}

export async function updateMarketLeadStatus(id: string, formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status"));
  if (!(MARKET_LEAD_STATUSES as readonly string[]).includes(status)) return;
  await serviceClient().from("market_leads").update({ status }).eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function updateMarketLeadNotes(id: string, formData: FormData) {
  await requireAdmin();
  const notes = String(formData.get("admin_notes") ?? "").trim().slice(0, 4000);
  await serviceClient().from("market_leads").update({ admin_notes: notes || null }).eq("id", id);
  revalidatePath("/admin/leads", "layout");
}

// ─── orders ─────────────────────────────────────────────────────────────────
const orderSchema = z.object({
  lead_id: z.string().uuid(),
  service: z.enum(SERVICE_IDS),
  currency: z.enum(["DOP", "USD", "CAD"]),
  one_time_price: z.number({ message: "Write the setup price." }).min(0, "Invalid setup price."),
  monthly_price: z.number({ message: "Write the monthly price." }).min(0, "Invalid monthly price."),
  stages: z.array(z.object({ label: text(80).min(1, "Every stage needs a name."), amount: z.number().min(0, "Invalid stage amount.") })).min(1).max(8),
});

export async function createOrder(_prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  await requireAdmin();
  const amounts = formData.getAll("stage_amount").map((v) => parsePrice(v));
  const parsed = orderSchema.safeParse({
    lead_id: formData.get("lead_id"),
    service: formData.get("service"),
    currency: formData.get("currency"),
    one_time_price: parsePrice(formData.get("one_time_price")),
    monthly_price: parsePrice(formData.get("monthly_price")),
    stages: formData.getAll("stage_label").map((label, i) => ({ label: String(label), amount: amounts[i] })),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Check the fields." };

  const v = parsed.data;
  const staged = v.stages.reduce((sum, st) => sum + Math.round(st.amount * 100), 0);
  if (staged !== Math.round(v.one_time_price * 100)) {
    return { status: "error", message: "The payment stages must add up to the setup price." };
  }

  const supabase = serviceClient();
  const { data: lead } = await supabase.from("market_leads").select("id, market_id").eq("id", v.lead_id).maybeSingle();
  if (!lead) return { status: "error", message: "That lead no longer exists." };

  const { error } = await supabase.from("orders").insert({
    lead_id: lead.id,
    market_id: lead.market_id ?? "do",
    service: v.service,
    currency: v.currency,
    one_time_price: v.one_time_price,
    monthly_price: v.monthly_price,
    payment_status: "pending_first_payment",
    payment_stages: v.stages.map((st) => ({ ...st, paid: false, date: null })),
  });
  if (error) return { status: "error", message: "Couldn't create the order. Try again." };

  revalidatePath("/admin", "layout");
  redirect("/admin/orders");
}

export async function setOrderStage(id: string, index: number, paid: boolean): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();
  const supabase = serviceClient();
  const { data: order } = await supabase.from("orders").select("payment_stages, payment_status").eq("id", id).maybeSingle();
  const stages = (order?.payment_stages ?? []) as PaymentStage[];
  if (!order || !stages[index]) return { success: false, error: "Payment stage not found." };

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santo_Domingo" }).format(new Date());
  stages[index] = { ...stages[index], paid, date: paid ? today : null };
  const { error } = await supabase
    .from("orders")
    .update({
      payment_stages: stages,
      payment_status: order.payment_status === "cancelled" ? "cancelled" : statusFromStages(stages),
    })
    .eq("id", id);
  if (error) return { success: false, error: error.message };
  revalidatePath("/admin", "layout");
  return { success: true };
}

export async function updateMarketOrderPaymentStatus(id: string, formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("payment_status") ?? "").trim().slice(0, 60);
  if (!status) return;
  await serviceClient().from("orders").update({ payment_status: status }).eq("id", id);
  revalidatePath("/admin/orders", "layout");
  revalidatePath("/admin/market-orders", "layout");
  revalidatePath("/admin", "layout");
}

export async function setOrderPaymentStatus(id: string, paymentStatus: string): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();
  const status = String(paymentStatus ?? "").trim().slice(0, 60);
  if (!status) return { success: false, error: "Payment status is required." };
  const { error } = await serviceClient().from("orders").update({ payment_status: status }).eq("id", id);
  if (error) return { success: false, error: error.message };
  revalidatePath("/admin/orders", "layout");
  revalidatePath("/admin/market-orders", "layout");
  revalidatePath("/admin", "layout");
  return { success: true };
}

export async function updateBookingStatus(id: string, formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status") ?? "").trim();
  if (!["created", "rescheduled", "cancelled"].includes(status)) return;
  await serviceClient().from("market_bookings").update({
    booking_status: status,
    updated_at: new Date().toISOString(),
  }).eq("id", id);
  revalidatePath("/admin/leads", "layout");
}

