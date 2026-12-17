import { CalendarCheck, ChatCircleDots, GlobeHemisphereWest } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { ServiceId } from "@/lib/services";

// Kept outside lib/services.ts so that file stays plain data (icons are
// components and cannot cross the server/client boundary as props).
export const SERVICE_ICON: Record<ServiceId, Icon> = {
  presence: GlobeHemisphereWest,
  responde: ChatCircleDots,
  operations: CalendarCheck,
};
