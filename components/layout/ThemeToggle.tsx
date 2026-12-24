"use client";

import { useEffect } from "react";
import { Moon, Sun } from "@phosphor-icons/react";

function apply(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  // Keeps the phone's browser bar in step with the page.
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", dark ? "#1e0b3a" : "#f7f7f8"));
}

function saved() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

// Which icon shows is decided by CSS from data-theme, so the server and the
// client render the same markup.
export function ThemeToggle() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const stored = saved();
    if (stored) apply(stored === "dark");
    // Until the visitor picks a side, follow the device.
    const follow = (e: MediaQueryListEvent) => {
      if (!saved()) apply(e.matches);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const dark = document.documentElement.dataset.theme !== "dark";
    apply(dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Cambiar entre modo claro y oscuro"
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft"
    >
      <Moon size={21} weight="duotone" aria-hidden="true" className="dark:hidden" />
      <Sun size={21} weight="duotone" aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
