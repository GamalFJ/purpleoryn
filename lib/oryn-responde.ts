/**
 * Oryn Responde — Dominican Republic service configuration.
 *
 * NOTE: Monthly prices below are PROVISIONAL until actual operating costs and
 * real-world client usage are validated. Edit ORYN_RESPONDE_PLANS or
 * ORYN_RESPONDE.pricing here to update all Dominican pages consistently.
 *
 * INTERNAL PRICING ASSUMPTIONS (not shown as technical jargon to clients):
 * - Monthly service fees (RD$3,500 Esencial / RD$5,500 Plus) incorporate
 *   managed n8n Cloud hosting and Claude API operating costs within the
 *   included conversation caps (300 / 600 conversations per month).
 * - WhatsApp/Meta Business Platform messaging charges are NOT absorbed into
 *   these monthly fees; clients pay Meta directly from their own WhatsApp
 *   Business Platform account (or those charges are itemized separately).
 */

export interface OrynRespondePlan {
  id: "esencial" | "plus";
  name: string;
  monthlyPrice: number;
  monthlyDisplay: string;
  conversationsLimit: number;
  conversationsLabel: string;
  forWho: string;
  badge?: string;
}

export const ORYN_RESPONDE_PLANS: readonly OrynRespondePlan[] = [
  {
    id: "esencial",
    name: "Oryn Responde Esencial",
    monthlyPrice: 3500,
    monthlyDisplay: "RD$3,500 / mes",
    conversationsLimit: 300,
    conversationsLabel: "Hasta 300 conversaciones al mes",
    forWho: "Ideal para negocios con un flujo moderado de mensajes que quieren responder rápido y ordenar cada consulta.",
  },
  {
    id: "plus",
    name: "Oryn Responde Plus",
    monthlyPrice: 5500,
    monthlyDisplay: "RD$5,500 / mes",
    conversationsLimit: 600,
    conversationsLabel: "Hasta 600 conversaciones al mes",
    forWho: "Pensado para negocios con mayor volumen diario de consultas que necesitan seguimiento continuo.",
    badge: "Mayor capacidad",
  },
] as const;

export const ORYN_RESPONDE = {
  name: "Oryn Responde",
  badge: "Nuevo servicio independiente",
  positioning:
    "Un asistente inteligente que responde las consultas de tus clientes, organiza la información y te ayuda a dar seguimiento, incluso cuando estás ocupado.",
  shortPitch:
    "Para negocios que ya tienen página web o redes sociales activas, pero pierden oportunidades porque no pueden responder a tiempo cada mensaje.",
  targetBusinesses: [
    "Clínicas dentales y consultorios",
    "Salones de belleza y estética",
    "Talleres automotrices",
    "Restaurantes y reservas",
    "Agencias inmobiliarias",
    "Servicios para el hogar",
  ],
  problemsSolved: [
    "Recibe mensajes mientras está atendiendo a otro cliente o fuera de horario.",
    "Responde las mismas preguntas sobre precios, horarios o ubicación una y otra vez.",
    "Las consultas llegan desordenadas y se pierden entre chats.",
    "No necesita mandar a hacer una página web nueva para empezar a organizar su atención.",
  ],
  features: [
    {
      title: "Recepcionista de IA disponible",
      text: "Atiende consultas entrantes al instante para que ningún interesado se quede esperando una respuesta.",
    },
    {
      title: "Respuestas con su información aprobada",
      text: "Contesta únicamente con los datos, servicios, horarios y preguntas frecuentes que usted apruebe.",
    },
    {
      title: "Calificación básica de lo que busca el cliente",
      text: "Identifica qué servicio necesita la persona, su urgencia o su zona antes de pasárselo a usted.",
    },
    {
      title: "Recopilación ordenada de datos",
      text: "Recoge nombre, contacto y motivo de la consulta de forma clara y sin fricción.",
    },
    {
      title: "Notificaciones organizadas para usted",
      text: "Le envía el resumen listo para que usted o su equipo sepan exactamente qué responder.",
    },
    {
      title: "Un flujo de seguimiento acordado",
      text: "Dejamos configurado un flujo claro de seguimiento para que las consultas no se enfríen.",
    },
    {
      title: "Paso a atención humana cuando hace falta",
      text: "Si una situación requiere trato personal o una cotización especial, el caso pasa directo a una persona de su equipo.",
    },
  ],
  channels: {
    title: "Canales y costos aparte",
    summary:
      "Priorizamos una experiencia orientada a WhatsApp donde sea compatible y conveniente para su negocio, o conectada a su canal de consultas actual.",
    disclosure:
      "Cada plan incluye un límite mensual definido de conversaciones (no incluye uso ilimitado). Si conecta su número oficial de WhatsApp, los cargos de mensajería de WhatsApp / Meta se pagan directamente desde su propia cuenta de WhatsApp Business Platform (o se detallan aparte según su consumo).",
  },
  pricing: {
    implementationRange: "RD$8,500 – RD$12,500",
    implementationRule: "Un único pago de implementación",
    implementationNote: "Se paga completo una sola vez al iniciar. Sin depósitos por porcentaje ni pagos divididos.",
    monthlyRange: "RD$3,500 – RD$5,500 / mes",
    monthlyLabel: "Servicio mensual recurrente (aparte de la implementación)",
    provisionalNote:
      "Precios provisionales para República Dominicana. Antes de iniciar recibirá una cotización exacta según el volumen de consultas y la configuración que su negocio necesite.",
  },
  ownerSteps: [
    "Compartir su lista de servicios, horarios y preguntas frecuentes.",
    "Revisar y aprobar las respuestas base del asistente.",
    "Definir quién de su equipo recibe los avisos y cuándo pasa a atención humana.",
  ],
  ctaPrimary: "Quiero saber cómo funciona",
  ctaSecondary: "Solicitar información",
  whatsappMessage: "Hola Purple Cove Labs, quiero saber cómo funciona Oryn Responde para mi negocio.",
} as const;

export const PRESENCE_VS_RESPONDE = [
  {
    name: "Oryn Responde",
    idealFor: "Negocios que ya tienen página web, Instagram o presencia en línea y solo necesitan responder mejor y organizar sus consultas.",
    includes: "Asistente de IA, calificación de consultas, resumen organizado, un flujo de seguimiento y paso a atención humana.",
    pricing: "Implementación en un único pago (RD$8,500–RD$12,500) + plan Esencial (RD$3,500/mes) o Plus (RD$5,500/mes).",
    href: "/oryn-responde",
    cta: "Ver Oryn Responde",
  },
  {
    name: "Oryn Presence",
    idealFor: "Negocios que quieren construir o renovar toda su presencia digital: página web, visibilidad en Google y captación de clientes.",
    includes: "Página web enfocada en conversión, ficha en Google Maps, medición de resultados y agente de IA integrado.",
    pricing: "Tres planes (Presencia, Conversión y Autoridad) desde RD$15,499.99 de implementación + mensualidad.",
    href: "/servicios#comparacion",
    cta: "Comparar planes Presence",
  },
] as const;
