import { readFile } from "node:fs/promises";
import path from "node:path";
import type { DocumentSlug } from "@/lib/documents";
import { getAllServices } from "@/lib/services-server";
import type { ServiceId } from "@/lib/services";

// Serves the three presentations at same-origin URLs (/docs/<slug>.pdf). The
// admin can replace a file (services.pdf_url); with no replacement the bundled
// file under public/docs/default is served. Proxying the bytes (not redirecting
// to Supabase Storage) keeps the response same-origin, which is what makes the
// anchor's `download` attribute name the file correctly.
const SERVICE_OF: Record<DocumentSlug, ServiceId> = {
  "oryn-presence": "presence",
  "oryn-frecuente": "frecuente",
  "oryn-operations": "operations",
};

export async function servePdf(slug: DocumentSlug): Promise<Response> {
  const overrideUrl = (await getAllServices()).find((s) => s.id === SERVICE_OF[slug])?.pdfUrl;

  if (overrideUrl) {
    const upstream = await fetch(overrideUrl, { cache: "no-store" });
    if (upstream.ok && upstream.body) {
      return new Response(upstream.body, {
        headers: { "Content-Type": "application/pdf", "Cache-Control": "public, max-age=300" },
      });
    }
  }

  const file = await readFile(path.join(process.cwd(), "public", "docs", "default", `${slug}.pdf`));
  return new Response(new Uint8Array(file), {
    headers: { "Content-Type": "application/pdf", "Cache-Control": "public, max-age=3600" },
  });
}
