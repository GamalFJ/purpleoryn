import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Servicios | Purple Cove Labs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Tres servicios independientes",
    subtitle: "Oryn Presence, Oryn Operations y Oryn Frecuente: elija el que necesita su negocio.",
  });
}
