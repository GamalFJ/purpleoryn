"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, CheckCircle, PaperPlaneTilt, WhatsappLogo } from "@phosphor-icons/react";
import { submitServiceLead, type ServiceLeadState } from "@/app/servicios/service-actions";
import { readAttribution, type Attribution } from "@/components/analytics/Attribution";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { BUSINESS_NICHE_SUGGESTIONS } from "@/lib/leads";
import { calUrl, whatsappUrl } from "@/lib/links";

export interface OrderPlan {
  id: string;
  name: string;
  forWho: string;
  features: readonly string[];
  /** Main price line, e.g. "RD$3,500 / mes" or "Precio en asesoría". */
  price: string;
  /** Short line under the price. */
  priceNote?: string;
  badge?: string;
}

interface Props {
  service: "responde" | "operations";
  serviceName: string;
  marketId: string;
  plansTitle: string;
  /** One or two plain lines under the plans title (e.g. how the price works). */
  plansIntro?: readonly string[];
  plans: readonly OrderPlan[];
  /** Small print under the plan cards (limits, extra costs). */
  smallPrint?: readonly string[];
  formTitle: string;
  formIntro: string;
  whatsappMessage: string;
  calSummary: string;
}

const fieldClass =
  "h-12 w-full rounded-[var(--radius-field)] border border-line bg-paper px-4 text-base outline-none transition-[border-color,box-shadow] focus:border-[var(--svc)] focus:shadow-[0_0_0_4px_rgb(var(--svc-glow)/0.15)] aria-[invalid=true]:border-danger";

function Field({
  name,
  label,
  optional,
  error,
  children,
}: {
  name: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = `${useId()}-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold text-ink">
        {label} {optional && <span className="font-normal text-muted">(opcional)</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined })}
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServiceOrderSection({
  service,
  serviceName,
  marketId,
  plansTitle,
  plansIntro,
  plans,
  smallPrint,
  formTitle,
  formIntro,
  whatsappMessage,
  calSummary,
}: Props) {
  const [plan, setPlan] = useState<string>("");
  const [consent, setConsent] = useState(false);
  const [state, formAction, pending] = useActionState<ServiceLeadState, FormData>(submitServiceLead, { status: "idle" });
  const [attribution, setAttribution] = useState<Attribution | null>(null);
  const startedAt = useRef<number>(0);
  const formId = `solicitar-${service}`;

  useEffect(() => {
    startedAt.current = Date.now();
    setAttribution(readAttribution());
  }, []);

  useEffect(() => {
    if (state.status === "success") track("form_submitted", { form: `${service}_form`, plan: plan || undefined });
  }, [state, service, plan]);

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  function choose(id: string) {
    setPlan(id);
    document.getElementById(formId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      {/* ── Plans ─────────────────────────────────────────────────────────── */}
      <section id="planes" aria-labelledby={`${service}-planes`} className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
        <h2 id={`${service}-planes`} className="max-w-[24ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          {plansTitle}
        </h2>
        {plansIntro && plansIntro.length > 0 && (
          <div className="mt-4 max-w-[62ch] space-y-2 text-base leading-relaxed text-body sm:text-lg">
            {plansIntro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        )}

        <div className={cn("mt-10 grid gap-5 lg:items-end", plans.length === 2 ? "lg:grid-cols-2 lg:gap-6" : "lg:grid-cols-3")}>
          {plans.map((p, i) => {
            const featured = Boolean(p.badge);
            const head = p.features.slice(0, 4);
            const rest = p.features.slice(4);
            const picked = plan === p.id;
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border bg-surface p-6 sm:p-7",
                  featured
                    ? "border-[var(--svc)] shadow-[0_30px_70px_-34px_rgb(var(--svc-glow)/0.75)] lg:min-h-[34rem]"
                    : "border-line hover:border-[var(--svc)]/50 hover:shadow-[0_24px_54px_-34px_rgb(var(--svc-glow)/0.6)]",
                  picked && "ring-2 ring-[var(--svc)] ring-offset-2 ring-offset-paper",
                )}
              >
                <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[var(--svc)] to-[var(--svc-2)]", !featured && "opacity-60")} />
                {p.badge && (
                  <span className="absolute right-5 top-5 rounded-full bg-[var(--svc-soft)] px-3 py-1 text-xs font-semibold text-[var(--svc-ink)]">
                    {p.badge}
                  </span>
                )}
                <h3 className="font-display text-2xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{p.forWho}</p>

                <p className="mt-5 font-display text-2xl font-semibold text-[var(--svc-ink)]">{p.price}</p>
                {p.priceNote && <p className="mt-1 text-sm text-muted">{p.priceNote}</p>}

                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-body">
                  {head.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <CheckCircle size={19} weight="duotone" className="mt-0.5 shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {rest.length > 0 && (
                  <details className="mt-3 text-[15px] text-body">
                    <summary className="cursor-pointer select-none font-medium text-[var(--svc-ink)] hover:underline">
                      Ver todo lo que incluye
                    </summary>
                    <ul className="mt-3 space-y-2.5 leading-relaxed">
                      {rest.map((f) => (
                        <li key={f} className="flex gap-2.5">
                          <CheckCircle size={19} weight="duotone" className="mt-0.5 shrink-0 text-[var(--svc-ink)]" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => choose(p.id)}
                    className={buttonClass(featured ? "svc" : "svcOutline", "md", "w-full")}
                  >
                    {picked ? "Plan elegido" : "Quiero este plan"}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {smallPrint && smallPrint.length > 0 && (
          <div className="mt-7 max-w-[80ch] space-y-2 text-[13px] leading-relaxed text-muted">
            {smallPrint.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        )}
      </section>

      {/* ── Form ──────────────────────────────────────────────────────────── */}
      <section id={formId} aria-labelledby={`${formId}-titulo`} className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
        <div className="relative isolate overflow-hidden rounded-[28px] border border-[var(--svc)]/25 bg-[var(--svc-soft)]/60 p-5 sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[var(--svc)]/20 blur-3xl" />
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white shadow-[0_14px_30px_-14px_rgb(var(--svc-glow)/0.9)]">
                <PaperPlaneTilt size={28} weight="duotone" aria-hidden="true" />
              </span>
              <h2 id={`${formId}-titulo`} className="mt-5 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {formTitle}
              </h2>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-body sm:text-lg">{formIntro}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <TrackedLink
                  href={whatsappUrl(whatsappMessage)}
                  event="whatsapp_click"
                  market={marketId}
                  location={`${service}_form`}
                  className={buttonClass("svcOutline", "md", "w-full sm:w-auto")}
                >
                  <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                  Escribir por WhatsApp
                </TrackedLink>
                <TrackedLink
                  href={calUrl(null, calSummary)}
                  event="cal_click"
                  location={`${service}_form`}
                  className={buttonClass("svcOutline", "md", "w-full sm:w-auto")}
                >
                  <CalendarCheck size={20} weight="duotone" aria-hidden="true" />
                  Agendar asesoría
                </TrackedLink>
              </div>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                {state.status === "success" ? (
                  <motion.div
                    key="ok"
                    role="status"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex h-full min-h-[22rem] flex-col items-start justify-center rounded-[var(--radius-panel)] border border-[var(--svc)]/30 bg-surface p-7 sm:p-10"
                  >
                    <motion.svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                      <motion.circle cx="32" cy="32" r="28" stroke="var(--svc)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
                      <motion.path d="M20 33l8 8 16-17" stroke="var(--svc)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5, ease: EASE }} />
                    </motion.svg>
                    <h3 className="mt-5 text-2xl font-semibold text-ink">Recibimos su solicitud</h3>
                    <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-body">
                      Le escribiremos por WhatsApp para explicarle {state.planName ? `el plan ${state.planName}` : serviceName} y resolver sus dudas. Si prefiere adelantar, agende una asesoría ahora.
                    </p>
                    <TrackedLink
                      href={calUrl(null, calSummary)}
                      event="cal_click"
                      location={`${service}_form_success`}
                      className={buttonClass("svc", "lg", "mt-7")}
                    >
                      Agendar asesoría
                    </TrackedLink>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    // Submitted manually so React doesn't reset the fields when
                    // the server returns validation errors.
                    onSubmit={(e) => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      fd.set("started_at", String(startedAt.current));
                      startTransition(() => formAction(fd));
                    }}
                    noValidate
                    className="relative rounded-[var(--radius-panel)] border border-line bg-surface p-5 shadow-[0_28px_60px_-40px_rgb(var(--svc-glow)/0.55)] sm:p-8"
                  >
                    <input type="hidden" name="service" value={service} />
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        ¿Qué plan le interesa? <span className="font-normal text-muted">(opcional)</span>
                      </legend>
                      <div className={cn("mt-3 grid gap-2", plans.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
                        {plans.map((p) => (
                          <label
                            key={p.id}
                            className={cn(
                              "flex cursor-pointer flex-col rounded-[var(--radius-field)] border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--svc)]",
                              plan === p.id ? "border-[var(--svc)] bg-[var(--svc-soft)]" : "border-line hover:border-[var(--svc)]/60",
                            )}
                          >
                            <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} className="sr-only" />
                            <span className="font-medium text-ink">{p.name}</span>
                            <span className="mt-1 text-xs text-muted">{p.price}</span>
                          </label>
                        ))}
                      </div>
                      {plan && (
                        <button type="button" onClick={() => setPlan("")} className="mt-2 cursor-pointer text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                          Quitar selección
                        </button>
                      )}
                    </fieldset>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field name="name" label="Nombre y apellido" error={errors.name}>
                        {(p) => <input {...p} name="name" autoComplete="name" required className={fieldClass} />}
                      </Field>
                      <Field name="whatsapp" label="WhatsApp" error={errors.whatsapp}>
                        {(p) => <input {...p} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="809-555-1234" required className={fieldClass} />}
                      </Field>
                      <Field name="business" label="Nombre del negocio" error={errors.business}>
                        {(p) => <input {...p} name="business" autoComplete="organization" required className={fieldClass} />}
                      </Field>
                      <Field name="businessNiche" label="Tipo de negocio" optional>
                        {(p) => (
                          <>
                            <input {...p} name="businessNiche" list={`${service}-rubros`} autoComplete="off" className={fieldClass} />
                            <datalist id={`${service}-rubros`}>
                              {BUSINESS_NICHE_SUGGESTIONS.map((n) => (
                                <option key={n} value={n} />
                              ))}
                            </datalist>
                          </>
                        )}
                      </Field>
                      <div className="sm:col-span-2">
                        <Field name="email" label="Correo" optional error={errors.email}>
                          {(p) => <input {...p} name="email" type="email" autoComplete="email" className={fieldClass} />}
                        </Field>
                      </div>
                      <div className="sm:col-span-2">
                        <Field name="message" label="¿Algo que debamos saber?" optional>
                          {(p) => <textarea {...p} name="message" rows={3} className={cn(fieldClass, "h-auto resize-y py-3")} />}
                        </Field>
                      </div>
                    </div>

                    {/* Honeypot: hidden from people, filled by bots. */}
                    <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                      <label>
                        No llenar
                        <input name="company_website" tabIndex={-1} autoComplete="off" />
                      </label>
                    </div>
                    <input type="hidden" name="utm_source" value={attribution?.utm_source ?? ""} />
                    <input type="hidden" name="landing_page" value={attribution?.landing_page ?? ""} />
                    <input type="hidden" name="referrer" value={attribution?.referrer ?? ""} />

                    <label className="mt-6 flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--svc)]"
                      />
                      <span className="text-[15px] leading-relaxed text-ink">Acepto que me contacten por WhatsApp para explicarme el servicio.</span>
                    </label>
                    {errors.consent && <p className="mt-2 text-sm text-danger">{errors.consent}</p>}

                    {state.status === "error" && (
                      <p role="alert" className="mt-5 rounded-[var(--radius-field)] bg-danger/10 px-4 py-3 text-[15px] text-danger">
                        {state.message}
                      </p>
                    )}

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-muted">
                        Al enviar acepta nuestra{" "}
                        <Link href="/privacidad" className="underline underline-offset-2 hover:text-ink">
                          política de privacidad
                        </Link>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={pending || !consent}
                        className={buttonClass("svc", "lg", "shrink-0")}
                      >
                        {pending ? "Enviando..." : "Enviar solicitud"}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
