import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Oryn Operations | Purple Cove Labs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Oryn Operations",
    subtitle: "Usted en el trabajo. Su negocio, respondiendo.",
  });
}
