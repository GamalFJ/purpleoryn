"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarCheck, PaperPlaneTilt, WhatsappLogo } from "@phosphor-icons/react";
import { submitServiceLead, type ServiceLeadState } from "@/app/(dr)/servicios/service-actions";
import { readAttribution, type Attribution } from "@/components/analytics/Attribution";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { LEAD_FLAG, track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { PRICE_TEXT } from "@/lib/faq";
import { MESSAGES_PER_DAY, START_WHEN } from "@/lib/lead-questions";
import { BUSINESS_NICHE_SUGGESTIONS } from "@/lib/leads";
import { calUrl, whatsappUrl } from "@/lib/links";
import { whatsappMessage, type ServiceId } from "@/lib/services";
import { CTA } from "@/lib/site";

const fieldClass =
  "h-12 w-full rounded-[var(--radius-field)] border border-line bg-paper px-4 text-base outline-none transition-[border-color,box-shadow] focus:border-[var(--svc)] focus:shadow-[0_0_0_4px_rgb(var(--svc-glow)/0.15)] aria-[invalid=true]:border-danger";

type ControlProps = { id: string; "aria-invalid": boolean; "aria-describedby"?: string };

function Field({
  label,
  optional,
  error,
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = useId();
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

function Choices({ name, legend, options, error }: { name: string; legend: string; options: readonly string[]; error?: string }) {
  return (
    <fieldset className="sm:col-span-2" aria-invalid={Boolean(error)}>
      <legend className="text-[15px] font-semibold text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 text-[15px] text-ink transition-colors hover:border-[var(--svc)]/60 has-[:checked]:border-[var(--svc)] has-[:checked]:bg-[var(--svc-soft)] has-[:checked]:font-semibold has-[:checked]:text-[var(--svc-ink)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--svc)]"
          >
            <input type="radio" name={name} value={o} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}

/** One form for the three services. `earlyList` is the "Próximamente" state. */
export function ServiceLeadForm({
  service,
  serviceName,
  earlyList,
  marketId,
}: {
  service: ServiceId;
  serviceName: string;
  earlyList: boolean;
  marketId: string;
}) {
  const router = useRouter();
  const [consent, setConsent] = useState(false);
  const [state, formAction, pending] = useActionState<ServiceLeadState, FormData>(submitServiceLead, { status: "idle" });
  const [attribution, setAttribution] = useState<Attribution | null>(null);
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
    setAttribution(readAttribution());
  }, []);

  useEffect(() => {
    if (state.status !== "success") return;
    track("form_submitted", { form: state.earlyList ? "waitlist" : "consultation", service: state.service });
    try {
      sessionStorage.setItem(LEAD_FLAG, "1");
    } catch {
      // Storage blocked: the conversion event is best-effort.
    }
    // Only the service travels in the URL, never personal details.
    router.push(`/gracias?servicio=${state.service}${state.earlyList ? "&origen=lista" : ""}`);
  }, [state, router]);

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const submit = earlyList ? "Quiero ser de los primeros" : "Quiero mi asesoría";

  return (
    <section id="solicitar" aria-labelledby="solicitar-titulo" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 sm:px-6 md:pt-28">
      {/* Old links pointed here. */}
      <span id="lista-de-espera" className="block scroll-mt-24" />
      <div className="relative isolate overflow-hidden rounded-[28px] border border-[var(--svc)]/25 bg-[var(--svc-soft)]/60 p-5 sm:p-10 lg:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[var(--svc)]/20 blur-3xl" />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-[var(--svc)] to-[var(--svc-2)] text-white shadow-[0_14px_30px_-14px_rgb(var(--svc-glow)/0.9)]">
              <PaperPlaneTilt size={28} weight="duotone" aria-hidden="true" />
            </span>
            <h2 id="solicitar-titulo" className="mt-5 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {earlyList ? "Sea de los primeros" : "Conversemos sobre su negocio"}
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-body sm:text-lg">
              {earlyList
                ? `${serviceName} está en preparación. Déjenos sus datos y le escribimos primero a usted cuando abra.`
                : "Déjenos sus datos y elija después el día y la hora. Son 20 minutos, sin costo ni compromiso."}
            </p>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-body">{PRICE_TEXT}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <TrackedLink
                href={whatsappUrl(whatsappMessage(service))}
                event="whatsapp_click"
                market={marketId}
                service={service}
                location={`${service}_form`}
                className={buttonClass("svcOutline", "md", "w-full sm:w-auto")}
              >
                <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                {CTA.whatsapp}
              </TrackedLink>
              {!earlyList && (
                <TrackedLink
                  href={calUrl(service)}
                  event="cal_click"
                  service={service}
                  location={`${service}_form`}
                  className={buttonClass("svcOutline", "md", "w-full sm:w-auto")}
                >
                  <CalendarCheck size={20} weight="duotone" aria-hidden="true" />
                  {CTA.call}
                </TrackedLink>
              )}
            </div>
          </div>

          <form
            // Submitted manually so React doesn't reset the fields when the
            // server returns validation errors.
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
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nombre y apellido" error={errors.name}>
                {(p) => <input {...p} name="name" autoComplete="name" required className={fieldClass} />}
              </Field>
              <Field label="WhatsApp" error={errors.whatsapp}>
                {(p) => <input {...p} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="809-555-1234" required className={fieldClass} />}
              </Field>
              <Field label="Nombre del negocio" error={errors.business}>
                {(p) => <input {...p} name="business" autoComplete="organization" required className={fieldClass} />}
              </Field>
              <Field label="Tipo de negocio" error={errors.businessType}>
                {(p) => (
                  <>
                    <input {...p} name="businessType" list={`${service}-rubros`} autoComplete="off" required className={fieldClass} />
                    <datalist id={`${service}-rubros`}>
                      {BUSINESS_NICHE_SUGGESTIONS.map((n) => (
                        <option key={n} value={n} />
                      ))}
                    </datalist>
                  </>
                )}
              </Field>
              <Choices name="messagesPerDay" legend="¿Cuántas personas le escriben en un día normal?" options={MESSAGES_PER_DAY} error={errors.messagesPerDay} />
              {!earlyList && <Choices name="startWhen" legend="¿Cuándo le gustaría empezar?" options={START_WHEN} error={errors.startWhen} />}
              <div className="sm:col-span-2">
                <Field label="Correo" optional error={errors.email}>
                  {(p) => <input {...p} name="email" type="email" autoComplete="email" className={fieldClass} />}
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="¿Algo que debamos saber?" optional>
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
            <input type="hidden" name="utm_medium" value={attribution?.utm_medium ?? ""} />
            <input type="hidden" name="utm_campaign" value={attribution?.utm_campaign ?? ""} />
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
              <span className="text-[15px] leading-relaxed text-ink">Acepto que me escriban por WhatsApp sobre este servicio.</span>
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
              <button type="submit" disabled={pending || !consent || state.status === "success"} className={buttonClass("svc", "lg", "shrink-0")}>
                {pending ? "Enviando..." : submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
