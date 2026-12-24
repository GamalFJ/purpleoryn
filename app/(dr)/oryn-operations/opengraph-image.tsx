import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Oryn Operations | Purple Cove Labs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Su negocio contesta, aunque usted no pueda.",
    subtitle: "Oryn Operations: atención por WhatsApp, citas y seguimiento.",
  });
}
