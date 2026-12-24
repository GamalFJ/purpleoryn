import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import type { ServicePrivate } from "@/lib/admin-services";
import { isServiceId } from "@/lib/services";
import { serviceClient } from "@/lib/supabase/service";
import { OrderForm } from "./OrderForm";

export const dynamic = "force-dynamic";

export default async function NewOrderPage({ searchParams }: { searchParams: Promise<{ lead?: string }> }) {
  const { lead: leadId } = await searchParams;
  if (!leadId || !/^[0-9a-f-]{36}$/i.test(leadId)) notFound();
  const { supabase } = await requireAdmin();
  const [{ data: lead }, { data: prices }] = await Promise.all([
    serviceClient().from("market_leads").select("id, name, business_name, service, market_id, markets(currency)").eq("id", leadId).maybeSingle(),
    supabase.from("service_private").select("*"),
  ]);
  if (!lead) notFound();
  const market = lead.markets as unknown as { currency?: string } | null;

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/admin/leads" className="text-sm text-muted hover:text-ink">
        Back to leads
      </Link>
      <h1 className="mt-3 text-3xl font-semibold">Create order</h1>
      <p className="mt-1 text-muted">
        {lead.name}
        {lead.business_name ? ` · ${lead.business_name}` : ""}
      </p>
      <OrderForm
        leadId={lead.id}
        initialService={isServiceId(lead.service) ? lead.service : "presence"}
        currency={market?.currency ?? "DOP"}
        prices={(prices ?? []) as ServicePrivate[]}
      />
    </div>
  );
}
