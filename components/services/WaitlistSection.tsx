"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BellRinging, WhatsappLogo } from "@phosphor-icons/react";
import { submitWaitlist, type WaitlistState } from "@/app/servicios/service-actions";
import { readAttribution, type Attribution } from "@/components/analytics/Attribution";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/links";
import { ORYN_FRECUENTE, WAITLIST_BUSINESS_TYPES } from "@/lib/oryn-frecuente";

const fieldClass =
  "h-12 w-full rounded-[var(--radius-field)] border border-line bg-paper px-4 text-base outline-none transition-[border-color,box-shadow] focus:border-[var(--svc)] focus:shadow-[0_0_0_4px_rgb(var(--svc-glow)/0.15)] aria-[invalid=true]:border-danger";

const EASE = [0.16, 1, 0.3, 1] as const;

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = `${useId()}-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold text-ink">
        {label}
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

// Oryn Frecuente is not on sale: this form replaces the plan section. It writes
// to market_leads (source "oryn-frecuente-waitlist") and pings Telegram.
export function WaitlistSection({ marketId }: { marketId: string }) {
  const W = ORYN_FRECUENTE.waitlist;
  const [consent, setConsent] = useState(false);
  const [state, formAction, pending] = useActionState<WaitlistState, FormData>(submitWaitlist, { status: "idle" });
  const [attribution, setAttribution] = useState<Attribution | null>(null);
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
    setAttribution(readAttribution());
  }, []);

  useEffect(() => {
    if (state.status === "success") track("form_submitted", { form: "oryn-frecuente-waitlist" });
  }, [state]);

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  return (
    <section id="lista-de-espera" aria-labelledby="lista-de-espera-titulo" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 sm:px-6 md:pt-28">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-[var(--svc)]/25 bg-[var(--svc-soft)]/60 p-5 sm:p-10 lg:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[var(--svc)]/20 blur-3xl" />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white shadow-[0_14px_30px_-14px_rgb(var(--svc-glow)/0.9)]">
              <BellRinging size={28} weight="duotone" aria-hidden="true" />
            </span>
            <h2 id="lista-de-espera-titulo" className="mt-5 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {W.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-body sm:text-lg">{W.intro}</p>
            <div className="mt-7">
              <TrackedLink
                href={whatsappUrl(ORYN_FRECUENTE.whatsappMessage)}
                event="whatsapp_click"
                market={marketId}
                location="oryn_frecuente_waitlist"
                className={buttonClass("svcOutline", "md", "w-full sm:w-auto")}
              >
                <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                Escribir por WhatsApp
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
                  className="flex h-full min-h-[20rem] flex-col items-start justify-center rounded-[var(--radius-panel)] border border-[var(--svc)]/30 bg-surface p-7 sm:p-10"
                >
                  <motion.svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <motion.circle cx="32" cy="32" r="28" stroke="var(--svc)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }} />
                    <motion.path d="M20 33l8 8 16-17" stroke="var(--svc)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5, ease: EASE }} />
                  </motion.svg>
                  <h3 className="mt-5 text-2xl font-semibold text-ink">{W.successTitle}</h3>
                  <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-body">{W.successText}</p>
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
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field name="name" label="Nombre y apellido" error={errors.name}>
                      {(p) => <input {...p} name="name" autoComplete="name" required className={fieldClass} />}
                    </Field>
                    <Field name="business" label="Nombre del negocio" error={errors.business}>
                      {(p) => <input {...p} name="business" autoComplete="organization" required className={fieldClass} />}
                    </Field>
                    <Field name="whatsapp" label="WhatsApp" error={errors.whatsapp}>
                      {(p) => <input {...p} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="809-555-1234" required className={fieldClass} />}
                    </Field>
                    <Field name="businessType" label="Tipo de negocio" error={errors.businessType}>
                      {(p) => (
                        <select {...p} name="businessType" defaultValue="" required className={cn(fieldClass, "cursor-pointer")}>
                          <option value="" disabled>
                            Elija una opción
                          </option>
                          {WAITLIST_BUSINESS_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      )}
                    </Field>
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

                  <label className="mt-6 flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--svc)]"
                    />
                    <span className="text-[15px] leading-relaxed text-ink">{W.consent}</span>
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
                    <button type="submit" disabled={pending || !consent} className={buttonClass("svc", "lg", "shrink-0")}>
                      {pending ? "Enviando..." : W.submit}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
