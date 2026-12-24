import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Oryn Frecuente | Purple Cove Labs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Que vuelvan. Y que vuelvan otra vez.",
    subtitle: "Oryn Frecuente: tarjeta digital, reservas y mensajes que invitan a volver.",
  });
}
