// The three Oryn services, described once. Every chooser (home cards, the
// Servicios page, the header menu, the questionnaire and each service page)
// reads from here so a service never says two different things in two places.
//
// Copy rules: plain Dominican Spanish, "usted", no technical jargon, nothing
// invented. Prices and plan facts stay in lib/tiers.ts (live from Supabase) and
// lib/oryn-operations.ts. Oryn Frecuente is "próximamente": no plans, no prices.

export type ServiceId = "presence" | "frecuente" | "operations";

export interface ServiceCopy {
  id: ServiceId;
  name: string;
  href: string;
  /** Wrapper class that sets the --svc* color variables (globals.css). */
  scope: "svc-presence" | "svc-frecuente" | "svc-operations";
  /** True while the service is announced but not yet sold: shows a badge, no plans. */
  comingSoon?: boolean;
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
    id: "frecuente",
    name: "Oryn Frecuente",
    href: "/oryn-frecuente",
    scope: "svc-frecuente",
    comingSoon: true,
    image: "/media/services/oryn-frecuente.webp",
    tagline: "Haga que sus clientes vuelvan.",
    forWho: "Sistemas con QR, IA y WhatsApp para restaurantes, gimnasios, salones y clínicas.",
    outcome: "Un sistema que invita a cada cliente a volver: código QR, asistente de IA y mensajes por WhatsApp.",
    what: [
      { title: "Mesa IA", text: "Para restaurantes, cafeterías y bares: menú con QR, asistente que recomienda platos y pedido directo a la cocina." },
      { title: "Retención", text: "Para gimnasios y estudios de fitness: registro con QR, alertas de miembros que dejan de venir y campañas para recuperarlos." },
      { title: "Membresía", text: "Para salones, barberías y clínicas: tarjeta de lealtad digital, membresías y recordatorios de cita y renovación." },
    ],
    why: [
      { title: "Un cliente que vuelve vale más", text: "Es más fácil que regrese quien ya lo conoce que conseguir uno nuevo." },
      { title: "Sin tarjetas de cartón", text: "Todo funciona con el celular de su cliente, escaneando un código QR." },
      { title: "El recordatorio sale solo", text: "Un mensaje de WhatsApp a tiempo invita al cliente a volver." },
    ],
    chips: ["Código QR", "IA", "WhatsApp"],
  },
  {
    id: "operations",
    name: "Oryn Operations",
    href: "/oryn-operations",
    scope: "svc-operations",
    image: "/media/services/oryn-operations.webp",
    tagline: "Oryn Operations responde a sus clientes y organiza toda su operación de servicio.",
    forWho:
      "Para empresas establecidas que pierden clientes por responder tarde o por un proceso de solicitudes desordenado: servicios del hogar, inmobiliarias, clínicas, salones y talleres.",
    outcome:
      "Una oficina digital que responde a sus clientes, recibe cada solicitud, agenda las citas y da seguimiento a cada cotización.",
    what: [
      { title: "Responde a sus clientes", text: "Contesta precios, horarios y dudas al instante con la información que usted aprueba. Si hace falta una persona, el caso pasa a su equipo." },
      { title: "Recibe y organiza cada solicitud", text: "Anota qué necesita cada cliente, la califica, la asigna a la persona correcta y avisa a su equipo." },
      { title: "Agenda, recuerda y da seguimiento", text: "Coordina las citas, envía los recordatorios, da seguimiento a las cotizaciones y le entrega reportes." },
    ],
    why: [
      { title: "No pierde clientes por demorar", text: "Quien escribe recibe respuesta enseguida, incluso cuando usted está ocupado." },
      { title: "Su equipo sabe qué está pendiente", text: "Usted ve qué falta y qué ya se cerró." },
      { title: "Nosotros lo operamos", text: "Lo instalamos y lo mantenemos cada mes. Usted sigue en el trabajo." },
    ],
    chips: ["Responde", "Solicitudes", "Citas", "Cotizaciones"],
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

export const TIE_ORDER: readonly ServiceId[] = ["presence", "operations", "frecuente"];

export const QUIZ: readonly QuizQuestion[] = [
  {
    id: "negocio",
    question: "¿Qué tipo de negocio tiene?",
    options: [
      { label: "Servicios a domicilio: aire acondicionado, plomería, electricidad", score: { operations: 3 } },
      { label: "Clínica, salón, taller, consultorio o inmobiliaria", score: { operations: 2, presence: 1 } },
      { label: "Restaurante, cafetería, gimnasio o negocio donde los clientes repiten", score: { frecuente: 2, presence: 1 } },
      { label: "Tienda o profesional que quiere darse a conocer", score: { presence: 2 } },
    ],
  },
  {
    id: "clientes",
    question: "Hoy, ¿cómo le llegan los clientes?",
    options: [
      { label: "Casi solo por recomendación", score: { presence: 3 } },
      { label: "Me escriben por WhatsApp o Instagram", score: { operations: 3 } },
      { label: "Me piden precios y citas todos los días", score: { operations: 3 } },
      { label: "Vienen una vez y no vuelven", score: { frecuente: 4 } },
    ],
  },
  {
    id: "web",
    question: "¿Tiene página web o ficha en Google?",
    options: [
      { label: "No tengo, o la que tengo es muy vieja", score: { presence: 4 } },
      { label: "Solo tengo redes sociales", score: { presence: 2, operations: 1 } },
      { label: "Sí, y funciona bien", score: { operations: 2, frecuente: 1 } },
      { label: "Sí, pero no me trae clientes", score: { presence: 3 } },
    ],
  },
  {
    id: "dolor",
    question: "¿Qué le cuesta más trabajo hoy?",
    options: [
      { label: "Que mi negocio no se ve en internet", score: { presence: 4 } },
      { label: "Contestar a tiempo y repetir las mismas respuestas todo el día", score: { operations: 4 } },
      { label: "Dar seguimiento a cotizaciones y citas", score: { operations: 4 } },
      { label: "Que mis clientes no vuelven", score: { frecuente: 4 } },
    ],
  },
  {
    id: "meta",
    question: "¿Qué quiere lograr primero?",
    options: [
      { label: "Que más gente me encuentre y confíe en mí", score: { presence: 4 } },
      { label: "Atender rápido a cada persona que escribe", score: { operations: 4 } },
      { label: "Tener mis solicitudes, citas y seguimientos bajo control", score: { operations: 4 } },
      { label: "Fidelizar: que mis clientes vuelvan y compren más veces", score: { frecuente: 4 } },
    ],
  },
] as const;

export interface QuizResult {
  winner: ServiceId;
  /** A second service when it scored close enough to also be worth a look. */
  alsoConsider: ServiceId | null;
}

export function scoreQuiz(answers: readonly (number | undefined)[]): QuizResult {
  const totals: Record<ServiceId, number> = { presence: 0, frecuente: 0, operations: 0 };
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
