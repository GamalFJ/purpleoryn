"use client";

import { useEffect, useState } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";

// Phones only: appears once the hero is gone and hides while the form is on
// screen. It stops short of the right edge so it never covers the Oryn button.
export function StickyCta({
  service,
  marketId,
  mainHref,
  mainLabel,
  whatsappHref,
}: {
  service: string;
  marketId: string;
  mainHref: string;
  mainLabel: string;
  whatsappHref: string;
}) {
  const [show, setShow] = useState(false);
  const isBooking = mainHref.startsWith("http");

  useEffect(() => {
    const hero = document.getElementById("servicio-hero");
    const form = document.getElementById("solicitar");
    if (!hero) return;
    let heroVisible = true;
    let formVisible = false;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        else formVisible = e.isIntersecting;
      }
      setShow(!heroVisible && !formVisible);
    });
    observer.observe(hero);
    if (form) observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      className={cn(
        "fixed bottom-4 left-3 right-[5.25rem] z-30 flex items-center gap-2 rounded-full border border-line bg-surface/95 p-1.5 shadow-[0_12px_32px_-12px_rgb(28_16_48/0.45)] backdrop-blur transition-[transform,opacity] duration-300 sm:hidden",
        show ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0",
      )}
    >
      {isBooking ? (
        <TrackedLink href={mainHref} event="cal_click" service={service} location="sticky_bar" className={buttonClass("svc", "sm", "h-11 flex-1")}>
          {mainLabel}
        </TrackedLink>
      ) : (
        <a href={mainHref} className={buttonClass("svc", "sm", "h-11 flex-1")}>
          {mainLabel}
        </a>
      )}
      <TrackedLink
        href={whatsappHref}
        event="whatsapp_click"
        market={marketId}
        service={service}
        location="sticky_bar"
        aria-label="Escríbanos por WhatsApp"
        className={buttonClass("svcOutline", "sm", "h-11 w-11 shrink-0 px-0")}
      >
        <WhatsappLogo size={22} weight="duotone" aria-hidden="true" />
      </TrackedLink>
    </div>
  );
}
