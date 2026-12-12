import { renderOg } from "@/app/lib/og";

export const dynamic = "force-static";
export const alt = "Jigar Suthar — Backend Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg();
}
