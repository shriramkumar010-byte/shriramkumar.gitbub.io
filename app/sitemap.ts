import type { MetadataRoute } from "next";
import { me } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${me.site}/`, lastModified, images: [`${me.site}/assets/images/profile.webp`] },
    { url: `${me.site}${me.resume}`, lastModified },
  ];
}
