import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const STEPS = [
  { title: "Conversamos", text: "20 minutos para conocer su negocio." },
  { title: "Lo preparamos", text: "Con su información, su estilo y su marca." },
  { title: "Empieza a trabajar", text: "Nosotros lo cuidamos cada mes." },
];

export function ThreeSteps() {
  return (
    <section aria-labelledby="pasos-titulo" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 md:pt-32">
      <h2 id="pasos-titulo" className="text-3xl font-semibold sm:text-4xl">
        Así empezamos
      </h2>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="border-t-2 border-accent/30 pt-5">
            <span className="tabular font-display text-lg font-semibold text-accent">{i + 1}</span>
            <h3 className="mt-2 text-xl font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-body">{s.text}</p>
          </li>
        ))}
      </ol>
      <Link href="/como-trabajamos" className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-accent underline-offset-4 hover:underline">
        Cómo trabajamos
        <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </Link>
    </section>
  );
}
