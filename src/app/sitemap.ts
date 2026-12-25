import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/dzikir";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/tasbih", "/dzikir", "/doa", "/belajar", "/belajar/hijaiyah", "/belajar/lancar", "/belajar/metode", "/infaq", ...CATEGORIES.map((c) => `/dzikir/${c.id}`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
