import type { MetadataRoute } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { publicClient } from "@/lib/supabase/server";
import { serviceHref, type ServiceId } from "@/lib/services";
import { getServices } from "@/lib/services-server";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

// lastmod comes from the content that actually drives each page when the
// database is connected; static pages use the date their copy last changed.
async function latest(table: string, filter?: [string, boolean]): Promise<Date | null> {
  if (!isSupabaseConfigured()) return null;
  let query = publicClient().from(table).select("updated_at").order("updated_at", { ascending: false }).limit(1);
  if (filter) query = query.eq(filter[0], filter[1]);
  const { data } = await query;
  const value = data?.[0]?.updated_at;
  return typeof value === "string" ? new Date(value) : null;
}

const LAUNCH = new Date("2026-09-14");
// The date the copy of the three-service site changed (D30).
const SERVICES_COPY = new Date("2026-12-23");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [content, settings, portfolio, services] = await Promise.all([
    latest("services"),
    latest("site_settings"),
    latest("portfolio_items", ["published", true]),
    getServices(),
  ]);
  const max = (...dates: (Date | null)[]) => new Date(Math.max(LAUNCH.getTime(), ...dates.map((d) => d?.getTime() ?? 0)));
  const priority: Record<ServiceId, number> = { presence: 0.9, operations: 0.9, frecuente: 0.7 };

  return [
    { url: `${SITE.url}/`, lastModified: max(SERVICES_COPY, content, settings, portfolio), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/servicios`, lastModified: max(SERVICES_COPY, content), changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${SITE.url}${serviceHref(s.id)}`,
      lastModified: max(SERVICES_COPY, content),
      changeFrequency: "monthly" as const,
      priority: priority[s.id],
    })),
    { url: `${SITE.url}/como-trabajamos`, lastModified: SERVICES_COPY, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/portafolio`, lastModified: max(portfolio), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE.url}/privacidad`, lastModified: LAUNCH, changeFrequency: "yearly", priority: 0.2 },
  ];
}
