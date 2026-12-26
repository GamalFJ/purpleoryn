// The three Oryn services, described once. Every page, card, menu, form, quiz,
// chat answer and JSON-LD reads from here. The editable part (ServiceContent)
// can be overridden from the admin (table `services`); what is below is the
// fallback used when the database is slow or down, and the seed of that table.
//
// Safe to import from client components: no server code and NO PRICES. Private
// prices live only in `service_private` and are never read by the public site.
//
// Copy rules: plain Dominican Spanish, "usted", no technical jargon, nothing
// invented, no prices, no delivery times, no result claims (D30).

export const SERVICE_IDS = ["presence", "frecuente", "operations"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export function isServiceId(value: unknown): value is ServiceId {
  return typeof value === "string" && (SERVICE_IDS as readonly string[]).includes(value);
}

export const AVAILABILITIES = ["available", "coming_soon", "hidden"] as const;
export type Availability = (typeof AVAILABILITIES)[number];

export interface ReceiveItem {
  title: string;
  text: string;
}

export interface QuantityItem {
  /** Stable key for the rows the comparison table reads; other items have none. */
  key?: "conversations" | "people" | "summary";
  value: string;
  label: string;
}

/** What the owner can edit in the admin. */
export interface ServiceContent {
  availability: Availability;
  tagline: string;
  outcome: string;
  chips: string[];
  idealFor: string[];
  receives: ReceiveItem[];
  monthly: QuantityItem[];
  needs: string;
  notes: string[];
  /** Uploaded presentation; null serves the bundled file. */
  pdfUrl: string | null;
  /** "PDF, 8 páginas, 3.8 MB" for an uploaded file; null uses the bundled numbers. */
  pdfMeta: string | null;
}

export interface Service extends ServiceContent {
  id: ServiceId;
  name: string;
  /** What it is in plain words. Always shown beside the name. */
  descriptor: string;
  href: string;
  /** Wrapper class that sets the --svc* color variables (globals.css). */
  scope: "svc-presence" | "svc-frecuente" | "svc-operations";
  /** Photo for the service page hero (1280px). */
  image: string;
  /** The same photo for cards (960px). */
  imageSmall: string;
  receivesTitle: string;
}

type Identity = Pick<Service, "id" | "name" | "descriptor" | "href" | "scope" | "image" | "imageSmall" | "receivesTitle">;

const IDENTITY: Record<ServiceId, Identity> = {
  presence: {
    id: "presence",
    name: "Oryn Presence",
    descriptor: "Página web y Google",
    href: "/oryn-presence",
    scope: "svc-presence",
    image: "/media/services/oryn-presence.webp",
    imageSmall: "/media/services/oryn-presence-small.webp",
    receivesTitle: "Todo lo que recibe",
  },
  frecuente: {
    id: "frecuente",
    name: "Oryn Frecuente",
    descriptor: "Clientes que vuelven",
    href: "/oryn-frecuente",
    scope: "svc-frecuente",
    image: "/media/services/oryn-frecuente.webp",
    imageSmall: "/media/services/oryn-frecuente-small.webp",
    receivesTitle: "Todo lo que recibe",
  },
  operations: {
    id: "operations",
    name: "Oryn Operations",
    descriptor: "WhatsApp, citas y seguimiento",
    href: "/oryn-operations",
    scope: "svc-operations",
    image: "/media/services/oryn-operations.webp",
    imageSmall: "/media/services/oryn-operations-small.webp",
    receivesTitle: "Diez ayudantes trabajando para usted",
  },
};

/** The one gentle line about extras, on every service page. No amounts. */
export const EXTRAS_NOTE =
  "¿Necesita más personas, más conversaciones, otro local o algo a su medida? Se agrega cuando haga falta, y siempre lo aprueba usted antes.";

const WHATSAPP_CAMPAIGNS_NOTE = "Las campañas por WhatsApp se cobran aparte, con un tope mensual que usted aprueba.";

export const DEFAULT_CONTENT: Record<ServiceId, ServiceContent> = {
  presence: {
    availability: "available",
    tagline: "Que lo encuentren, y que se enamoren.",
    outcome:
      "Una página web a la altura de su trabajo, su lugar en Google y un asistente que recibe a cada visitante como usted lo haría.",
    chips: ["Página web", "Google", "Asistente"],
    idealFor: [
      "Diseño y arquitectura",
      "Clínicas y consultorios",
      "Firmas profesionales",
      "Inmobiliarias",
      "Tiendas y marcas",
      "Restaurantes y cafés",
    ],
    receives: [
      { title: "Su página web", text: "Hermosa en el teléfono y en la computadora, hecha con su marca y sus fotos." },
      { title: "Páginas para sus servicios principales", text: "Hasta cinco, con lo que su cliente quiere saber antes de escribirle." },
      { title: "Su ficha en Google y en el mapa", text: "Fotos, horario, dirección y un botón para escribirle." },
      { title: "Un asistente que recibe", text: "Contesta las dudas de siempre, toma los datos y se los entrega a usted." },
      { title: "Reseñas bien cuidadas", text: "Le ayudamos a pedirlas y a responderlas, con educación y a tiempo." },
      { title: "Un resumen cada mes", text: "Cuánta gente lo visitó, cuántos le escribieron y de dónde llegaron." },
    ],
    monthly: [
      { key: "conversations", value: "Hasta 150", label: "conversaciones al mes" },
      { value: "Hasta 5", label: "páginas de servicios en total" },
      { key: "people", value: "2", label: "personas de su equipo con acceso" },
      { key: "summary", value: "Mensual", label: "resumen de resultados" },
    ],
    needs: "Su lista de servicios, su horario, las preguntas que más le hacen, sus fotos y su visto bueno antes de publicar.",
    notes: [],
    pdfUrl: null,
    pdfMeta: null,
  },
  frecuente: {
    availability: "coming_soon",
    tagline: "Que vuelvan. Y que vuelvan otra vez.",
    outcome:
      "Una tarjeta digital, reservas por WhatsApp y el mensaje justo para que sus clientes regresen. Sin aplicaciones y sin cartón.",
    chips: ["Tarjeta digital", "Reservas", "Mensajes que invitan"],
    idealFor: [
      "Restaurantes y bares",
      "Gimnasios y estudios",
      "Salones y barberías",
      "Spas y estética",
      "Clínicas y consultorios",
      "Cafés y tiendas",
    ],
    receives: [
      { title: "Su tarjeta digital", text: "Escanean un código y listo. Cada visita suma y los premios los elige usted." },
      { title: "Un \"lo extrañamos\" a tiempo", text: "Cuando alguien deja de venir, recibe una invitación sincera." },
      { title: "Reservas con memoria", text: "Reservan por WhatsApp y su equipo ya sabe qué les gusta." },
      { title: "Fechas que se celebran", text: "Un detalle en su cumpleaños, enviado a tiempo." },
      { title: "Sus clientes de oro", text: "Sepa quiénes son e invítelos a algo especial." },
      { title: "Reseñas que hablan bien", text: "Se piden justo después de una buena experiencia." },
    ],
    monthly: [
      { key: "conversations", value: "Hasta 600", label: "conversaciones al mes" },
      { value: "1", label: "local" },
      { key: "people", value: "5", label: "personas de su equipo con acceso" },
      { key: "summary", value: "Semanal", label: "resumen de resultados" },
    ],
    needs: "Los premios que quiere dar, su horario de reservas y que su equipo invite a escanear.",
    notes: [WHATSAPP_CAMPAIGNS_NOTE],
    pdfUrl: null,
    pdfMeta: null,
  },
  operations: {
    availability: "available",
    tagline: "Su negocio contesta, aunque usted no pueda.",
    outcome:
      "Un equipo digital que responde a sus clientes, agenda, da seguimiento y trae nuevas oportunidades. Nosotros lo ponemos a trabajar y lo cuidamos por usted.",
    chips: ["Responde", "Agenda", "Da seguimiento", "Trae clientes"],
    idealFor: [
      "Inmobiliarias",
      "Constructoras y proyectos",
      "Clínicas y consultorios",
      "Venta de vehículos",
      "Diseño y mobiliario",
      "Servicios y talleres",
    ],
    receives: [
      {
        title: "Alguien que siempre contesta",
        text: "Responde por WhatsApp a toda hora, pregunta lo necesario y agenda la visita o la cita. Si hace falta una persona, le avisa a su equipo.",
      },
      { title: "Videos que dan ganas de ir", text: "Usted graba con su teléfono. Nosotros le devolvemos un video bonito, con títulos y su marca." },
      { title: "Un plan claro cada lunes", text: "Su meta del mes, convertida en las pocas tareas que de verdad la acercan." },
      {
        title: "Nuevas oportunidades",
        text: "Cada mes, un resumen de cómo se mueve su mercado y mensajes personales para la gente que ya tiene en su lista.",
      },
      {
        title: "Instagram siempre activo",
        text: "Doce publicaciones al mes, con sus videos incluidos, que contestan lo que sus clientes preguntan. Quien comenta recibe su guía por mensaje.",
      },
      { title: "Anuncios que cuidan su dinero", text: "Probamos tres versiones y ponemos su presupuesto en la que más clientes trae." },
      {
        title: "Su sitio web de listados",
        text: "Un solo sitio donde cada propiedad, servicio o producto tiene su página completa, con fotos y botón para agendar. Hasta 20 activas a la vez.",
      },
      {
        title: "Su lugar en Google",
        text: "Que lo encuentren en el mapa, con buenas reseñas y una guía nueva cada mes sobre su zona o su especialidad.",
      },
      {
        title: "Seguimiento sin olvidos",
        text: "Un resumen antes de cada llamada, la propuesta lista después y el mensaje correcto hasta que el cliente decida.",
      },
      {
        title: "Clientes que vuelven y recomiendan",
        text: "Cada tres meses, un saludo útil a quien ya le compró, y el pedido amable de que lo recomiende.",
      },
    ],
    monthly: [
      { key: "conversations", value: "Hasta 400", label: "conversaciones al mes" },
      { value: "12", label: "publicaciones de Instagram al mes, 4 de ellas videos con lo que usted grabe" },
      { value: "Hasta 20", label: "páginas activas a la vez en su sitio, de propiedades, servicios o productos" },
      { value: "1", label: "campaña de anuncios al mes" },
      { value: "1", label: "resumen de su mercado al mes" },
      { value: "1", label: "guía al mes sobre su zona o su especialidad" },
      { value: "Cada semana", label: "cuidamos su ficha en Google" },
      { key: "people", value: "5", label: "personas de su equipo con acceso" },
      { key: "summary", value: "Cada lunes", label: "plan y resumen" },
    ],
    needs: "Su información y sus respuestas aprobadas, los videos que grabe con su teléfono y una persona de contacto en su equipo.",
    notes: [WHATSAPP_CAMPAIGNS_NOTE, "El presupuesto de sus anuncios lo paga usted directamente a Meta."],
    pdfUrl: null,
    pdfMeta: null,
  },
};

export function buildService(id: ServiceId, content: ServiceContent = DEFAULT_CONTENT[id]): Service {
  return { ...IDENTITY[id], ...content };
}

export const DEFAULT_SERVICES: readonly Service[] = SERVICE_IDS.map((id) => buildService(id));

export function serviceName(id: ServiceId): string {
  return IDENTITY[id].name;
}

export function serviceHref(id: ServiceId): string {
  return IDENTITY[id].href;
}

export function isComingSoon(service: Pick<Service, "availability">): boolean {
  return service.availability === "coming_soon";
}

/** The WhatsApp message per service. The PDFs' QR codes carry these: keep them. */
export function whatsappMessage(id: ServiceId): string {
  return `Hola Purple Cove Labs, quiero conversar sobre ${IDENTITY[id].name}.`;
}

/** Frecuente is delivered as the version that fits the business; these are not plans. */
export const FRECUENTE_VERSIONS = [
  {
    id: "mesa-ia",
    name: "Mesa IA",
    forWho: "Restaurantes, cafés y bares",
    text: "El menú en el teléfono, un asistente que recomienda platos y pedidos directos desde la mesa a la cocina.",
  },
  {
    id: "retencion",
    name: "Retención",
    forWho: "Gimnasios y estudios",
    text: "Entrada con código, aviso cuando alguien deja de venir y recordatorios de pago con amabilidad.",
  },
  {
    id: "membresia",
    name: "Membresía",
    forWho: "Salones, spas y clínicas",
    text: "Tarjeta de visitas, membresías y recordatorios para la próxima cita o renovación.",
  },
] as const;

export const WAITLIST_SOURCE = "oryn-frecuente-waitlist";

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
      { label: "Inmobiliaria, constructora o venta de vehículos", score: { operations: 3 } },
      { label: "Clínica, consultorio, taller o negocio de servicios", score: { operations: 2, presence: 1 } },
      { label: "Restaurante, café, gimnasio, salón o spa", score: { frecuente: 3, presence: 1 } },
      { label: "Diseño, firma profesional, tienda o marca", score: { presence: 3 } },
    ],
  },
  {
    id: "clientes",
    question: "Hoy, ¿cómo le llegan los clientes?",
    options: [
      { label: "Casi solo por recomendación", score: { presence: 3 } },
      { label: "Me escriben mucho por WhatsApp o Instagram", score: { operations: 3 } },
      { label: "Me piden precios y citas todos los días", score: { operations: 3 } },
      { label: "Casi siempre son personas que ya han venido", score: { frecuente: 4 } },
    ],
  },
  {
    id: "web",
    question: "¿Tiene página web o ficha en Google?",
    options: [
      { label: "No tengo, o la que tengo es muy vieja", score: { presence: 4 } },
      { label: "Solo tengo redes sociales", score: { presence: 2, operations: 1 } },
      { label: "Sí, y funciona bien", score: { operations: 2, frecuente: 2 } },
      { label: "Sí, pero no me trae clientes", score: { presence: 3 } },
    ],
  },
  {
    id: "dolor",
    question: "¿Qué le cuesta más trabajo hoy?",
    options: [
      { label: "Que mi negocio no se ve en internet", score: { presence: 4 } },
      { label: "Contestar a tiempo y repetir las mismas respuestas", score: { operations: 4 } },
      { label: "Dar seguimiento a cotizaciones y citas", score: { operations: 4 } },
      { label: "Que mis clientes vienen una vez y no vuelven", score: { frecuente: 4 } },
    ],
  },
  {
    id: "meta",
    question: "¿Qué quiere lograr primero?",
    options: [
      { label: "Que más gente me encuentre y confíe en mí", score: { presence: 4 } },
      { label: "Atender rápido a cada persona que escribe", score: { operations: 4 } },
      { label: "Tener mis citas y seguimientos bajo control", score: { operations: 4 } },
      { label: "Que mis clientes vuelvan más veces", score: { frecuente: 4 } },
    ],
  },
] as const;

export interface QuizResult {
  winner: ServiceId;
  /** A second service when it also truly fits. */
  alsoConsider: ServiceId | null;
}

/**
 * `offered` leaves out services hidden in the admin. A coming-soon winner always
 * comes with the best on-sale alternative, when that one scored at all.
 */
export function scoreQuiz(
  answers: readonly (number | undefined)[],
  offered: readonly Pick<Service, "id" | "availability">[] = DEFAULT_SERVICES,
): QuizResult {
  const totals: Record<ServiceId, number> = { presence: 0, frecuente: 0, operations: 0 };
  QUIZ.forEach((q, i) => {
    const a = answers[i];
    const opt = a === undefined ? undefined : q.options[a];
    if (!opt) return;
    for (const [id, pts] of Object.entries(opt.score) as [ServiceId, number][]) totals[id] += pts;
  });
  const byId = new Map(offered.filter((s) => s.availability !== "hidden").map((s) => [s.id, s]));
  const ranked = TIE_ORDER.filter((id) => byId.has(id)).sort((a, b) => totals[b] - totals[a]);
  const winner = ranked[0] ?? "presence";
  const second = ranked[1];
  const comingSoon = byId.get(winner)?.availability === "coming_soon";
  const close = second !== undefined && totals[second] > 0 && totals[second] >= totals[winner] * (comingSoon ? 0.35 : 0.7);
  return { winner, alsoConsider: close ? second : null };
}
