import { Check, MagnifyingGlass, Storefront } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";
import type { PhoneScene, SceneItem } from "@/lib/scenes";

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function Item({ item, speaker, muted }: { item: SceneItem; speaker: string; muted: boolean }) {
  switch (item.kind) {
    case "in":
    case "out": {
      const out = item.kind === "out";
      return (
        <li className={cn("flex", out ? "justify-end" : "justify-start")}>
          <p
            className={cn(
              "max-w-[85%] rounded-2xl px-3 py-2 text-[13.5px] leading-snug shadow-[0_2px_6px_-4px_rgb(28_16_48/0.35)]",
              out ? (muted ? "bg-ink text-paper" : "bg-[var(--svc-btn-a)] text-white") : "bg-surface text-ink",
            )}
          >
            <span className="sr-only">{out ? "Su negocio: " : `${speaker}: `}</span>
            {item.text}
            {item.time && <span className={cn("mt-1 block text-[11px]", out ? "text-white/75" : "text-muted")}>{item.time}</span>}
          </p>
        </li>
      );
    }
    case "note":
      return (
        <li className="flex justify-center">
          <span className="rounded-full bg-surface px-3 py-1 text-center text-xs text-muted">{item.text}</span>
        </li>
      );
    case "result":
      return (
        <li className="flex justify-center">
          <span className="rounded-full bg-[var(--svc-soft)] px-3.5 py-1.5 text-center text-xs font-semibold text-[var(--svc-ink)]">{item.text}</span>
        </li>
      );
    case "search":
      return (
        <li className="flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-[13px] text-ink">
          <MagnifyingGlass size={14} aria-hidden="true" />
          {item.text}
        </li>
      );
    case "listing":
      return (
        <li className={cn("flex items-center gap-3 rounded-2xl bg-surface p-3", item.own && "ring-2 ring-[var(--svc)]")}>
          <span
            aria-hidden="true"
            className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white", item.own ? "bg-[var(--svc-btn-a)]" : "bg-muted")}
          >
            <Storefront size={16} />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[13px] font-semibold text-ink">{item.title}</span>
            <span className="block text-[11.5px] text-muted">{item.meta}</span>
          </span>
        </li>
      );
    case "months":
      return (
        <li>
          <ul className="grid grid-cols-4 gap-1.5" aria-label={`Visitas en ${item.visited.length} de 12 meses`}>
            {MONTHS.map((m, i) => {
              const on = item.visited.includes(i);
              return (
                <li
                  key={m}
                  aria-hidden="true"
                  className={cn(
                    "flex h-7 items-center justify-center rounded-lg text-[11px]",
                    on ? (muted ? "bg-muted text-surface" : "bg-[var(--svc-btn-a)] text-white") : "bg-surface text-muted",
                  )}
                >
                  {on ? <Check size={13} weight="bold" /> : m}
                </li>
              );
            })}
          </ul>
        </li>
      );
  }
}

/** A phone screen showing one example scene. `muted` is the "today" side. */
export function Phone({ scene, muted = false }: { scene: PhoneScene; muted?: boolean }) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[20rem] flex-col overflow-hidden rounded-[2.25rem] border-[9px] bg-paper shadow-[0_32px_64px_-36px_rgb(28_16_48/0.55)]",
        muted ? "border-muted/60" : "border-plum",
      )}
    >
      <div className="flex items-center gap-3 bg-surface px-4 py-3">
        <span aria-hidden="true" className={cn("h-9 w-9 shrink-0 rounded-full", muted ? "bg-muted/50" : "bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)]")} />
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[14px] font-semibold text-ink">{scene.title}</span>
          <span className="block truncate text-xs text-muted">{scene.subtitle}</span>
        </span>
      </div>
      <ol className={cn("flex min-h-[25rem] flex-1 flex-col gap-2 p-3", !muted && "bg-[var(--svc-soft)]/50")}>
        {scene.items.map((item, i) => (
          <Item key={i} item={item} speaker={scene.title} muted={muted} />
        ))}
      </ol>
    </div>
  );
}
