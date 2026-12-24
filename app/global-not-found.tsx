import type { Metadata } from "next";
import NotFound from "@/app/(dr)/not-found";
import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/RootDocument";

// Unknown addresses. With one root layout per market there is no shared layout
// for them to fall into, so this renders the whole Dominican document.
export const metadata: Metadata = { ...rootMetadata, title: "Página no encontrada | Purple Cove Labs" };
export const viewport = rootViewport;
export const revalidate = 300;

export default function GlobalNotFound() {
  return (
    <RootDocument market="dr" locale="es">
      <NotFound />
    </RootDocument>
  );
}
