import type { MetadataRoute } from "next"
import { site } from "@/lib/site"
import { services } from "@/lib/data/services"
import { products } from "@/lib/data/products"
import { industries } from "@/lib/data/industries"
import { articles } from "@/lib/data/insights"
import { campaigns } from "@/lib/data/campaigns"

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority = 0.7, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  })
  return [
    page("/", 1, "weekly"),
    ...["/about-us", "/services", "/solutions", "/industries", "/our-work", "/partners", "/contact"].map((p) => page(p, 0.9)),
    page("/insights", 0.8, "weekly"),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    ...products.map((p) => page(`/solutions/${p.slug}`, 0.8)),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.7)),
    ...articles.map((a) => ({ ...page(`/insights/${a.slug}`, 0.6), lastModified: a.date })),
    ...campaigns.map((c) => page(`/get-started/${c.slug}`, 0.5)),
    page("/privacy", 0.2),
  ]
}
