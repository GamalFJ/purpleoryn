import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Purple Cove Labs | Páginas web, atención por WhatsApp y clientes que vuelven";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Que lo encuentren. Que le respondan. Que vuelvan.",
    subtitle: "Páginas web y Google, atención por WhatsApp y clientes que regresan, para negocios en República Dominicana.",
    marketBadge: "🇩🇴 República Dominicana",
  });
}
