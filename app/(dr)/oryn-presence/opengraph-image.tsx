import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Oryn Presence | Purple Cove Labs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Que lo encuentren, y que se enamoren.",
    subtitle: "Oryn Presence: su página web, su lugar en Google y un asistente que recibe.",
  });
}
