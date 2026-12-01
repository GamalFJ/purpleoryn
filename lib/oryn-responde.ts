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
    title: "Canales y requisitos técnicos",
    summary:
      "Priorizamos una experiencia orientada a WhatsApp donde sea técnicamente compatible y apropiado para su negocio, o conectada a su canal de consultas actual.",
    disclosure:
      "La conexión directa con WhatsApp requiere configurar la API oficial de WhatsApp Business (u otro canal compatible según su caso). Los costos variables de terceros —como consumo de mensajería de WhatsApp API, uso de IA o alojamiento adicional— dependen del volumen y del proveedor externo, por lo que no se incluye uso ilimitado.",
  },
  pricing: {
    implementationRange: "RD$8,500 – RD$12,500",
    implementationRule: "Un único pago de implementación",
    monthlyRange: "RD$2,500 – RD$3,500 / mes",
    monthlyLabel: "Servicio mensual recurrente (separado de la implementación)",
    note: "Estos rangos son referenciales para República Dominicana. Antes de iniciar recibirá una cotización exacta según sus canales, volumen de consultas y configuración elegida.",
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
    pricing: "Implementación en un único pago (RD$8,500–RD$12,500) + mensualidad aparte (RD$2,500–RD$3,500/mes).",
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
