import { publicClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export interface SiteSettings {
  heroHeadline: string;
  heroSubheadline: string;
  heroImageUrl: string;
  aboutImageUrl: string;
  aboutBio: string;
}

// Factual placeholder copy falling back if remote database is unreachable.
export const DEFAULT_SETTINGS: SiteSettings = {
  heroHeadline: "Que lo encuentren. Que le respondan. Que vuelvan.",
  heroSubheadline: "Creamos y cuidamos los sistemas que atraen, atienden y hacen volver a sus clientes. Usted se dedica a su negocio.",
  heroImageUrl: "/media/fundador.webp",
  aboutImageUrl: "/media/fundador-2.webp",
  aboutBio:
    "Purple Cove Labs es el estudio de Gamal Jastram en Santo Domingo. Creamos páginas web, atención por WhatsApp y programas para que sus clientes regresen, y los cuidamos cada mes para que usted no tenga que hacerlo.",
};

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  results: string;
  resultsSource: string;
  link: string | null;
  coverImageUrl: string | null;
  imageUrls: string[];
}

type Row = Record<string, unknown>;
const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback);

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_SETTINGS;
  const task = (async () => {
    try {
      const { data, error } = await publicClient().from("site_settings").select("*").eq("id", 1).maybeSingle();
      if (error || !data) return DEFAULT_SETTINGS;
      const r = data as Row;
      return {
        heroHeadline: str(r.hero_headline) || DEFAULT_SETTINGS.heroHeadline,
        heroSubheadline: str(r.hero_subheadline) || DEFAULT_SETTINGS.heroSubheadline,
        heroImageUrl: str(r.hero_image_url) || DEFAULT_SETTINGS.heroImageUrl,
        aboutImageUrl: str(r.about_image_url) || DEFAULT_SETTINGS.aboutImageUrl,
        aboutBio: str(r.about_bio) || DEFAULT_SETTINGS.aboutBio,
      };
    } catch {
      return DEFAULT_SETTINGS;
    }
  })();

  return withTimeout(task, 1200, DEFAULT_SETTINGS);
}

export async function getPortfolio(limit?: number): Promise<PortfolioItem[]> {
  if (!isSupabaseConfigured()) return [];
  const task = (async () => {
    try {
      let query = publicClient()
        .from("portfolio_items")
        .select("*")
        .eq("published", true)
        .order("sort_order")
        .order("created_at", { ascending: false });
      if (limit) query = query.limit(limit);
      const { data, error } = await query;
      if (error || !data) return [];
      return (data as Row[]).map((r) => ({
        id: str(r.id),
        slug: str(r.slug),
        title: str(r.title),
        summary: str(r.summary),
        description: str(r.description),
        results: str(r.results),
        resultsSource: str(r.results_source),
        link: str(r.link) || null,
        coverImageUrl: str(r.cover_image_url) || null,
        imageUrls: Array.isArray(r.image_urls) ? (r.image_urls as string[]) : [],
      }));
    } catch {
      return [];
    }
  })();

  return withTimeout(task, 1200, []);
}
