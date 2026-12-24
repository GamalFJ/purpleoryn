import { chooseService, type ServiceChoice } from "@/lib/agent/service-rubric";
import { nextMissing, SALES_QUALIFICATION_ORDER, type Qualification, type QualificationKey } from "@/lib/agent/qualification";
import type { Service } from "@/lib/services";

// Where the conversation stands, from what is saved and what was already asked.
//   choice - the service the rubric chose, or null while it cannot decide
//   ask    - the next question (unknown and never asked), or null
export interface SalesStatus {
  ask: QualificationKey | null;
  choice: ServiceChoice | null;
}

export function salesStatus(
  known: Qualification,
  asked: readonly QualificationKey[],
  services: readonly Pick<Service, "id" | "availability">[],
  message = "",
): SalesStatus {
  const choice = chooseService(known, services, message);
  return { choice, ask: choice ? null : nextMissing(known, SALES_QUALIFICATION_ORDER, asked) };
}
