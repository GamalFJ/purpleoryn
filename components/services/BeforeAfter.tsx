import { Phone } from "@/components/scenes/Phone";
import { SCENES } from "@/lib/scenes";
import type { ServiceId } from "@/lib/services";

// "Hoy / Con Oryn X": the same moment, twice.
export function BeforeAfter({ service, serviceName }: { service: ServiceId; serviceName: string }) {
  const scene = SCENES[service];
  const sides = [
    { label: "Hoy", phone: scene.today, caption: scene.todayCaption, muted: true },
    { label: `Con ${serviceName}`, phone: scene.withUs, caption: scene.withUsCaption, muted: false },
  ];
  return (
    <section aria-labelledby="antes-despues" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 md:pt-28">
      <h2 id="antes-despues" className="max-w-[24ch] text-3xl font-semibold leading-tight text-ink sm:text-4xl">
        {scene.heading}
      </h2>
      <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-body">{scene.intro}</p>
      <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-8">
        {sides.map((s) => (
          <figure key={s.label} className="flex flex-col">
            <h3 className={`mb-4 text-center text-xl font-semibold ${s.muted ? "text-muted" : "text-[var(--svc-ink)]"}`}>{s.label}</h3>
            <Phone scene={s.phone} muted={s.muted} />
            <figcaption className="mx-auto mt-5 max-w-[34ch] text-center text-base leading-relaxed text-body">
              {s.caption.text} <strong className="font-semibold text-ink">{s.caption.strong}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted">Conversación de ejemplo.</p>
    </section>
  );
}
