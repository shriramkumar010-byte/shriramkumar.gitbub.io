import type { MetadataRoute } from "next";
import { me } from "@/lib/data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${me.name}, Full-Stack Developer`,
    short_name: me.name,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [192, 512].map((s) => ({ src: `/icons/${s}.png`, sizes: `${s}x${s}`, type: "image/png" })),
  };
}
