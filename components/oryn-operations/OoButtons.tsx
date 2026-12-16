import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { calUrl } from "@/lib/links";
import { ORYN_OPERATIONS, ORYN_OPERATIONS_CAL_SUMMARY, ORYN_OPERATIONS_WHATSAPP_URL } from "@/lib/oryn-operations";
import { CAL_URL_ORYN_OPERATIONS } from "@/lib/site";

export const ORYN_OPERATIONS_CAL_HREF = calUrl(null, ORYN_OPERATIONS_CAL_SUMMARY, CAL_URL_ORYN_OPERATIONS);

// "Escribir ORYN por WhatsApp". Reuses the site's whatsapp_click event.
export function OoWhatsAppButton({
  location,
  marketId,
  variant = "primary",
  className,
}: {
  location: string;
  marketId: string;
  variant?: "primary" | "onPlum" | "onPlumSecondary";
  className?: string;
}) {
  return (
    <TrackedLink
      href={ORYN_OPERATIONS_WHATSAPP_URL}
      event="whatsapp_click"
      market={marketId}
      location={location}
      className={buttonClass(variant, "lg", className ?? "w-full sm:w-auto")}
    >
      <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
      {ORYN_OPERATIONS.buttons.whatsapp}
    </TrackedLink>
  );
}

// WhatsApp ORYN + "Agendar asesoría" (owner-confirmed Cal.com event).
export function OoButtons({ location, marketId, tone = "light" }: { location: string; marketId: string; tone?: "light" | "plum" }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <OoWhatsAppButton location={location} marketId={marketId} variant={tone === "plum" ? "onPlum" : "primary"} />
      <TrackedLink
        href={ORYN_OPERATIONS_CAL_HREF}
        event="cal_click"
        location={location}
        className={buttonClass(tone === "plum" ? "onPlumSecondary" : "secondary", "lg", "w-full sm:w-auto")}
      >
        {ORYN_OPERATIONS.buttons.call}
      </TrackedLink>
    </div>
  );
}
