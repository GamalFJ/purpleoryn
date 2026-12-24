// Which service fits, decided in code from what the visitor said is wrong today
// (the same idea as the quiz): not being found → Presence; too many messages,
// appointments or follow-ups → Operations; customers who don't come back →
// Frecuente. There is no default: with too little to go on the result is null
// and the agent asks one more question. The model explains; it does not choose.
import type { Qualification } from "@/lib/agent/qualification";
import { TIE_ORDER, type Service, type ServiceId } from "@/lib/services";

const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const SIGNALS: Record<ServiceId, readonly RegExp[]> = {
  presence: [
    /no (me|nos) (encuentran|conocen|ven)/,
    /no aparez|no salgo|nadie (me|nos) conoce|darme a conocer|darnos a conocer/,
    /\bgoogle\b|\bmapa\b/,
    /pagina web|sitio web|\bno tengo pagina\b|\bpagina\b/,
    /estoy (empezando|lanzando)|apenas (empiezo|arranco)|me encuentren|que me busquen/,
  ],
  operations: [
    /no doy abasto|no (alcanzo|me da tiempo)|demasiados? mensajes|muchos mensajes/,
    /contestar|respondo|responder|se me (pierden|escapan|quedan) (los )?(mensajes|pedidos|clientes)/,
    /whatsapp|\bdm\b|instagram/,
    /\bcitas?\b|agendar|agenda\b/,
    /seguimiento|cotizacion|solicitudes/,
  ],
  frecuente: [
    /no (vuelven|regresan|repiten)|una (sola )?vez y no/,
    /que (mis clientes )?(vuelvan|regresen|repitan)|fideliz|lealtad|membresia|tarjeta de (puntos|sellos|cliente)/,
    /dejan de (venir|ir)|clientes frecuentes/,
  ],
};

const REASON: Record<ServiceId, string> = {
  presence: "They are not being found or have no good presence online: Oryn Presence.",
  operations: "They cannot keep up with messages, appointments or follow-ups: Oryn Operations.",
  frecuente: "Their customers do not come back: Oryn Frecuente.",
};

export interface ServiceChoice {
  service: ServiceId;
  reason: string;
}

/** Looks only at the visitor's own words. Hidden services are never chosen. */
export function chooseService(known: Qualification, services: readonly Pick<Service, "id" | "availability">[], message = ""): ServiceChoice | null {
  const text = fold([known.pain, known.goal, known.customer_channel, message].filter(Boolean).join(". "));
  if (!text) return null;
  const offered = TIE_ORDER.filter((id) => services.some((s) => s.id === id && s.availability !== "hidden"));
  const scores = offered.map((id) => ({ id, score: SIGNALS[id].filter((re) => re.test(text)).length }));
  const best = Math.max(0, ...scores.map((s) => s.score));
  if (best === 0) return null;
  const leaders = scores.filter((s) => s.score === best);
  // A tie is not enough information while there is still something to ask.
  if (leaders.length > 1 && !(known.pain && known.goal)) return null;
  const winner = leaders[0].id;
  return { service: winner, reason: REASON[winner] };
}
