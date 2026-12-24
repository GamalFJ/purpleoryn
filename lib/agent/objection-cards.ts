import type { Objection } from "@/lib/agent/objections";
import { PRICE_TEXT } from "@/lib/faq";

// One card is injected into the prompt, and only when the visitor's message matched that objection.
// Shape of every objection reply: (1) name the concern in the visitor's own words, one short
// sentence, never starting with "pero"; (2) one reframe that uses only service facts; (3) exactly
// one next step: one question OR one button. No amounts, no discount, no invented result, no urgency.
const SHAPE =
  "Shape of the reply: one short sentence naming their concern in their own words (never start with 'pero'); one reframe using only service facts; then exactly ONE next step, a question or a button, never both. No amounts, no discount, no negotiation, no invented results, no urgency.";

const CARDS: Record<Objection, string> = {
  price: [
    "OBJECTION: PRICE (they ask about cost or express concern about budget).",
    `Say this, in substance: «${PRICE_TEXT}»`,
    "Next step: invite them to the free 20-minute consultation (call offer_call if you have it). Never give or estimate an amount.",
    SHAPE,
  ].join("\n"),
  think: [
    "OBJECTION: THEY WANT TO THINK IT OVER.",
    "Respect it. Next step: one calibrated question about what would help them decide. Do not repeat the pitch.",
    SHAPE,
    "Reference: «Claro, es una decisión que merece pensarse. ¿Qué le haría falta ver para decidir con tranquilidad?»",
  ].join("\n"),
  partner: [
    "OBJECTION: THEY NEED ANOTHER PERSON, OR HAVE ANOTHER QUOTE.",
    "If another person decides: agree that deciding together makes sense and call offer_call: the free 20-minute call is a good way to settle the doubts. Do not promise who can attend.",
    "If they have another quote: do not criticize it; invite them to compare what each includes and ask what the other proposal includes. No button in that case.",
    SHAPE,
  ].join("\n"),
  not_now: [
    "OBJECTION: NOT NOW. The conversation is closing.",
    "Accept it in one sentence, name what they told you is not working (their own words) once, without pressure or urgency. Call show_page with the presentation of the service you discussed and handoff_whatsapp with reason released; say both buttons are below. Ask nothing.",
    SHAPE,
  ].join("\n"),
  decline: [
    "THE VISITOR SAID NO. The conversation is closing.",
    "Accept it in one sentence and thank them. Call show_page with the presentation of the service you discussed and handoff_whatsapp with reason released; say both buttons are below. Ask nothing and make no new argument.",
  ].join("\n"),
};

export function objectionCard(type: Objection): string {
  return CARDS[type];
}
