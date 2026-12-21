import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { units } from "@/data/units";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...units.map((u) => `/alojamientos/${u.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
