// The example conversations, taken from page 2 of each presentation PDF. They
// are illustrations (labelled as such on the page), not real customers or
// results.
import type { ServiceId } from "@/lib/services";

export type SceneItem =
  | { kind: "in" | "out"; text: string; time?: string }
  | { kind: "note" | "result"; text: string }
  | { kind: "search"; text: string }
  | { kind: "listing"; title: string; meta: string; own?: boolean }
  | { kind: "months"; visited: readonly number[] };

export interface PhoneScene {
  title: string;
  subtitle: string;
  items: readonly SceneItem[];
}

export interface Scene {
  heading: string;
  intro: string;
  today: PhoneScene;
  todayCaption: { text: string; strong: string };
  withUs: PhoneScene;
  withUsCaption: { text: string; strong: string };
  /** One line for the home tabs. */
  summary: string;
}

export const SCENES: Record<ServiceId, Scene> = {
  presence: {
    heading: "La misma búsqueda. Dos finales distintos.",
    intro: "Alguien busca justo lo que usted ofrece. Son las 7:18 de la noche.",
    today: {
      title: "Buscar",
      subtitle: "diseño de interiores",
      items: [
        { kind: "search", text: "diseño de interiores" },
        { kind: "listing", title: "Otro estudio", meta: "Fotos, página y reseñas" },
        { kind: "listing", title: "Otro negocio", meta: "Fotos, página y reseñas" },
        { kind: "listing", title: "Otro más", meta: "Página y reseñas" },
        { kind: "note", text: "Su negocio no aparece" },
      ],
    },
    todayCaption: { text: "La persona estaba lista para llamar.", strong: "Nunca supo que usted existía." },
    withUs: {
      title: "Buscar",
      subtitle: "diseño de interiores",
      items: [
        { kind: "search", text: "diseño de interiores" },
        { kind: "listing", title: "Su negocio", meta: "Abierto, fotos y página web", own: true },
        { kind: "in", text: "Hola, vi su página. ¿Hacen apartamentos completos?", time: "7:18 p. m." },
        { kind: "out", text: "¡Buenas noches! Sí, de principio a fin. ¿En qué zona está el suyo?", time: "7:18 p. m." },
        { kind: "in", text: "En Evaristo Morales. Soy Carolina Peña.", time: "7:20 p. m." },
        { kind: "out", text: "Gracias, Carolina. La directora le escribe mañana temprano.", time: "7:20 p. m." },
        { kind: "result", text: "Contacto nuevo para usted" },
      ],
    },
    withUsCaption: { text: "Lo encontró, le gustó y le escribió.", strong: "Usted recibe el contacto listo." },
    summary: "Lo encontró, le gustó y le escribió. Usted recibe el contacto listo.",
  },
  operations: {
    heading: "El mismo mensaje. Dos finales distintos.",
    intro: "Un domingo, 11:42 de la noche. Alguien interesado escribe a una inmobiliaria.",
    today: {
      title: "Su negocio",
      subtitle: "sin conexión",
      items: [
        { kind: "in", text: "Buenas, ¿sigue disponible el apartamento de 3 habitaciones?", time: "11:42 p. m." },
        { kind: "in", text: "¿Hola?", time: "11:58 p. m." },
        { kind: "note", text: "Lunes" },
        { kind: "out", text: "Buenos días, sí, disponible. ¿Cuándo quiere verlo?", time: "9:20 a. m." },
        { kind: "in", text: "Gracias, anoche encontré otro.", time: "9:41 a. m." },
      ],
    },
    todayCaption: { text: "El cliente tenía ganas de comprar.", strong: "Se fue con quien le contestó primero." },
    withUs: {
      title: "Su negocio",
      subtitle: "en línea",
      items: [
        { kind: "in", text: "Buenas, ¿sigue disponible el apartamento de 3 habitaciones?", time: "11:42 p. m." },
        { kind: "out", text: "¡Buenas noches! Sí, está disponible. ¿Lo busca para vivir o para invertir?", time: "11:42 p. m." },
        { kind: "in", text: "Para vivir. Nos mudamos en marzo.", time: "11:43 p. m." },
        { kind: "out", text: "Excelente. Puedo mostrárselo el jueves a las 10:00 a. m. o el viernes a las 4:30 p. m.", time: "11:43 p. m." },
        { kind: "in", text: "El jueves, por favor.", time: "11:44 p. m." },
        { kind: "result", text: "Visita agendada para el jueves" },
      ],
    },
    withUsCaption: { text: "Mientras usted descansaba,", strong: "su próxima visita quedó agendada." },
    summary: "Escribió el domingo a las 11:42 p. m. y salió con una visita el jueves.",
  },
  frecuente: {
    heading: "El mismo cliente. Dos años distintos.",
    intro: "Vino en enero, cenó de maravilla y salió feliz. ¿Y después?",
    today: {
      title: "Luis Ramírez",
      subtitle: "cliente",
      items: [
        { kind: "note", text: "Sus visitas del año" },
        { kind: "months", visited: [0] },
        { kind: "in", text: "La cena estuvo excelente, gracias.", time: "Enero" },
        { kind: "note", text: "Nadie volvió a escribirle" },
      ],
    },
    todayCaption: { text: "Le encantó su negocio.", strong: "Pero la vida pasa, y se le olvidó volver." },
    withUs: {
      title: "Luis Ramírez",
      subtitle: "cliente de la casa",
      items: [
        { kind: "note", text: "Sus visitas del año" },
        { kind: "months", visited: [0, 1, 3, 4, 6, 8, 9, 11] },
        { kind: "out", text: "Sr. Ramírez, esta semana estrenamos un corte especial. ¿Le guardo mesa el viernes?", time: "12:30 p. m." },
        { kind: "in", text: "¡Sí! Somos 4.", time: "1:02 p. m." },
        { kind: "result", text: "Mesa reservada, viernes 8:00 p. m." },
        { kind: "out", text: "¡Listo! Le guardamos la terraza, como le gusta.", time: "1:02 p. m." },
      ],
    },
    withUsCaption: { text: "Un mensaje con cariño, a tiempo.", strong: "Ahora es cliente de la casa." },
    summary: "Recibe una invitación a tiempo y reserva mesa para 4.",
  },
};
