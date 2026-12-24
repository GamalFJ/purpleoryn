// Downloadable documents, served from public/docs. Page counts and sizes are
// stated up front because a prospect on mobile data should know what they are
// about to download.
import { SERVICE_IDS, serviceName, type Service, type ServiceId } from "@/lib/services";

export type ServiceDocumentSlug = "oryn-presence" | "oryn-frecuente" | "oryn-operations";
export type DocumentSlug = ServiceDocumentSlug;

export interface SiteDocument {
  slug: DocumentSlug;
  title: string;
  description: string;
  href: string;
  /** Name the file is saved under. */
  fileName: string;
  meta: string;
  /** Cover first, then interior pages shown fanned behind it. */
  previews: string[];
  /** Page aspect ratio, width / height. */
  ratio: number;
  /** Set on a service presentation: tints the card and tags the download. */
  service?: ServiceId;
}

export const SERVICE_DOCUMENT_SLUG: Record<ServiceId, ServiceDocumentSlug> = {
  presence: "oryn-presence",
  frecuente: "oryn-frecuente",
  operations: "oryn-operations",
};

const BUNDLED_SIZE: Record<ServiceId, string> = { presence: "3.8 MB", frecuente: "2.5 MB", operations: "2.8 MB" };

function serviceDocument(id: ServiceId): SiteDocument {
  const slug = SERVICE_DOCUMENT_SLUG[id];
  return {
    slug,
    title: serviceName(id),
    description: "Véalo con calma: qué recibe, cómo funciona y cómo empezamos.",
    href: `/docs/${slug}.pdf`,
    fileName: `${serviceName(id)} - Purple Cove Labs.pdf`,
    meta: `PDF, 8 páginas, ${BUNDLED_SIZE[id]}`,
    previews: ["cover", "p02", "p04"].map((p) => `/media/docs/${slug}-${p}.webp`),
    ratio: 595 / 842,
    service: id,
  };
}

export const DOCUMENTS = Object.fromEntries(
  SERVICE_IDS.map((id) => [SERVICE_DOCUMENT_SLUG[id], serviceDocument(id)]),
) as Record<ServiceDocumentSlug, SiteDocument>;

/** The service's card, using the numbers of an uploaded replacement if there is one. */
export function documentFor(service: Pick<Service, "id" | "pdfMeta">): SiteDocument {
  const doc = DOCUMENTS[SERVICE_DOCUMENT_SLUG[service.id]];
  return service.pdfMeta ? { ...doc, meta: service.pdfMeta } : doc;
}

export function documentMeta(d: SiteDocument): string {
  return d.meta;
}
