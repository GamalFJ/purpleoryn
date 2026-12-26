"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, WhatsappLogo } from "@phosphor-icons/react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { CTA } from "@/lib/site";

// Phones only: appears once the hero is gone and hides while the block that
// already carries these actions (the form or the closing) is on screen.
// WhatsApp leads and the call sits beside it. With no callHref the service is
// coming soon, so the early list leads instead. On the home page there is no
// service, so the buttons take the brand colors rather than a service's.
export function StickyCta({
  service,
  marketId,
  heroId,
  hideOnId,
  whatsappHref,
  callHref,
}: {
  service?: string;
  marketId: string;
  heroId: string;
  hideOnId: string;
  whatsappHref: string;
  callHref?: string;
}) {
  const [show, setShow] = useState(false);
  const main = buttonClass(service ? "svc" : "primary", "sm", "h-11 min-w-0 flex-1");
  const side = buttonClass(service ? "svcOutline" : "secondary", "sm", "h-11 w-11 shrink-0 px-0");

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const block = document.getElementById(hideOnId);
    if (!hero) return;
    let heroVisible = true;
    let blockVisible = false;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        else blockVisible = e.isIntersecting;
      }
      setShow(!heroVisible && !blockVisible);
    });
    observer.observe(hero);
    if (block) observer.observe(block);
    return () => observer.disconnect();
  }, [heroId, hideOnId]);

  return (
    <div
      inert={!show}
      className={cn(
        "fixed inset-x-3 bottom-4 z-30 flex items-center gap-2 rounded-full border border-line bg-surface/95 p-1.5 shadow-[0_12px_32px_-12px_rgb(28_16_48/0.45)] backdrop-blur transition-[transform,opacity] duration-300 sm:hidden",
        show ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0",
      )}
    >
      {!callHref && (
        <a href="#solicitar" className={main}>
          Quiero ser de los primeros
        </a>
      )}
      <TrackedLink
        href={whatsappHref}
        event="whatsapp_click"
        market={marketId}
        service={service}
        location="sticky_bar"
        aria-label={CTA.whatsapp}
        className={callHref ? main : side}
      >
        <WhatsappLogo size={22} weight="duotone" aria-hidden="true" />
        {callHref && CTA.whatsapp}
      </TrackedLink>
      {callHref && (
        <TrackedLink href={callHref} event="cal_click" service={service} location="sticky_bar" aria-label={CTA.call} className={side}>
          <CalendarCheck size={22} weight="duotone" aria-hidden="true" />
        </TrackedLink>
      )}
    </div>
  );
}
