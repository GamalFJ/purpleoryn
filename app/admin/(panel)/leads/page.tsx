import Link from "next/link";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/admin/fields";
import { requireAdmin } from "@/lib/admin";
import { cn } from "@/lib/cn";
import type { LeadAnswers } from "@/lib/lead-questions";
import { LEAD_STATUS_LABEL, type LeadStatus } from "@/lib/leads";
import { MARKET_LEAD_STATUSES, MARKET_LEAD_STATUS_BADGE, MARKET_LEAD_STATUS_LABEL, type MarketLeadStatus } from "@/lib/marketLeads";
import { SERVICE_IDS, isServiceId, serviceName, type ServiceId } from "@/lib/services";
import { serviceClient } from "@/lib/supabase/service";
import { updateBookingStatus, updateMarketLeadNotes, updateMarketLeadStatus } from "../actions";
import { formatDate } from "../prospectos/shared";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ tab?: string; market?: string; service?: string; status?: string; source?: string; q?: string }>;

const SCOPE: Record<ServiceId, string> = { presence: "svc-presence", frecuente: "svc-frecuente", operations: "svc-operations" };

function ServiceBadge({ service }: { service: unknown }) {
  if (!isServiceId(service)) return <span className="rounded-full bg-line px-2.5 py-0.5 text-xs text-muted">No service</span>;
  return (
    <span className={cn(SCOPE[service], "rounded-full bg-[var(--svc-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--svc-ink)]")}>
      {serviceName(service)}
    </span>
  );
}

const card = "rounded-[var(--radius-panel)] border border-line bg-surface p-4 sm:p-5";

export default async function LeadsPage({ searchParams }: { searchParams: SearchParams }) {
  const { tab = "leads", market, service, status, source, q } = await searchParams;
  const { supabase: sessionClient } = await requireAdmin();
  const supabase = serviceClient();

  const tabs = [
    { key: "leads", label: "Leads" },
    { key: "bookings", label: "Bookings" },
    { key: "archive", label: "Archive" },
  ];
  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold sm:text-3xl">Leads</h1>
      <nav aria-label="View" className="flex gap-1.5 rounded-full border border-line bg-surface p-1 text-sm">
        {tabs.map((t) => (
          <Link key={t.key} href={`/admin/leads?tab=${t.key}`} aria-current={tab === t.key ? "page" : undefined} className={cn("rounded-full px-3.5 py-1.5 font-medium", tab === t.key ? "bg-accent text-accent-ink" : "text-muted hover:text-ink")}>
            {t.label}
          </Link>
        ))}
      </nav>
    </div>
  );

  if (tab === "archive") {
    const { data: old } = await sessionClient.from("leads").select("id, created_at, name, business, whatsapp, plan, status").order("created_at", { ascending: false }).limit(300);
    return (
      <div className="space-y-5">
        {header}
        <p className="text-sm text-muted">The old plan form, kept as it was. Read only.</p>
        <ul className="divide-y divide-line rounded-[var(--radius-panel)] border border-line bg-surface">
          {(old ?? []).map((l) => (
            <li key={l.id}>
              <Link href={`/admin/prospectos/${l.id}`} className="flex flex-wrap items-center justify-between gap-2 p-4 hover:bg-accent-soft/50">
                <span>
                  <span className="font-medium text-ink">{l.name}</span>
                  <span className="ml-2 text-sm text-muted">{l.business}</span>
                </span>
                <span className="text-sm text-muted">
                  {LEAD_STATUS_LABEL[l.status as LeadStatus] ?? l.status} · {formatDate(l.created_at)}
                </span>
              </Link>
            </li>
          ))}
          {!old?.length && <li className="p-4 text-muted">No archived leads.</li>}
        </ul>
      </div>
    );
  }

  if (tab === "bookings") {
    const { data: bookings } = await supabase.from("market_bookings").select("*, market_leads(business_name)").order("booking_start", { ascending: false }).limit(200);
    return (
      <div className="space-y-5">
        {header}
        <ul className="space-y-3">
          {(bookings ?? []).map((b) => (
            <li key={b.id} className={cn(card, "flex flex-wrap items-center justify-between gap-3")}>
              <div>
                <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                  {b.attendee_name} <ServiceBadge service={b.service} />
                  <span className="text-xs font-normal uppercase text-muted">{b.market_id}</span>
                </p>
                <p className="text-sm text-muted">
                  {new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: b.attendee_time_zone || "America/Santo_Domingo" }).format(new Date(b.booking_start))} ({b.attendee_time_zone || "America/Santo_Domingo"}) · {b.event_title}
                </p>
                <p className="text-sm text-muted">
                  {b.attendee_email}
                  {b.attendee_phone ? ` · ${b.attendee_phone}` : ""}
                </p>
              </div>
              <form action={updateBookingStatus.bind(null, b.id)} className="flex items-center gap-2">
                <select name="status" aria-label="Booking status" defaultValue={b.booking_status} className={cn(inputClass, "h-10 w-auto text-sm")}>
                  <option value="created">Created</option>
                  <option value="rescheduled">Rescheduled</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <button type="submit" className={buttonClass("secondary", "sm")}>
                  Save
                </button>
              </form>
            </li>
          ))}
          {!bookings?.length && <li className={cn(card, "text-muted")}>No bookings yet.</li>}
        </ul>
      </div>
    );
  }

  // WhatsApp clicks are rows with no name: counted, not listed as people.
  let query = supabase.from("market_leads").select("*, market_bookings(booking_start, booking_status)").not("name", "is", null).order("created_at", { ascending: false }).limit(300);
  if (market) query = query.eq("market_id", market);
  if (isServiceId(service)) query = query.eq("service", service);
  if (status && (MARKET_LEAD_STATUSES as readonly string[]).includes(status)) query = query.eq("status", status);
  if (source) query = query.eq("source", source);
  // Characters that would change the filter expression are dropped.
  const term = (q ?? "").replace(/[,()%*\\]/g, " ").trim();
  if (term) query = query.or(`name.ilike.%${term}%,business_name.ilike.%${term}%,phone.ilike.%${term}%`);

  const [{ data: leads }, { data: clicks }, { data: sources }, { data: markets }] = await Promise.all([
    query,
    supabase.from("market_leads").select("service").is("name", null).eq("channel", "whatsapp").limit(5000),
    supabase.from("market_leads").select("source").not("source", "is", null).limit(1000),
    supabase.from("markets").select("id, name").order("id"),
  ]);

  const clickCounts = new Map<string, number>();
  for (const c of clicks ?? []) clickCounts.set(c.service ?? "none", (clickCounts.get(c.service ?? "none") ?? 0) + 1);
  const sourceOptions = [...new Set((sources ?? []).map((s) => s.source as string))].sort();

  const filter = (name: string, value: string | undefined, label: string, options: [string, string][]) => (
    <select name={name} defaultValue={value ?? ""} aria-label={label} className={cn(inputClass, "h-10 w-auto text-sm")}>
      <option value="">{label}: all</option>
      {options.map(([v, l]) => (
        <option key={v} value={v}>
          {l}
        </option>
      ))}
    </select>
  );

  return (
    <div className="space-y-5">
      {header}
      <p className="text-sm text-muted">
        WhatsApp clicks (no name given):{" "}
        {[...SERVICE_IDS.map((id) => `${serviceName(id)} ${clickCounts.get(id) ?? 0}`), `no service ${clickCounts.get("none") ?? 0}`].join(", ")}
      </p>
      <form className="flex flex-wrap gap-2" method="get">
        <input name="q" defaultValue={q} placeholder="Name, business or phone" aria-label="Search" className={cn(inputClass, "h-10 w-full text-sm sm:w-64")} />
        {filter("market", market, "Market", (markets ?? []).map((m) => [m.id, m.name]))}
        {filter("service", service, "Service", SERVICE_IDS.map((id) => [id, serviceName(id)]))}
        {filter("status", status, "Status", MARKET_LEAD_STATUSES.map((s) => [s, MARKET_LEAD_STATUS_LABEL[s]]))}
        {filter("source", source, "Source", sourceOptions.map((s) => [s, s]))}
        <button type="submit" className={buttonClass("secondary", "sm")}>
          Filter
        </button>
        <Link href="/admin/leads" className="self-center text-sm text-muted underline-offset-4 hover:underline">
          Clear
        </Link>
      </form>

      <ul className="space-y-3">
        {(leads ?? []).map((lead) => {
          const a = (lead.answers ?? {}) as LeadAnswers;
          const booking = ((lead.market_bookings ?? []) as { booking_start: string; booking_status: string }[])
            .slice()
            .sort((x, y) => y.booking_start.localeCompare(x.booking_start))[0];
          const phone = String(lead.phone ?? "").replace(/\D/g, "");
          const about = isServiceId(lead.service) ? serviceName(lead.service) : "nuestros servicios";
          const text = `Hola ${String(lead.name).split(" ")[0]}, le escribe Gamal de Purple Cove Labs. Recibimos sus datos sobre ${about}.`;
          const facts = [
            ["Business type", a.business_type],
            ["Messages a day", a.messages_per_day],
            ["Wants to start", a.start_when],
            ["UTM", [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(" / ")],
            ["Landing page", a.landing_page],
            ["Referrer", a.referrer],
            ["Source", lead.source],
            ["Interest", lead.tier_interest],
          ].filter(([, v]) => v);
          return (
            <li key={lead.id} className={card}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                    {lead.name} <ServiceBadge service={lead.service} />
                    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", MARKET_LEAD_STATUS_BADGE[lead.status as MarketLeadStatus])}>
                      {MARKET_LEAD_STATUS_LABEL[lead.status as MarketLeadStatus] ?? lead.status}
                    </span>
                  </p>
                  <p className="text-sm text-muted">
                    {lead.business_name || "No business"} · {lead.phone || "No phone"}
                    {lead.email ? ` · ${lead.email}` : ""} · {String(lead.market_id).toUpperCase()} · {formatDate(lead.created_at)}
                  </p>
                  {booking && (
                    <p className="mt-1 text-sm font-medium text-ink">
                      Consultation: {formatDate(booking.booking_start)} ({booking.booking_status})
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {phone && (
                    <a href={`https://wa.me/${phone}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "sm")}>
                      <WhatsappLogo size={16} weight="bold" /> WhatsApp
                    </a>
                  )}
                  <Link href={`/admin/orders/new?lead=${lead.id}`} className={buttonClass("primary", "sm")}>
                    Create order
                  </Link>
                </div>
              </div>

              {facts.length > 0 && (
                <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {facts.map(([k, v]) => (
                    <div key={k} className="flex gap-1.5">
                      <dt className="text-muted">{k}:</dt>
                      <dd className="break-all text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {lead.message && <p className="mt-2 whitespace-pre-wrap break-words rounded-xl bg-paper p-3 text-sm text-body">{lead.message}</p>}
              {lead.notes && <p className="mt-2 text-sm text-muted">Booking notes: {lead.notes}</p>}

              <div className="mt-3 flex flex-col gap-3 border-t border-line pt-3 lg:flex-row lg:items-start">
                <form action={updateMarketLeadStatus.bind(null, lead.id)} className="flex items-center gap-2">
                  <select name="status" aria-label="Status" defaultValue={lead.status} className={cn(inputClass, "h-10 w-auto text-sm")}>
                    {MARKET_LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {MARKET_LEAD_STATUS_LABEL[s]}
                      </option>
                    ))}
                  </select>
                  <button type="submit" className={buttonClass("secondary", "sm")}>
                    Save status
                  </button>
                </form>
                <form action={updateMarketLeadNotes.bind(null, lead.id)} className="flex flex-1 items-start gap-2">
                  <textarea name="admin_notes" aria-label="Private notes" placeholder="Private notes" rows={2} defaultValue={lead.admin_notes ?? ""} className={cn(inputClass, "py-2 text-sm")} />
                  <button type="submit" className={buttonClass("secondary", "sm")}>
                    Save note
                  </button>
                </form>
              </div>
            </li>
          );
        })}
        {!leads?.length && <li className={cn(card, "text-muted")}>No leads match.</li>}
      </ul>
    </div>
  );
}
