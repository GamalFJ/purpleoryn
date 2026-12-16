import { FilePdf } from "@phosphor-icons/react/dist/ssr";

// Service PDF card. Renders nothing until ORYN_OPERATIONS.pdf is set.
export function PdfCard({ href, title }: { href: string | null; title: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-8 inline-flex items-center gap-3 rounded-[var(--radius-field)] border border-line bg-surface px-5 py-4 text-ink transition-colors hover:border-accent"
    >
      <FilePdf size={26} weight="duotone" className="text-accent" aria-hidden="true" />
      <span className="font-semibold">{title}</span>
    </a>
  );
}
