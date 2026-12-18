// Small "Próximamente" pill in the service's own color. Used on cards, menus
// and the Oryn Frecuente page. Must sit inside a .svc-* scope.
export function ComingSoonBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[var(--svc-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--svc-ink)] ring-1 ring-inset ring-[var(--svc)]/30 ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--svc)]" />
      Próximamente
    </span>
  );
}
