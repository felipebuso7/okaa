import type { MetadataRoute } from "next";
import { site } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/","/quem-somos","/frentes","/servicos","/metodo","/escola","/contato"].map(path=>({url:new URL(path,site.url).href}));
}
