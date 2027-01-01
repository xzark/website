// app/sitemap.ts
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const rotas = [""];
  return rotas.map((rota) => ({ url: `${siteConfig.url}${rota}` }));
}