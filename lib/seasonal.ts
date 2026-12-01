/**
 * Centralized seasonal theme configuration for the Dominican Republic website.
 *
 * Uses the America/Santo_Domingo calendar date so activation and reversion
 * happen automatically on Dominican local time regardless of visitor timezone
 * or server UTC offset. Never applied to non-DR markets (e.g. us.purpleoryn.com).
 */

export type SeasonId = "normal" | "christmas";

export interface SeasonalConfig {
  id: SeasonId;
  startDate: string; // inclusive YYYY-MM-DD in America/Santo_Domingo
  endDate: string; // exclusive YYYY-MM-DD in America/Santo_Domingo (reversion date)
  timeZone: string;
  logoSrc: string;
  orynIconSrc: string;
  greetingBadge: string;
}

export const CHRISTMAS_CONFIG = {
  id: "christmas" as const,
  startDate: "2026-12-01",
  endDate: "2027-01-06",
  timeZone: "America/Santo_Domingo",
  logoSrc: "/media/seasonal/logo-christmas.jpg",
  orynIconSrc: "/media/seasonal/oryn-christmas.jpg",
  greetingBadge: "Edición Navideña · Felices fiestas te desea Purple Cove Labs",
} as const;

export const NORMAL_ASSETS = {
  logoSrc: "/media/logo.webp",
  orynIconSrc: "/media/oryn.webp",
} as const;

/**
 * Formats a Date into YYYY-MM-DD in the America/Santo_Domingo timezone.
 */
export function getSantoDomingoDateString(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CHRISTMAS_CONFIG.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * Returns true when the Christmas experience should be active for the
 * Dominican market at the given instant (default: current time).
 *
 * Active from 2026-12-01 (inclusive) through 2027-01-05 (inclusive).
 * Automatically reverts to false on 2027-01-06 00:00:00 America/Santo_Domingo.
 */
export function isChristmasActive(market: string = "dr", now: Date = new Date()): boolean {
  if (market !== "dr" && market !== "do") return false;
  const localDate = getSantoDomingoDateString(now);
  return localDate >= CHRISTMAS_CONFIG.startDate && localDate < CHRISTMAS_CONFIG.endDate;
}

export function getSeasonalState(market: string = "dr", now: Date = new Date()): {
  season: SeasonId;
  isChristmas: boolean;
  logoSrc: string;
  orynIconSrc: string;
  greetingBadge: string | null;
  santoDomingoDate: string;
} {
  const santoDomingoDate = getSantoDomingoDateString(now);
  const active = isChristmasActive(market, now);
  if (active) {
    return {
      season: "christmas",
      isChristmas: true,
      logoSrc: CHRISTMAS_CONFIG.logoSrc,
      orynIconSrc: CHRISTMAS_CONFIG.orynIconSrc,
      greetingBadge: CHRISTMAS_CONFIG.greetingBadge,
      santoDomingoDate,
    };
  }
  return {
    season: "normal",
    isChristmas: false,
    logoSrc: NORMAL_ASSETS.logoSrc,
    orynIconSrc: NORMAL_ASSETS.orynIconSrc,
    greetingBadge: null,
    santoDomingoDate,
  };
}
