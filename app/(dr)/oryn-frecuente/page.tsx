import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Oryn Frecuente | Que sus clientes vuelvan (próximamente)",
  description: "Tarjeta digital, reservas por WhatsApp y mensajes que invitan a volver, para negocios en República Dominicana. Próximamente: sea de los primeros.",
  path: "/oryn-frecuente",
});

export default function OrynFrecuentePage() {
  return <ServicePage id="frecuente" />;
}
