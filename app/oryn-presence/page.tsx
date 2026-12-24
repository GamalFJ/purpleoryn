import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Oryn Presence | Página web, Google y asistente para su negocio",
  description: "Página web, ficha en Google y un asistente que recibe a sus visitantes, para negocios en Santo Domingo y toda República Dominicana. Agende una asesoría gratis de 20 minutos.",
  path: "/oryn-presence",
});

export default function OrynPresencePage() {
  return <ServicePage id="presence" />;
}
