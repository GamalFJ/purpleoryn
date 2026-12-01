/**
 * Subtle, non-intrusive Christmas ambient snow & golden sparkle overlay.
 * Strictly rendered only for the Dominican Republic market during the
 * seasonal window (Dec 1, 2026 – Jan 5, 2027).
 *
 * Uses pointer-events-none and aria-hidden so it never blocks clicks, text,
 * or navigation, and hides animations when prefers-reduced-motion is set.
 */

const FLAKES = [
  { left: "6%", delay: "0s", duration: "13s", size: 6, opacity: 0.45 },
  { left: "14%", delay: "-4s", duration: "16s", size: 4, opacity: 0.35 },
  { left: "23%", delay: "-8s", duration: "14s", size: 5, opacity: 0.4 },
  { left: "32%", delay: "-2s", duration: "18s", size: 7, opacity: 0.35 },
  { left: "41%", delay: "-11s", duration: "15s", size: 4, opacity: 0.4 },
  { left: "52%", delay: "-5s", duration: "17s", size: 6, opacity: 0.35 },
  { left: "63%", delay: "-9s", duration: "13s", size: 5, opacity: 0.45 },
  { left: "74%", delay: "-3s", duration: "16s", size: 4, opacity: 0.35 },
  { left: "84%", delay: "-7s", duration: "14s", size: 6, opacity: 0.4 },
  { left: "93%", delay: "-1s", duration: "19s", size: 5, opacity: 0.35 },
] as const;

export function ChristmasAccents() {
  return (
    <div
      aria-hidden="true"
      className="christmas-snow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="christmas-flake absolute -top-4 rounded-full bg-amber-200/80 shadow-[0_0_8px_rgba(251,191,36,0.55)] dark:bg-amber-100/75"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        />
      ))}
    </div>
  );
}
