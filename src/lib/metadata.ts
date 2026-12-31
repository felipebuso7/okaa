import type { Metadata } from "next";
import { site } from "@/data/site";
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = new URL(path, site.url).href;
  return {
    title,
    description,
    alternates:{canonical},
    openGraph:{
      title:`${title} | ${site.name}`,
      description, url:canonical, siteName:site.name, type:"website", locale:"pt_BR",
      images:[{url:"/logo-oka-brand.png",width:1916,height:821,alt:site.name}],
    },
  };
}
