// The reply used when the model's own reply on the recommendation turn does not
// name the service (or presents a coming-soon one as available).
import { isComingSoon, type Service } from "@/lib/services";

const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export function replyMatchesRecommendation(reply: string, service: Service): boolean {
  const text = fold(reply);
  if (!text.includes(fold(service.name))) return false;
  return !isComingSoon(service) || /proximamente|en preparacion|todavia no/.test(text);
}

export function buildRecommendationReply(service: Service): string {
  return isComingSoon(service)
    ? `Por lo que me cuenta, le serviría ${service.name}. Está en preparación y todavía no está disponible. Con el botón de abajo puede verlo y quedar entre los primeros.`
    : `Por lo que me cuenta, le conviene ${service.name}. ${service.outcome} Con el botón de abajo ve todo lo que incluye.`;
}
