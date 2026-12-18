// Every answer is derived from the tier table, the Oryn Operations spec, the GBP
// service area or the client payment policy. No unverified guarantees are made.
import { BONUSES_TEXT, CAP_TEXT, GUARANTEE_TEXT } from "@/lib/offer";
import { SHOW_GUARANTEE } from "@/lib/site";

export const FAQ_ITEMS: { id: string; q: string; a: string }[] = [
  {
    id: "diferencia",
    q: "¿Cuál es la diferencia entre Oryn Presence y Oryn Operations?",
    a: "Oryn Operations es para empresas establecidas que pierden clientes por responder tarde o por un proceso de solicitudes desordenado (servicios del hogar, inmobiliarias, clínicas, salones y talleres): responde a sus clientes y organiza solicitudes, citas y cotizaciones. Oryn Presence es para negocios que quieren una presencia digital completa: página web, visibilidad en Google, ficha en Google Maps y asistente de IA integrado.",
  },
  {
    id: "oryn-operations-web",
    q: "¿Necesito comprar una página web para usar Oryn Operations?",
    a: "No. Oryn Operations funciona de forma independiente para negocios que ya reciben clientes por WhatsApp, redes sociales, Google Maps o su sitio web actual, y quieren dejar de perder mensajes y solicitudes cuando están ocupados.",
  },
  {
    id: "oryn-operations-pago",
    q: "¿Cuánto cuesta Oryn Operations y qué incluye cada plan?",
    a: "Oryn Operations tiene tres planes (Essential, Growth y Operations) según el volumen de su negocio. No publicamos precios: en una asesoría gratuita de 20 minutos le presentamos la instalación y la mensualidad por separado, sin compromiso. Cada plan incluye un uso mensual definido y no ofrece uso ilimitado.",
  },
  {
    id: "oryn-frecuente",
    q: "¿Qué es Oryn Frecuente?",
    a: "Oryn Frecuente es un servicio que anunciamos como próximamente: sistemas con código QR, IA y WhatsApp para que los clientes de restaurantes, gimnasios, salones y clínicas vuelvan. Todavía no está a la venta y no tiene planes ni precios. Puede dejar sus datos en la lista de espera de su página para que le avisemos cuando esté disponible.",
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
