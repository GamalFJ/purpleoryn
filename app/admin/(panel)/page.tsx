import Link from "next/link";
import { CalendarCheck, ChatCircleText, Gauge, ImageSquare, Receipt, Tag, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { IconTile } from "@/components/ui/IconTile";
import { requireAdmin } from "@/lib/admin";
import { SERVICE_IDS, serviceName } from "@/lib/services";
import { serviceClient } from "@/lib/supabase/service";
import type { Tone } from "@/lib/tone";
import { formatDate } from "./prospectos/shared";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const { supabase } = await requireAdmin();
  const svc = serviceClient();
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const [
    { data: weekLeads },
    { count: notContacted },
    { data: upcoming },
    { data: services },
    { data: prices },
    { count: published },
    { count: chats },
    { count: orders },
  ] = await Promise.all([
    svc.from("market_leads").select("service").not("name", "is", null).gte("created_at", weekAgo),
    svc.from("market_leads").select("id", { count: "exact", head: true }).not("name", "is", null).eq("status", "new"),
    svc.from("market_bookings").select("id, attendee_name, booking_start, service").gte("booking_start", now.toISOString()).neq("booking_status", "cancelled").order("booking_start").limit(5),
    supabase.from("services").select("id, pdf_url"),
    supabase.from("service_private").select("service_id, setup_price, monthly_price"),
    supabase.from("portfolio_items").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("chat_sessions").select("id", { count: "exact", head: true }),
    svc.from("orders").select("id", { count: "exact", head: true }),
  ]);

  const weekCount = (id: string) => (weekLeads ?? []).filter((l) => l.service === id).length;
  const unpriced = SERVICE_IDS.filter((id) => {
    const p = prices?.find((x) => x.service_id === id);
    return p?.setup_price == null || p?.monthly_price == null;
  });

  const cards: { href: string; title: string; desc: string; icon: typeof Gauge; tone: Tone }[] = [
    { href: "/admin/leads?status=new", title: "Leads", desc: `${notContacted ?? 0} not contacted yet.`, icon: UsersThree, tone: "teal" },
    { href: "/admin/orders", title: "Orders", desc: `${orders ?? 0} orders.`, icon: Receipt, tone: "rose" },
    { href: "/admin/conversaciones", title: "Conversations", desc: `${chats ?? 0} chats with Oryn saved.`, icon: ChatCircleText, tone: "teal" },
    { href: "/admin/servicios", title: "Services", desc: "Availability, copy, presentations and private prices.", icon: Tag, tone: "amber" },
    { href: "/admin/portafolio", title: "Portfolio", desc: `${published ?? 0} published.`, icon: ImageSquare, tone: "rose" },
    { href: "/admin/ajustes", title: "Site settings", desc: "Homepage headline, photo and bio.", icon: Gauge, tone: "violet" },
  ];
  const panel = "rounded-[var(--radius-panel)] border border-line bg-surface p-4 sm:p-6";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Overview</h1>

      {unpriced.length > 0 && (
        <p className="rounded-[var(--radius-field)] bg-warm-soft px-4 py-3 text-sm font-medium text-warm-ink">
          No private price set for {unpriced.map(serviceName).join(", ")}.{" "}
          <Link href={`/admin/servicios?s=${unpriced[0]}`} className="underline">
            Set it now
          </Link>
          .
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <section className={panel}>
          <h2 className="text-lg font-semibold">Leads in the last 7 days</h2>
          <ul className="mt-3 space-y-1.5 text-[15px]">
            {SERVICE_IDS.map((id) => (
              <li key={id} className="flex justify-between gap-3">
                <Link href={`/admin/leads?service=${id}`} className="hover:underline">
                  {serviceName(id)}
                </Link>
                <span className="tabular font-semibold">{weekCount(id)}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className={panel}>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <CalendarCheck size={18} /> Consultations coming up
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {(upcoming ?? []).map((b) => (
              <li key={b.id}>
                <span className="font-medium">{b.attendee_name}</span> <span className="text-muted">{formatDate(b.booking_start)}</span>
              </li>
            ))}
            {!upcoming?.length && <li className="text-muted">None scheduled.</li>}
          </ul>
        </section>
        <section className={panel}>
          <h2 className="text-lg font-semibold">Presentation PDFs</h2>
          <ul className="mt-3 space-y-1.5 text-[15px]">
            {SERVICE_IDS.map((id) => (
              <li key={id} className="flex justify-between gap-3">
                <span>{serviceName(id)}</span>
                <span className="text-muted">{services?.find((x) => x.id === id)?.pdf_url ? "Uploaded" : "Bundled"}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="flex h-full gap-3.5 rounded-[var(--radius-panel)] border border-line bg-surface p-4 transition-colors hover:border-accent/40 sm:p-5">
              <IconTile icon={c.icon} tone={c.tone} size="lg" className="shrink-0" />
              <span className="min-w-0">
                <span className="block text-lg font-semibold">{c.title}</span>
                <span className="mt-1 block text-sm text-muted">{c.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
