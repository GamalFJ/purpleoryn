import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Oryn Operations | Atención por WhatsApp, citas y seguimiento",
  description: "Un equipo digital que responde por WhatsApp, agenda y da seguimiento a sus clientes, para negocios en Santo Domingo y República Dominicana. Asesoría gratis.",
  path: "/oryn-operations",
});

export default function OrynOperationsPage() {
  return <ServicePage id="operations" />;
}
