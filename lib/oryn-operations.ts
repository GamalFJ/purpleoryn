/**
 * Oryn Operations — Dominican Republic service configuration.
 *
 * Plan copy is from the owner's service brief (2026-12-15). On 2026-12-17
 * (D29) Oryn Responde was merged in: Operations now also answers customers
 * and its audience is any established business that loses customers to slow
 * replies or a messy request flow.
 * This service has no published prices: every plan card says "Precio en
 * asesoría". Do not add price, discount or usage-budget fields here.
 *
 * It is a separate service, not an Oryn Presence plan or add-on: keep it out of
 * the `tiers` / `addons` tables, the /servicios form and the ROI calculator.
 */

export interface OrynOperationsPlan {
  id: "essential" | "growth" | "operations";
  name: string;
  forWho: string;
  features: readonly string[];
  badge?: string;
}

export const ORYN_OPERATIONS_WHATSAPP_URL = "https://wa.me/18096034113?text=ORYN";
export const ORYN_OPERATIONS_CAL_SUMMARY = "Consulta sobre Oryn Operations";

export const ORYN_OPERATIONS = {
  name: "Oryn Operations",
  // Service PDF arrives later. The card renders only when this is set.
  pdf: null as string | null,

  buttons: {
    whatsapp: "Escribir ORYN por WhatsApp",
    call: "Agendar asesoría",
    page: "Ver Oryn Operations",
  },

  home: {
    eyebrow: "Para empresas establecidas que atienden clientes todos los días",
    title: "Oryn Operations: usted en el trabajo, su negocio respondiendo",
    text: "Oryn Operations es su oficina digital con IA. Responde a sus clientes, captura cada solicitud, agenda las citas y da seguimiento a las cotizaciones, aunque usted no tenga el teléfono en la mano. Nosotros lo instalamos, lo operamos y lo mantenemos por usted.",
  },

  hero: {
    eyebrow: "Para empresas establecidas que atienden clientes todos los días",
    title: "Usted en el trabajo. Su negocio, respondiendo.",
    subtitle:
      "Oryn Operations responde a sus clientes y organiza toda su operación de servicio. Nosotros la instalamos, la operamos y la mantenemos.",
  },

  problem: {
    title: "Un mensaje sin respuesta o una cotización sin seguimiento es una venta que se queda en el aire.",
    paragraphs: [
      "El cliente pidió precio, usted se lo envió, y después los dos se ocuparon. A los pocos días ese cliente ya contrató a otro.",
      "Oryn Operations da seguimiento a cada cotización a tiempo, responde las preguntas de siempre y le avisa a su equipo cuando un cliente contesta.",
    ],
  },

  does: {
    title: "Lo que hace por su negocio",
    items: [
      "Responde a sus clientes",
      "Captura y califica cada solicitud",
      "Agenda citas y envía recordatorios",
      "Da seguimiento a las cotizaciones",
      "Le envía reportes y alertas",
    ],
    note: "El alcance de cada función depende del plan.",
  },

  flow: {
    title: "Así viaja una solicitud",
    steps: [
      "Un cliente escribe pidiendo un servicio o una cita",
      "El sistema le responde y confirma que recibió el mensaje",
      "Captura nombre, servicio y detalle de lo que necesita",
      "La solicitud llega a la persona correcta de su equipo",
      "Se coordina la cita o la visita",
      "La cotización recibe seguimiento",
      "Usted ve qué está pendiente y qué se cerró",
    ],
    caption: "Ejemplo ilustrativo",
  },

  how: {
    title: "Un servicio gestionado, no un programa más",
    text: "Usted no tiene que aprender un sistema nuevo.",
    steps: ["Lo instalamos", "Lo conectamos a sus canales de atención", "Lo operamos y lo mantenemos cada mes"],
  },

  control: {
    title: "Usted sigue al mando",
    text: "El sistema hace el trabajo repetitivo. Las decisiones siguen siendo de su equipo.",
    system: {
      label: "El sistema",
      items: [
        "Recibe y ordena solicitudes",
        "Envía mensajes aprobados por usted",
        "Recuerda citas y cotizaciones pendientes",
        "Avisa cuando algo necesita atención",
      ],
    },
    team: {
      label: "Su equipo",
      items: [
        "Define precios y disponibilidad",
        "Confirma la hora de la visita o de la cita",
        "Atiende urgencias y casos especiales",
        "Aprueba los cambios del proceso",
      ],
    },
  },

  audience: {
    title: "Para empresas establecidas que pierden clientes por responder tarde",
    intro:
      "Si le escriben clientes todos los días y algunos se pierden por una respuesta lenta o un proceso desordenado, Oryn Operations es para usted.",
    chips: ["Servicios del hogar", "Inmobiliarias", "Clínicas", "Salones", "Talleres"],
    // Home services stay first: they are the lead example.
    items: [
      {
        title: "Servicios del hogar",
        text: "Aire acondicionado, plomería y electricidad. Solicitudes, cotizaciones y citas con el técnico.",
      },
      {
        title: "Agencias inmobiliarias",
        text: "Consultas de compradores, calificación de quién va en serio, visitas a las propiedades y seguimiento.",
      },
      { title: "Clínicas", text: "Consultas de pacientes, citas y recordatorios." },
      { title: "Salones", text: "Reservas, recordatorios y respuesta a los mensajes de sus clientes." },
      { title: "Talleres", text: "Solicitudes de servicio, citas y seguimiento de cotizaciones." },
    ],
  },

  plans: {
    title: "Tres planes según el volumen de su negocio",
    priceLabel: "Precio en asesoría",
    below:
      "Growth es nuestro plan recomendado para la mayoría de las empresas de servicios. Escríbanos y le decimos cuál le conviene según su volumen de clientes.",
    smallPrint:
      "Cada plan incluye un uso mensual definido. Las campañas masivas, las integraciones a la medida y los flujos adicionales se cotizan aparte. Los fallos del propio servicio los corregimos nosotros y no se descuentan de su tiempo de soporte.",
  },

  compare: {
    title: "¿Cuál servicio necesita su negocio?",
  },

  faqTitle: "Preguntas frecuentes",

  final: {
    title: "Ponga en orden las solicitudes, citas y cotizaciones de su negocio.",
    text: "Escríbanos por WhatsApp al +1 (809) 603-4113 o envíe la palabra ORYN y le explicamos qué plan le conviene.",
  },

  seo: {
    title: "Oryn Operations: responde a sus clientes y organiza su operación",
    description:
      "Responde a sus clientes y organiza solicitudes, citas y cotizaciones. Nosotros instalamos, operamos y mantenemos la oficina digital de su empresa.",
  },

  // Text-free photos (Higgsfield), WebP in public/media/oryn-operations/.
  images: {
    hero: "/media/oryn-operations/hero.webp",
    problem: "/media/oryn-operations/problem.webp",
    how: "/media/oryn-operations/how.webp",
    final: "/media/oryn-operations/final.webp",
    homeBackground: "/media/oryn-operations/home-bg.webp",
  },
} as const;

export const ORYN_OPERATIONS_PLANS: readonly OrynOperationsPlan[] = [
  {
    id: "essential",
    name: "Essential",
    forWho: "Para la empresa establecida que necesita captar bien cada solicitud y darle un seguimiento básico.",
    features: [
      "Un flujo de recepción de solicitudes",
      "Captura ordenada de los datos de cada cliente",
      "Respuesta automática de confirmación",
      "Aviso a la persona responsable",
      "Traspaso de citas o tareas a su equipo, donde sea compatible",
      "Seguimiento automático básico",
      "Monitoreo del servicio y avisos de incidentes",
      "Resumen mensual de la operación",
      "Hasta 30 minutos de soporte de rutina al mes",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Recomendado",
    forWho: "Para la empresa que recibe solicitudes, cotizaciones y citas todas las semanas.",
    features: [
      "Captura y calificación ampliada de solicitudes",
      "Asignación avanzada a la persona correcta",
      "Agenda de citas o traspaso a su calendario",
      "Seguimiento automático de cotizaciones",
      "Recordatorios a clientes y seguimiento después del servicio",
      "Varias etapas conectadas en un mismo proceso",
      "Monitoreo y reportes ampliados",
      "Atención prioritaria",
      "Hasta 1 hora de soporte de rutina al mes",
    ],
  },
  {
    id: "operations",
    name: "Operations",
    forWho: "Para la empresa con más personas involucradas, que necesita ver toda la operación.",
    features: [
      "Todos los flujos aprobados para su tipo de negocio",
      "Asignación avanzada y manejo de excepciones",
      "Seguimientos y recordatorios ampliados",
      "Panel y reportes más completos",
      "Monitoreo ampliado y atención prioritaria de incidentes",
      "Integraciones aprobadas más complejas",
      "Hasta 2 horas de soporte de rutina al mes",
    ],
  },
] as const;

export const ORYN_OPERATIONS_FAQ = [
  {
    q: "¿Oryn Operations sustituye a mi equipo?",
    a: "No. Se encarga de los pasos repetitivos y le pasa a su equipo lo que necesita criterio humano: precios, excepciones y decisiones.",
  },
  {
    q: "¿Es un chatbot?",
    a: "No es solo un chatbot. Responder a sus clientes es una parte. También captura la solicitud, la asigna, agenda la cita y le da seguimiento. Nosotros operamos y vigilamos ese proceso.",
  },
  {
    q: "¿Qué tipo de negocios usan Oryn Operations?",
    a: "Empresas establecidas que reciben clientes todos los días: servicios del hogar como aire acondicionado, plomería y electricidad, agencias inmobiliarias, clínicas, salones y talleres.",
  },
  {
    q: "¿Qué responde a mis clientes?",
    a: "Responde precios, horarios, ubicación y preguntas frecuentes, solo con la información que usted aprueba. Cuando hace falta criterio humano, pasa el caso a una persona de su equipo.",
  },
  {
    q: "Ya usamos WhatsApp. ¿Tenemos que cambiarlo?",
    a: "No. La idea es poner un proceso ordenado detrás de las solicitudes que ya le llegan por ahí.",
  },
  {
    q: "¿Qué pasa si algo falla?",
    a: "Nosotros monitoreamos el servicio y corregimos los fallos. También dejamos definido cómo su equipo recibe las solicitudes mientras se resuelve.",
  },
  {
    q: "¿El uso es ilimitado?",
    a: "No. Cada plan incluye un uso mensual definido. Si su negocio se acerca al límite, le avisamos, y cualquier uso adicional requiere su aprobación.",
  },
  {
    q: "¿De quién son el número y los datos?",
    a: "Los datos de sus clientes son de su empresa. Siempre que es posible, el número y las cuentas de WhatsApp quedan a su nombre, y nosotros usamos solo el acceso necesario para operar el servicio.",
  },
  {
    q: "¿Cuánto tarda en estar funcionando?",
    a: "Depende del plan y de qué tan rápido tengamos la información y los accesos. Le damos una fecha estimada antes de que usted pague.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Depende del plan. En la asesoría le presentamos la instalación y la mensualidad por separado, sin compromiso.",
  },
] as const;
