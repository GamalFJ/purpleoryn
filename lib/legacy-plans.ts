// The retired plans, by name only, for reading old leads and conversations in
// the admin. No prices are kept anywhere in the code (D30).
const NAMES: Record<string, string> = { presencia: "Presencia", conversion: "Conversión", autoridad: "Autoridad" };

export function legacyPlanName(slug: string | null | undefined): string {
  return slug ? (NAMES[slug] ?? slug) : "No plan";
}

/** What an old lead stored for each add-on it picked; only the name is shown. */
export interface LegacyAddon {
  slug: string;
  name: string;
}
