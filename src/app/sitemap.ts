import type { MetadataRoute } from "next";
import { company } from "@/lib/site";
import { getAllTours } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tours = await getAllTours();
  const staticRoutes = [
    "", "/tours", "/gallery", "/testimonials", "/about", "/faqs", "/contact", "/cart", "/checkout", "/privacy-policy", "/terms",
  ].map((route) => ({
    url: `${company.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/tours" ? 0.95 : 0.8,
  }));

  const tourRoutes = tours.map((tour) => ({
    url: `${company.url}/tours/${tour.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...tourRoutes];
}
