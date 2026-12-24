import {
  CheckCircle,
  CreditCard,
  Eye,
  FileText,
  Hammer,
  MonitorPlay,
  RocketLaunch,
  type Icon,
} from "@phosphor-icons/react";
import type { Tone } from "@/lib/tone";

// The seven steps and the road geometry they sit on. Source of truth for the copy is the client document "Cómo Trabajamos"
// (brand/docs/como-trabajamos): titles and step copy are kept word for word
// with that document, because it and the site have to describe the same
// process. The document and the site are both written in usted.

export interface Waypoint {
  id: string;
  /** "01".."07". */
  number: string;
  title: string;
  /** Shown on the road at rest. */
  short: string;
  /** Revealed on hover (desktop) or tap (touch). */
  detail: string;
  icon: Icon;
  tone: Tone;
}

export const STEPS: Waypoint[] = [
  {
    id: "presentacion",
    number: "01",
    title: "Presentación",
    short: "Presentación",
    detail:
      "Le mostramos ejemplos funcionando, le compartimos la presentación del servicio o coordinamos una asesoría de 20 minutos.",
    icon: MonitorPlay,
    tone: "teal",
  },
  {
    id: "eleccion-del-plan",
    number: "02",
    title: "Propuesta",
    short: "Propuesta",
    detail: "Recibe por escrito el servicio elegido, su alcance, la inversión total y el calendario de pago.",
    icon: FileText,
    tone: "teal",
  },
  {
    id: "confirmacion",
    number: "03",
    title: "Aprobación Escrita",
    short: "Aprobación",
    detail: "El proyecto queda confirmado cuando usted aprueba la propuesta por escrito.",
    icon: CheckCircle,
    tone: "amber",
  },
  {
    id: "primer-pago",
    number: "04",
    title: "Inicio y Configuración",
    short: "Inicio",
    detail: "Se realiza el pago inicial (50%) y nos envía el formulario de configuración completo.",
    icon: CreditCard,
    tone: "amber",
  },
  {
    id: "inicio-y-construccion",
    number: "05",
    title: "Inicio y Construcción",
    short: "Construcción",
    detail: "Arrancamos oficialmente y preparamos su servicio.",
    icon: Hammer,
    tone: "violet",
  },
  {
    id: "revision",
    number: "06",
    title: "Revisión",
    short: "Revisión",
    detail: "Una ronda de ajustes estéticos, luego su aprobación.",
    icon: Eye,
    tone: "violet",
  },
  {
    id: "entrega",
    number: "07",
    title: "Entrega",
    short: "Entrega",
    detail: "Su servicio empieza a trabajar y lo cuidamos cada mes.",
    icon: RocketLaunch,
    tone: "rose",
  },
];

/**
 * A road drawn in its own coordinate space. `branch` is a second path drawn
 * with the same mask system; pass `""` when a figure has no side road (the
 * grid page's measured connector has no branch, since the branch card there
 * is a distinct, unconnected element, not a road you travel).
 */
export interface Road {
  width: number;
  height: number;
  path: string;
  branch: string;
  /** Node centres in road coordinates, in WAYPOINTS order. Unused by the
   *  measured grid, which positions its cards with normal layout instead. */
  nodes: { x: number; y: number; side: "left" | "right" }[];
}
