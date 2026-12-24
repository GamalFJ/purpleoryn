import { ChatCircleDots } from "@phosphor-icons/react/dist/ssr";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { IconTile } from "@/components/ui/IconTile";
import { Accordion } from "@/components/ui/Accordion";
import { homeFaq } from "@/lib/faq";
import type { Service } from "@/lib/services";

export function Faq({ services }: { services: readonly Service[] }) {
  const items = homeFaq(services);
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 md:pt-32">
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <div className="md:sticky md:top-24">
            <IconTile icon={ChatCircleDots} tone="amber" size="lg" className="animate-float" />
            <h2 id="preguntas-titulo" className="mt-5 text-3xl font-semibold sm:text-4xl">
              Preguntas frecuentes
            </h2>
          </div>
        </div>
        <Accordion items={items.map(({ id, q, a }) => ({ id, title: q, content: <p>{a}</p> }))} />
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
