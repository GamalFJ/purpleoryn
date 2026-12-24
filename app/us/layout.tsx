import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/RootDocument";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument market="us" locale="en">
      {children}
    </RootDocument>
  );
}
