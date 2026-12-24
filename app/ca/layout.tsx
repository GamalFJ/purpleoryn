import { headers } from "next/headers";
import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/RootDocument";

export const metadata = rootMetadata;
export const viewport = rootViewport;

// This market's page is rendered per visit anyway (?lang=), so reading the
// language the middleware chose costs nothing here.
export default async function Layout({ children }: { children: React.ReactNode }) {
  const locale = (await headers()).get("x-market-locale") ?? "fr";
  return (
    <RootDocument market="ca" locale={locale}>
      {children}
    </RootDocument>
  );
}
