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

// The seven steps and the road geometry they sit on. The client document
// "Cómo Trabajamos" (brand/docs/como-trabajamos) has to describe the same
// process. It is unpublished and waiting for its rewrite; steps 4 and 5 were
// renamed here first (D33), so bring these titles over when it is rewritten.

export interface Waypoint {
  id: string;
  title: string;
  detail: string;
  icon: Icon;
  tone: Tone;
}

export const STEPS: Waypoint[] = [
  {
    id: "presentacion",
    title: "Presentación",
    detail:
      "Le mostramos ejemplos funcionando, le compartimos la presentación del servicio o coordinamos una asesoría de 20 minutos.",
    icon: MonitorPlay,
    tone: "teal",
  },
  {
    id: "eleccion-del-plan",
    title: "Propuesta",
    detail: "Recibe por escrito el servicio elegido, su alcance, la inversión total y el calendario de pago.",
    icon: FileText,
    tone: "teal",
  },
  {
    id: "confirmacion",
    title: "Aprobación Escrita",
    detail: "El proyecto queda confirmado cuando usted aprueba la propuesta por escrito.",
    icon: CheckCircle,
    tone: "amber",
  },
  {
    id: "primer-pago",
    title: "Pago inicial y configuración",
    detail: "Se realiza el pago inicial (50%) y nos envía el formulario de configuración completo.",
    icon: CreditCard,
    tone: "amber",
  },
  {
    id: "inicio-y-construccion",
    title: "Construcción",
    detail: "Arrancamos oficialmente y preparamos su servicio.",
    icon: Hammer,
    tone: "violet",
  },
  {
    id: "revision",
    title: "Revisión",
    detail: "Una ronda de ajustes estéticos, luego su aprobación.",
    icon: Eye,
    tone: "violet",
  },
  {
    id: "entrega",
    title: "Entrega",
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
}
