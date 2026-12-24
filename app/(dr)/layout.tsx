import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/RootDocument";

// Also the safety net for the seasonal theme: every Dominican page is rebuilt
// at most five minutes after a change, including the ones with no data.
export const revalidate = 300;

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument market="dr" locale="es">
      {children}
    </RootDocument>
  );
}
