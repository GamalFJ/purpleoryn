"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BellRinging, CalendarCheck, Check, CheckCircle, Clock, PaperPlaneTilt } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

// The seven screens of the illustrative request. One invented real-estate case
// (names and times are examples, never prices), one screen per step.

const EASE = [0.16, 1, 0.3, 1] as const;

function Rise({ i = 0, className, children }: { i?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 + i * 0.22, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Bubble({ from, time, i, children }: { from: "client" | "business"; time: string; i: number; children: ReactNode }) {
  const mine = from === "business";
  return (
    <Rise i={i} className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <p className={cn("max-w-[86%] rounded-2xl px-3.5 py-2 text-sm leading-snug", mine ? "rounded-br-md bg-teal/25" : "rounded-bl-md bg-white/10")}>
        {children}
        <span className="ml-2 whitespace-nowrap text-[11px] text-plum-muted">{time}</span>
      </p>
    </Rise>
  );
}

const PANEL = "rounded-2xl border border-white/10 bg-white/[0.06]";

const ASK = "Hola, ¿todavía está disponible el apartamento de Piantini? Me gustaría verlo.";

const FIELDS = [
  ["Nombre", "María Peña"],
  ["Servicio", "Visita a un apartamento"],
  ["Detalle", "Piantini, 2 habitaciones"],
];

const BOARD = [
  { who: "María Peña", state: "Visita agendada", done: false },
  { who: "José Ramírez", state: "Cotización enviada", done: false },
  { who: "Ana Martínez", state: "Cerrado", done: true },
];

const SCREENS: { title: string; body: ReactNode }[] = [
  {
    title: "WhatsApp de su negocio",
    body: (
      <Bubble from="client" time="9:14 p. m." i={0}>
        {ASK}
      </Bubble>
    ),
  },
  {
    title: "Respuesta automática",
    body: (
      <div className="space-y-2.5">
        <Bubble from="client" time="9:14 p. m." i={0}>
          {ASK}
        </Bubble>
        <Bubble from="business" time="9:14 p. m." i={1}>
          ¡Hola! Recibimos su mensaje. Con gusto le coordino la visita. ¿Me dice su nombre?
        </Bubble>
      </div>
    ),
  },
  {
    title: "Datos capturados",
    body: (
      <dl className={cn(PANEL, "divide-y divide-white/10")}>
        {FIELDS.map(([label, value], i) => (
          <Rise key={label} i={i} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
            <dt className="text-plum-muted">{label}</dt>
            <dd className="flex items-center gap-2 text-right font-semibold">
              {value}
              <CheckCircle size={16} weight="fill" className="shrink-0 text-teal" />
            </dd>
          </Rise>
        ))}
      </dl>
    ),
  },
  {
    title: "Aviso a su equipo",
    body: (
      <div className="space-y-3">
        <Rise className={cn(PANEL, "flex items-start gap-3 p-3.5")}>
          <BellRinging size={22} weight="duotone" className="shrink-0 text-warm" />
          <p className="text-sm leading-snug">
            <span className="block font-semibold">Nueva solicitud para Carlos</span>
            <span className="text-plum-muted">María Peña quiere ver el apartamento de Piantini.</span>
          </p>
        </Rise>
        <Rise i={1} className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-plum-accent font-semibold text-plum">C</span>
          <p className="text-sm">
            <span className="font-semibold">Carlos</span> <span className="text-plum-muted">· asesor de ventas</span>
          </p>
        </Rise>
      </div>
    ),
  },
  {
    title: "Agenda",
    body: (
      <div className="space-y-3">
        <div className="grid grid-cols-6 gap-1.5 text-center text-xs">
          {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
            <span key={day} className={cn("rounded-lg py-2", day === "Sáb" ? "bg-teal font-semibold text-plum" : "bg-white/10 text-plum-muted")}>
              {day}
            </span>
          ))}
        </div>
        <Rise i={1} className={cn(PANEL, "flex items-start gap-3 p-3.5")}>
          <CalendarCheck size={22} weight="duotone" className="shrink-0 text-teal" />
          <p className="text-sm leading-snug">
            <span className="block font-semibold">Visita confirmada</span>
            <span className="text-plum-muted">Sábado, 10:00 a. m. · María y Carlos</span>
          </p>
        </Rise>
      </div>
    ),
  },
  {
    title: "Seguimiento",
    body: (
      <div className="space-y-2.5">
        <Rise className="flex items-center gap-2.5 text-sm">
          <PaperPlaneTilt size={18} weight="duotone" className="text-teal" />
          Cotización enviada el sábado
        </Rise>
        <Rise i={1} className="flex items-center gap-2.5 text-sm">
          <Clock size={18} weight="duotone" className="text-warm" />
          Sin respuesta: recordatorio el lunes
        </Rise>
        <Bubble from="business" time="10:00 a. m." i={2}>
          María, ¿pudo revisar la cotización? Con gusto le aclaro cualquier duda.
        </Bubble>
      </div>
    ),
  },
  {
    title: "Su resumen",
    body: (
      <ul className="space-y-2">
        {BOARD.map((row, i) => (
          <li key={row.who}>
            <Rise i={i} className={cn(PANEL, "flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm")}>
              <span className="font-semibold">{row.who}</span>
              <span
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                  row.done ? "bg-teal/25" : "bg-warm/25",
                )}
              >
                {row.done ? <Check size={12} weight="bold" /> : <Clock size={12} weight="bold" />}
                {row.state}
              </span>
            </Rise>
          </li>
        ))}
      </ul>
    ),
  },
];

export function FlowMock({ step }: { step: number }) {
  const screen = SCREENS[step] ?? SCREENS[0];
  return (
    <div>
      <p className="font-display text-base font-semibold sm:text-lg">{screen.title}</p>
      {/* Fixed height, so the card does not resize between steps. */}
      <motion.div
        key={step}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="mt-3 h-[12rem] overflow-hidden lg:h-[15rem]"
      >
        {screen.body}
      </motion.div>
    </div>
  );
}
