import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import type { ServicePrivate } from "@/lib/admin-services";
import { cn } from "@/lib/cn";
import { SERVICE_IDS, isServiceId, serviceHref, serviceName, DEFAULT_CONTENT } from "@/lib/services";
import { rowToContent } from "@/lib/services-server";
import { PrivateForm, PublicForm } from "./ServiceEditor";

export const dynamic = "force-dynamic";

const SCOPE = { presence: "svc-presence", frecuente: "svc-frecuente", operations: "svc-operations" } as const;

export default async function AdminServicesPage({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const { s } = await searchParams;
  const id = isServiceId(s) ? s : "presence";
  const { supabase } = await requireAdmin();
  const [{ data: row, error }, { data: privateRow }] = await Promise.all([
    supabase.from("services").select("*").eq("id", id).maybeSingle(),
    supabase.from("service_private").select("*").eq("service_id", id).maybeSingle(),
  ]);
  const content = row ? rowToContent(id, row) : DEFAULT_CONTENT[id];
  const pages = Number(/(\d+) páginas/.exec(content.pdfMeta ?? "")?.[1] ?? 8);

  return (
    <div>
      <h1 className="text-3xl font-semibold">Services</h1>
      <nav aria-label="Service" className="mt-5 flex flex-wrap gap-2">
        {SERVICE_IDS.map((x) => (
          <Link
            key={x}
            href={`/admin/servicios?s=${x}`}
            aria-current={x === id ? "page" : undefined}
            className={cn(
              SCOPE[x],
              "rounded-full border px-4 py-2 text-sm font-semibold",
              x === id ? "border-transparent bg-[var(--svc-btn-a)] text-white" : "border-line bg-surface text-[var(--svc-ink)]",
            )}
          >
            {serviceName(x)}
          </Link>
        ))}
      </nav>
      {error || !row ? (
        <p className="mt-8 rounded-[var(--radius-panel)] border border-line bg-surface p-6 text-muted">
          The services table is not available yet. Apply the migration 20261223000000_services_model.sql first.
        </p>
      ) : (
        <div className={cn(SCOPE[id], "mt-6 space-y-6 border-t-4 border-[var(--svc)] pt-6")}>
          <p className="text-sm text-muted">
            <Link href={serviceHref(id)} target="_blank" className="text-accent underline-offset-4 hover:underline">
              View {serviceName(id)} page ↗
            </Link>
          </p>
          {/* key: each tab gets fresh form state. */}
          <PublicForm key={`public-${id}`} id={id} content={content} pdfPages={pages} />
          <PrivateForm key={`private-${id}`} id={id} data={privateRow as ServicePrivate | null} />
        </div>
      )}
    </div>
  );
}
