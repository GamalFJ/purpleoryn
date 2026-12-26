// Every answer comes from the services source, the service area or the owner's
// stated policies (D30). No prices, delivery times or result claims.
import { CAP_TEXT, PRESENCE_BONUSES_TEXT } from "@/lib/offer";
import { DEFAULT_SERVICES, isComingSoon, type Service } from "@/lib/services";

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const PRICE_TEXT =
  "Cada servicio tiene un precio fijo. Se lo presentamos por escrito después de conocer su negocio, para que sepa exactamente qué recibe. La asesoría es gratis y no lo compromete.";

/** Oryn Presence and Oryn Operations (D34). No amounts, and no dates for the last two payments. */
export const PAYMENT_TEXT =
  "El pago tiene dos partes: la puesta en marcha, que se paga una sola vez y se divide en 50%, 25% y 25%, y una mensualidad fija mientras el servicio trabaja para usted. Las fechas de cada pago van en su propuesta.";

export const MIN_TERM_TEXT =
  "Tres meses para ver el servicio andando. Después sigue mes a mes, y nos avisa con 30 días si desea terminar.";

const OWNERSHIP_TEXT = "Siempre suyos: el número, la marca y los datos de sus clientes son de su empresa.";

const AREA_TEXT =
  "Nuestra área de servicio presencial es Santo Domingo, Santo Domingo Este y Santo Domingo Oeste, y atendemos negocios de toda República Dominicana de forma remota.";

const TEAM_TEXT =
  "No. El asistente contesta lo de siempre con la información que usted aprueba y le pasa a su equipo lo que necesita una persona: precios, casos especiales y decisiones.";

const WHEN_TO: Record<Service["id"], string> = {
  presence: "si lo buscan y no lo encuentran",
  operations: "si le escriben y no da abasto",
  frecuente: "si vienen una vez y no vuelven",
};

const receivesText = (s: Service) =>
  `${s.outcome} Recibe: ${s.receives.map((r) => r.title.toLowerCase()).join(", ")}. En su página está el detalle completo.`;

const comingSoonText = (s: Service) =>
  `${s.outcome} Todavía está en preparación y no está disponible. Puede dejar sus datos en su página para ser de los primeros y le escribimos cuando abra.`;

/** The home page and chat FAQ. Hidden services are simply not mentioned. */
export function homeFaq(services: readonly Service[] = DEFAULT_SERVICES): FaqItem[] {
  const offered = services.filter((s) => s.availability !== "hidden");
  const has = (id: Service["id"]) => offered.find((s) => s.id === id);
  const presence = has("presence");

  return [
    {
      id: "cual",
      q: "¿Cuál servicio me conviene?",
      a: `Depende de lo que hoy le cuesta más: ${offered
        .map((s) => `${s.name}, ${WHEN_TO[s.id]}${isComingSoon(s) ? " (próximamente)" : ""}`)
        .join("; ")}. En la asesoría de 20 minutos lo vemos juntos.`,
    },
    ...offered.map((s) => ({
      id: `incluye-${s.id}`,
      q: isComingSoon(s) ? `¿Qué es ${s.name}?` : `¿Qué incluye ${s.name}?`,
      a: isComingSoon(s) ? comingSoonText(s) : receivesText(s),
    })),
    {
      id: "separados",
      q: "¿Los servicios van por separado?",
      a: "Sí. Son servicios independientes: ninguno incluye ni requiere otro. Elija el que necesita; cada uno funciona por sí solo.",
    },
    { id: "precio", q: "¿Cuánto cuesta?", a: PRICE_TEXT },
    { id: "pago", q: "¿Cómo se paga?", a: PAYMENT_TEXT },
    { id: "minimo", q: "¿Hay un tiempo mínimo?", a: MIN_TERM_TEXT },
    {
      id: "empezar",
      q: "¿Qué necesito aportar para empezar?",
      a: offered
        .filter((s) => !isComingSoon(s))
        .map((s) => `Para ${s.name}: ${s.needs.charAt(0).toLowerCase()}${s.needs.slice(1)}`)
        .join(" "),
    },
    { id: "equipo", q: "¿El asistente reemplaza a mi equipo?", a: TEAM_TEXT },
    { id: "datos", q: "¿De quién son el número, la marca y los datos de mis clientes?", a: OWNERSHIP_TEXT },
    { id: "zonas", q: "¿En qué zonas trabajan?", a: AREA_TEXT },
    { id: "cupos", q: "¿Cuántos negocios nuevos aceptan por mes?", a: CAP_TEXT },
    ...(presence ? [{ id: "bonos", q: "¿Qué bonos incluye Oryn Presence?", a: PRESENCE_BONUSES_TEXT }] : []),
  ];
}

/** The short FAQ on each service page. */
export function serviceFaq(service: Service): FaqItem[] {
  const soon = isComingSoon(service);
  return [
    ...(soon
      ? [{ id: "cuando", q: `¿Ya puedo contratar ${service.name}?`, a: "Todavía no: está en preparación. Déjenos sus datos y le escribimos primero a usted cuando abra." }]
      : []),
    {
      id: "separado",
      q: "¿Necesito contratar otro servicio?",
      a: `No. ${service.name} funciona por sí solo. Los otros servicios son aparte y ninguno es requisito.`,
    },
    { id: "precio", q: "¿Cuánto cuesta?", a: PRICE_TEXT },
    ...(soon ? [] : [{ id: "pago", q: "¿Cómo se paga?", a: PAYMENT_TEXT }]),
    { id: "minimo", q: "¿Hay un tiempo mínimo?", a: MIN_TERM_TEXT },
    { id: "empezar", q: "¿Qué necesitan de mí?", a: service.needs },
    { id: "equipo", q: "¿Esto reemplaza a mi equipo?", a: TEAM_TEXT },
    ...(service.id === "operations"
      ? [
          {
            id: "whatsapp",
            q: "Ya usamos WhatsApp. ¿Tenemos que cambiarlo?",
            a: "No. La idea es poner un proceso ordenado detrás de los mensajes que ya le llegan por ahí.",
          },
          {
            id: "fallo",
            q: "¿Qué pasa si algo falla?",
            a: "Nosotros vigilamos el servicio y corregimos los fallos. También dejamos definido cómo su equipo recibe los mensajes mientras se resuelve.",
          },
        ]
      : []),
    { id: "datos", q: "¿De quién son el número, la marca y los datos?", a: OWNERSHIP_TEXT },
  ];
}

export const FAQ_ITEMS = homeFaq();
