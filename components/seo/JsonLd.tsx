import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" so a value can't close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// Matches the Google Business Profile: Service-Area Business, so areaServed
// instead of a street address. GBP primary category is "Website Designer".
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phoneE164,
    email: SITE.email,
    logo: `${SITE.url}/media/logo-512.png`,
    image: `${SITE.url}/media/logo-512.png`,
    description: "Páginas web, visibilidad en Google, atención por WhatsApp y programas de clientes frecuentes para negocios en Santo Domingo.",
    knowsAbout: ["Páginas web", "SEO local", "Google Business Profile", "Atención por WhatsApp", "Fidelización de clientes"],
    areaServed: SITE.serviceAreas.map((name) => ({ "@type": "City", name })),
    founder: { "@type": "Person", name: SITE.founder },
    currenciesAccepted: "DOP",
    sameAs: [SITE.instagram],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "es-DO",
    publisher: { "@id": `${SITE.url}/#business` },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

// A managed service with no published offer: no `offers`, `price` or `priceRange`.
export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE.url}${path}`,
    serviceType: name,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: SITE.serviceAreas.map((city) => ({ "@type": "City", name: city })),
  };
}
