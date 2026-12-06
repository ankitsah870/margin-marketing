import type { MetadataRoute } from "next";
import { audiences } from "@/content/audiences";
import { reviewTypes } from "@/content/reviewTypes";
import { siteUrl as base } from "@/lib/site";


export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/waitlist",
    "/chrome-extension",
    ...reviewTypes.map((t) => `/reviews/${t.slug}`),
    ...audiences.map((a) => `/for/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
