// Every answer is derived from the tier table, Oryn Responde spec, the GBP
// service area or the client payment policy. No unverified guarantees are made.
import { BONUSES_TEXT, CAP_TEXT, GUARANTEE_TEXT } from "@/lib/offer";
import { SHOW_GUARANTEE } from "@/lib/site";

export const FAQ_ITEMS: { id: string; q: string; a: string }[] = [
  {
    id: "diferencia",
    q: "¿Cuál es la diferencia entre Oryn Presence y Oryn Responde?",
    a: "Oryn Responde es para negocios que ya tienen página web o redes sociales y principalmente necesitan responder rápido, calificar consultas y organizar el seguimiento de sus clientes. Oryn Presence es para negocios que quieren una presencia digital completa: página web, visibilidad en Google, ficha en Google Maps y asistente de IA integrado.",
  },
  {
    id: "oryn-responde-web",
    q: "¿Necesito comprar una página web para usar Oryn Responde?",
    a: "No. Oryn Responde funciona de forma independiente para negocios que ya tienen presencia en línea (redes sociales, Google Maps o sitio web actual) y quieren dejar de perder mensajes cuando están ocupados.",
  },
  {
    id: "oryn-responde-pago",
    q: "¿Cómo se paga Oryn Responde y qué incluye cada plan?",
    a: "Oryn Responde tiene un único pago de implementación (entre RD$8,500 y RD$12,500 según la configuración, sin porcentajes ni pagos divididos) y una mensualidad aparte por el servicio continuo: Oryn Responde Esencial (RD$3,500/mes, hasta 300 conversaciones al mes) u Oryn Responde Plus (RD$5,500/mes, hasta 600 conversaciones al mes). No se ofrece uso ilimitado. Si conecta WhatsApp, los cargos por mensajería de WhatsApp / Meta se pagan directamente desde su propia cuenta de WhatsApp Business Platform (o se detallan aparte).",
  },
  {
    id: "incluye",
    q: "¿Qué incluye Oryn Presence?",
    a: "Oryn Presence incluye el diseño de su página web enfocada en convertir visitas en clientes, la configuración completa de su ficha en Google Maps, medición clara de resultados y un asistente de IA que atiende consultas y las pasa organizadas a su WhatsApp.",
  },
  {
    id: "empezar",
    q: "¿Qué necesito aportar como dueño del negocio para empezar?",
    a: "Solo necesitamos su lista de servicios, horarios, preguntas frecuentes de sus clientes, fotos reales de su negocio (si tiene) y que apruebe el resultado antes de publicar. Nosotros nos encargamos de toda la parte técnica.",
  },
  {
    id: "agente",
    q: "¿El asistente de IA reemplaza a mi equipo?",
    a: "No. El asistente responde las preguntas frecuentes con la información que usted apruebe, recopila los datos clave del cliente y le envía el resumen organizado para que usted o su equipo cierren la venta o atiendan casos especiales.",
  },
  {
    id: "retorno",
    q: "¿Cómo sé cuál servicio me conviene más?",
    a: "Agende una asesoría de 20 minutos sin costo o escríbanos por WhatsApp. Revisamos cómo atiende hoy sus consultas y qué canales ya tiene, para recomendarle solo lo que su negocio realmente necesita.",
  },
  {
    id: "zonas",
    q: "¿En qué zonas trabajan?",
    a: "Nuestra área de servicio presencial es Santo Domingo, Santo Domingo Este y Santo Domingo Oeste, y atendemos negocios de toda República Dominicana de forma remota.",
  },
  ...(SHOW_GUARANTEE ? [{ id: "garantia", q: "¿Tienen garantía?", a: GUARANTEE_TEXT }] : []),
  { id: "bonos", q: "¿Qué bonos incluye Oryn Presence?", a: BONUSES_TEXT },
  { id: "cupos", q: "¿Cuántos negocios nuevos aceptan por mes?", a: CAP_TEXT },
];
