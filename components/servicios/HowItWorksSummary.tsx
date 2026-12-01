import Link from "next/link";
import { CheckCircle, Coins, Handshake, Wrench } from "@phosphor-icons/react/dist/ssr";
import { IconTile } from "@/components/ui/IconTile";

export function HowItWorksSummary() {
  return (
    <section aria-labelledby="resumen-practico-titulo" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-24">
      <div className="max-w-2xl">
        <h2 id="resumen-practico-titulo" className="text-2xl xs:text-3xl font-semibold text-ink sm:text-4xl">
          En palabras simples: cómo funciona y qué necesita usted
        </h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Sin tecnicismos. Esto es lo que hacemos por su negocio, lo que necesitamos de usted y lo que es opcional.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <article className="rounded-[var(--radius-panel)] border border-line bg-surface p-6">
          <IconTile icon={Wrench} tone="violet" />
          <h3 className="mt-4 text-lg font-semibold text-ink">Cómo funciona</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-body">
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>Evaluamos su negocio en una asesoría de 20 minutos para confirmar qué plan le conviene.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>Construimos su página, optimizamos su ficha en Google y preparamos su asistente.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>Las consultas llegan organizadas a su WhatsApp o calendario para que usted cierre la venta.</span>
            </li>
          </ul>
        </article>

        <article className="rounded-[var(--radius-panel)] border border-line bg-surface p-6">
          <IconTile icon={Handshake} tone="teal" />
          <h3 className="mt-4 text-lg font-semibold text-ink">Qué necesita hacer usted</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-body">
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-teal-ink" aria-hidden="true" />
              <span>Completar un formulario breve con sus servicios, horarios, precios base y zona de trabajo.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-teal-ink" aria-hidden="true" />
              <span>Compartir fotos reales de su negocio o equipo (si no tiene, le orientamos qué usar).</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-teal-ink" aria-hidden="true" />
              <span>Aprobar la versión final antes de publicar y responder los clientes que lleguen a su WhatsApp.</span>
            </li>
          </ul>
        </article>

        <article className="rounded-[var(--radius-panel)] border border-line bg-surface p-6">
          <IconTile icon={Coins} tone="amber" />
          <h3 className="mt-4 text-lg font-semibold text-ink">Qué es opcional o cuesta aparte</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-body">
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-warm-ink" aria-hidden="true" />
              <span>Conversaciones adicionales del asistente si supera el límite mensual incluido en su plan.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-warm-ink" aria-hidden="true" />
              <span>El módulo opcional de Agente de Voz IA para contestar llamadas.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-warm-ink" aria-hidden="true" />
              <span>
                Si ya tiene web y solo necesita atención a mensajes, vea{" "}
                <Link href="/oryn-responde" className="font-semibold text-accent hover:underline">
                  Oryn Responde
                </Link>
                .
              </span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
