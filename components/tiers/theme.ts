import { ChartLineUp, ChatsCircle, Crown, Globe, Headset, MagnifyingGlass, MapPin, Robot, Storefront, TrendUp, UsersThree } from "@phosphor-icons/react/dist/ssr";
import type { TierSlug } from "@/lib/tiers";
import type { Tone } from "@/lib/tone";

// Visual identity per plan (UI only, not content).
export const TIER_THEME: Record<TierSlug, { tone: Tone; icon: typeof Crown }> = {
  presencia: { tone: "teal", icon: Storefront },
  conversion: { tone: "violet", icon: TrendUp },
  autoridad: { tone: "rose", icon: Crown },
};

// Icon per comparison row, keyed by TIER_ROWS label.
export const ROW_THEME: Record<string, { tone: Tone; icon: typeof Crown }> = {
  "Para quién es": { tone: "amber", icon: UsersThree },
  "Su página web": { tone: "violet", icon: Globe },
  "Visibilidad en Google": { tone: "teal", icon: MagnifyingGlass },
  "Ficha en Google Maps": { tone: "rose", icon: MapPin },
  "Reportes y medición": { tone: "amber", icon: ChartLineUp },
  "Asistente de IA": { tone: "violet", icon: Robot },
  "Conversaciones al mes": { tone: "teal", icon: ChatsCircle },
  Acompañamiento: { tone: "rose", icon: Headset },
};
