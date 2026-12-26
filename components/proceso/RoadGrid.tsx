"use client";

import { useEffect, useRef, useState } from "react";
import { IconTile } from "@/components/ui/IconTile";
import { STEPS, type Road } from "@/lib/proceso";
import { RoadCanvas } from "./RoadCanvas";
import { useStill } from "./useStill";
import { useUnfoldProgress } from "./useUnfoldProgress";

type Point = { x: number; y: number };

// Distance from a row's icon centers up to the empty lane above it, and from
// the container's edge to the side lanes. They match gap-y-16 and px-12 below.
const LANE_ABOVE = 64;
const LANE_SIDE = 16;
const BEND = 20;

/**
 * The road only ever runs through the icons and the empty lanes, never through
 * the text. One column (phones and tablets): straight down the icons. Four
 * columns: along the icons, then out to the right edge, back through the gap
 * between the rows, and in from the left.
 */
function buildConnectorPath(points: Point[], width: number): string {
  if (points.length < 2) return "";
  const left = LANE_SIDE;
  const right = width - LANE_SIDE;
  const segments = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const cur = points[i];
    if (Math.abs(prev.y - cur.y) < 4 || Math.abs(prev.x - cur.x) < 4) {
      segments.push(`L ${cur.x} ${cur.y}`);
      continue;
    }
    const lane = cur.y - LANE_ABOVE;
    segments.push(
      `L ${right - BEND} ${prev.y} Q ${right} ${prev.y} ${right} ${prev.y + BEND}`,
      `L ${right} ${lane - BEND} Q ${right} ${lane} ${right - BEND} ${lane}`,
      `L ${left + BEND} ${lane} Q ${left} ${lane} ${left} ${lane + BEND}`,
      `L ${left} ${cur.y - BEND} Q ${left} ${cur.y} ${left + BEND} ${cur.y}`,
      `L ${cur.x} ${cur.y}`,
    );
  }
  return segments.join(" ");
}

/** Center of an element relative to `container`, from layout and not transforms. */
function centerWithin(el: HTMLElement, container: HTMLElement): Point {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let node: HTMLElement | null = el;
  while (node && node !== container) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * The seven steps with everything written out: nothing waits for a hover or a
 * tap. The road that joins them is measured from the icons' real positions and
 * rebuilt when the layout changes; drawing itself once is the page's one motion.
 */
export function RoadGrid() {
  const containerRef = useRef<HTMLOListElement>(null);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [road, setRoad] = useState<Road | null>(null);
  const still = useStill();
  const { ref: inViewRef, progress } = useUnfoldProgress(still);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const width = container.offsetWidth;
      const height = container.offsetHeight;
      const points = iconRefs.current.flatMap((el) => (el ? [centerWithin(el, container)] : []));
      const path = buildConnectorPath(points, width);
      setRoad((r) => (r && r.path === path && r.width === width && r.height === height ? r : { width, height, path, branch: "" }));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={inViewRef}>
      <ol ref={containerRef} className="relative grid max-w-2xl gap-y-10 lg:max-w-none lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16 lg:px-12">
        {road && (
          <li aria-hidden="true" role="presentation" className="pointer-events-none absolute inset-0">
            <RoadCanvas road={road} progress={progress} branchProgress={progress} still={still} />
          </li>
        )}
        {STEPS.map((step, i) => (
          <li key={step.id} className="relative flex items-start gap-5 lg:flex-col lg:gap-4">
            <span
              ref={(el) => {
                iconRefs.current[i] = el;
              }}
              className="relative block shrink-0 rounded-[1.15rem] bg-paper p-1"
            >
              <IconTile icon={step.icon} tone={step.tone} size="lg" />
              <span
                aria-hidden="true"
                className="tabular absolute right-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-accent to-fuchsia text-xs font-semibold text-accent-ink ring-2 ring-paper"
              >
                {i + 1}
              </span>
            </span>
            <div className="pt-1 lg:pt-0">
              <h2 className="text-xl font-semibold leading-snug text-ink">{step.title}</h2>
              <p className="mt-1.5 max-w-[46ch] text-base leading-relaxed text-body">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
