// The three Oryn services, described once. Every chooser (home cards, the
// Servicios page, the header menu, the questionnaire and each service page)
// reads from here so a service never says two different things in two places.
//
// Copy rules: plain Dominican Spanish, "usted", no technical jargon, nothing
// invented. Prices and plan facts stay in lib/tiers.ts (live from Supabase),
// lib/oryn-responde.ts and lib/oryn-operations.ts.

export type ServiceId = "presence" | "responde" | "operations";

export interface ServiceCopy {
  id: ServiceId;
  name: string;
  href: string;
  /** Wrapper class that sets the --svc* color variables (globals.css). */
  scope: "svc-presence" | "svc-responde" | "svc-operations";
  /** Photo used on cards and heroes. */
  image: string;
  /** One short promise, shown on cards and in the menu. */
  tagline: string;
  /** Who it is for, in one sentence. */
  forWho: string;
  /** What the client ends up with, in one sentence. */
  outcome: string;
  /** Three plain things the service does. */
  what: readonly { title: string; text: string }[];
  /** Three reasons a business owner wants it. */
  why: readonly { title: string; text: string }[];
  /** Short chips used on the card for scanning. */
  chips: readonly string[];
}

export const SERVICES: readonly ServiceCopy[] = [
  {
    id: "presence",
    name: "Oryn Presence",
    href: "/oryn-presence",
    scope: "svc-presence",
    image: "/media/services/oryn-presence.webp",
    tagline: "Que lo encuentren en Google y lo contacten.",
    forWho: "Para negocios que no tienen página web, o tienen una que no les trae clientes.",
    outcome: "Una página web profesional, su ficha en Google y un asistente que atiende a quien la visita.",
    what: [
      { title: "Su página web", text: "Una página clara, hecha para que quien la visite le escriba por WhatsApp." },
      { title: "Su lugar en Google", text: "Dejamos su negocio listo para aparecer cuando lo buscan en Google y en el mapa." },
      { title: "Un asistente en su página", text: "Responde las preguntas de sus visitantes y le pasa los contactos listos." },
    ],
    why: [
      { title: "Lo encuentran", text: "Cuando alguien busca lo que usted vende, su negocio aparece." },
      { title: "Confían en usted", text: "Un negocio con página y ficha en Google se ve serio desde el primer vistazo." },
      { title: "Usted no toca lo técnico", text: "Nosotros lo construimos y lo dejamos funcionando." },
    ],
    chips: ["Página web", "Google", "Asistente"],
  },
  {
    id: "responde",
    name: "Oryn Responde",
    href: "/oryn-responde",
    scope: "svc-responde",
    image: "/media/services/oryn-responde.webp",
    tagline: "Que ningún mensaje se quede sin respuesta.",
    forWho: "Para negocios que ya tienen página o redes, pero no alcanzan a contestar a tiempo.",
    outcome: "Un asistente que contesta las consultas de sus clientes y le entrega cada caso ordenado.",
    what: [
      { title: "Contesta por usted", text: "Responde precios, horarios y ubicación con la información que usted aprueba." },
      { title: "Ordena cada consulta", text: "Anota el nombre, el contacto y lo que la persona necesita." },
      { title: "Le avisa y le pasa el caso", text: "Usted recibe el resumen listo. Si hace falta una persona, el caso pasa a su equipo." },
    ],
    why: [
      { title: "No pierde clientes por demorar", text: "Quien escribe recibe respuesta enseguida, incluso cuando usted está ocupado." },
      { title: "Deja de repetir lo mismo", text: "Las preguntas de siempre ya no le quitan tiempo." },
      { title: "Usted decide qué se responde", text: "El asistente solo usa lo que usted aprobó." },
    ],
    chips: ["WhatsApp", "Respuestas al instante", "Casos ordenados"],
  },
  {
    id: "operations",
    name: "Oryn Operations",
    href: "/oryn-operations",
    scope: "svc-operations",
    image: "/media/services/oryn-operations.webp",
    tagline: "Citas, cotizaciones y seguimiento en orden.",
    forWho: "Para empresas de servicios del hogar que reciben clientes todos los días: aire acondicionado, plomería, electricidad.",
    outcome: "Una oficina digital que recibe solicitudes, agenda citas y da seguimiento a cada cotización.",
    what: [
      { title: "Recibe cada solicitud", text: "Responde al cliente y anota qué servicio pide y dónde." },
      { title: "Agenda y recuerda citas", text: "Coordina la cita y envía los recordatorios." },
      { title: "Da seguimiento a las cotizaciones", text: "Ningún precio enviado se queda sin respuesta." },
    ],
    why: [
      { title: "Menos ventas en el aire", text: "Cada cotización recibe seguimiento a tiempo." },
      { title: "Su equipo sabe qué está pendiente", text: "Usted ve qué falta y qué ya se cerró." },
      { title: "Nosotros lo operamos", text: "Lo instalamos y lo mantenemos cada mes. Usted sigue en el trabajo." },
    ],
    chips: ["Solicitudes", "Citas", "Cotizaciones"],
  },
] as const;

export function getService(id: ServiceId): ServiceCopy {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown service: ${id}`);
  return s;
}

export function otherServices(id: ServiceId): ServiceCopy[] {
  return SERVICES.filter((s) => s.id !== id);
}

// ─── questionnaire ──────────────────────────────────────────────────────────
// Five questions. Every option points at the service that actually solves that
// answer, so any path ends on a service that fits. Scores add up; the highest
// wins. A tie goes to the earlier entry of TIE_ORDER (the broadest need first).

export interface QuizOption {
  label: string;
  score: Partial<Record<ServiceId, number>>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: readonly QuizOption[];
}

export const TIE_ORDER: readonly ServiceId[] = ["presence", "responde", "operations"];

export const QUIZ: readonly QuizQuestion[] = [
  {
    id: "negocio",
    question: "¿Qué tipo de negocio tiene?",
    options: [
      { label: "Servicios a domicilio: aire acondicionado, plomería, electricidad", score: { operations: 3 } },
      { label: "Atiendo con citas: clínica, salón, taller, consultorio", score: { responde: 2, presence: 1 } },
      { label: "Tienda, restaurante o negocio local de venta", score: { presence: 2, responde: 1 } },
      { label: "Soy profesional o tengo una empresa de servicios", score: { presence: 2 } },
    ],
  },
  {
    id: "clientes",
    question: "Hoy, ¿cómo le llegan los clientes?",
    options: [
      { label: "Casi solo por recomendación", score: { presence: 3 } },
      { label: "Me escriben por WhatsApp o Instagram", score: { responde: 3 } },
      { label: "Me piden precios y citas todos los días", score: { operations: 3 } },
      { label: "Llegan, pero no sé de dónde", score: { presence: 2 } },
    ],
  },
  {
    id: "web",
    question: "¿Tiene página web o ficha en Google?",
    options: [
      { label: "No tengo, o la que tengo es muy vieja", score: { presence: 4 } },
      { label: "Solo tengo redes sociales", score: { presence: 2, responde: 1 } },
      { label: "Sí, y funciona bien", score: { responde: 2, operations: 2 } },
      { label: "Sí, pero no me trae clientes", score: { presence: 3 } },
    ],
  },
  {
    id: "dolor",
    question: "¿Qué le cuesta más trabajo hoy?",
    options: [
      { label: "Que mi negocio no se ve en internet", score: { presence: 4 } },
      { label: "Contestar a tiempo todos los mensajes", score: { responde: 4 } },
      { label: "Dar seguimiento a cotizaciones y citas", score: { operations: 4 } },
      { label: "Repetir las mismas respuestas todo el día", score: { responde: 3 } },
    ],
  },
  {
    id: "meta",
    question: "¿Qué quiere lograr primero?",
    options: [
      { label: "Que más gente me encuentre y confíe en mí", score: { presence: 4 } },
      { label: "Atender rápido a cada persona que escribe", score: { responde: 4 } },
      { label: "Tener mis solicitudes y citas bajo control", score: { operations: 4 } },
      { label: "Dejar de perder ventas por falta de seguimiento", score: { operations: 3, responde: 1 } },
    ],
  },
] as const;

export interface QuizResult {
  winner: ServiceId;
  /** A second service when it scored close enough to also be worth a look. */
  alsoConsider: ServiceId | null;
}

export function scoreQuiz(answers: readonly (number | undefined)[]): QuizResult {
  const totals: Record<ServiceId, number> = { presence: 0, responde: 0, operations: 0 };
  QUIZ.forEach((q, i) => {
    const a = answers[i];
    const opt = a === undefined ? undefined : q.options[a];
    if (!opt) return;
    for (const [id, pts] of Object.entries(opt.score) as [ServiceId, number][]) totals[id] += pts;
  });
  const ranked = [...TIE_ORDER].sort((a, b) => totals[b] - totals[a] || TIE_ORDER.indexOf(a) - TIE_ORDER.indexOf(b));
  const [winner, second] = ranked;
  const close = totals[winner] > 0 && totals[second] >= totals[winner] * 0.75;
  return { winner, alsoConsider: close ? second : null };
}
