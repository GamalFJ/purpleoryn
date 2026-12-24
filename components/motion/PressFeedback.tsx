"use client";

import { useEffect } from "react";

// Tells each .press element where it was touched, for the light in globals.css.
// The listener also makes iOS apply :active on a tap.
export function PressFeedback() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".press");
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--px", `${e.clientX - box.left}px`);
      el.style.setProperty("--py", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
