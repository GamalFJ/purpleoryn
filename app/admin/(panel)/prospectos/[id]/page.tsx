import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin";
import { legacyPlanName, type LegacyAddon } from "@/lib/legacy-plans";
import { type LeadStatus } from "@/lib/leads";
import { socialProfileUrl } from "@/lib/links";
import { StatusBadge, formatDate } from "../shared";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-[15px] break-words [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

export default async function ProspectoPage({ params }: { params: Params }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data: lead } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!lead) notFound();

  // Older leads predate the column; treat anything that is not an array as none.
  const addons: LegacyAddon[] = Array.isArray(lead.addons) ? (lead.addons as LegacyAddon[]) : [];
  const plan = lead.plan ? legacyPlanName(lead.plan) : null;
  const firstName = String(lead.name).split(" ")[0];
  // Sent to a Dominican client over WhatsApp: stays in Spanish regardless of
  // the admin panel's own display language.
  const waText = `Hola ${firstName}, le escribe Gamal de Purple Cove Labs. Recibimos su solicitud${plan ? ` del plan ${plan}` : ""} para ${lead.business}.`;
  const waHref = `https://wa.me/${String(lead.whatsapp).replace("+", "")}?text=${encodeURIComponent(waText)}`;

  return (
    <div>
      <Link href="/admin/leads?tab=archive" className="text-sm text-muted hover:text-ink">
        Back to leads
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold">{lead.name}</h1>
        <StatusBadge status={lead.status as LeadStatus} />
      </div>
      <p className="mt-1 text-muted">
        {lead.business} · received {formatDate(lead.created_at)}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a href={waHref} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "md")}>
          <WhatsappLogo size={18} weight="bold" />
          Message on WhatsApp
        </a>
        {lead.email && (
          <a href={`mailto:${lead.email}`} className={buttonClass("secondary", "md")}>
            Send email
          </a>
        )}
      </div>

      <section className="mt-6 rounded-[var(--radius-panel)] border border-line bg-surface px-6 py-3 sm:px-8">
        <dl className="divide-y divide-line">
          <Row label="Plan">{plan ?? "No plan"}</Row>
          <Row label="Add-ons">{addons.length ? addons.map((a) => a.name).join(", ") : "None"}</Row>
          <Row label="WhatsApp">
            <span className="tabular">{lead.whatsapp}</span>
          </Row>
          <Row label="Email">{lead.email || "Not given"}</Row>
          <Row label="Business">{lead.business}</Row>
          <Row label="Niche">{lead.business_niche || "Not given"}</Row>
          <Row label="Social">
            {lead.social_handle ? (
              <a
                href={socialProfileUrl(String(lead.social_handle))}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline-offset-2 hover:underline"
              >
                {lead.social_handle}
              </a>
            ) : (
              "Not given"
            )}
          </Row>
          <Row label="Message">{lead.message ? <span className="whitespace-pre-wrap">{lead.message}</span> : "No message"}</Row>
        </dl>
      </section>

      <section className="mt-6 rounded-[var(--radius-panel)] border border-line bg-surface px-6 py-3 sm:px-8">
        <h2 className="pt-3 text-lg font-semibold">Where it came from</h2>
        <dl className="divide-y divide-line">
          <Row label="Source (utm_source)">{lead.utm_source || "Direct or untagged"}</Row>
          <Row label="Medium / campaign">{[lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ") || "Not given"}</Row>
          <Row label="Landing page">{lead.landing_page || "Not given"}</Row>
          <Row label="Referrer">{lead.referrer || "Not given"}</Row>
        </dl>
      </section>

    </div>
  );
}
