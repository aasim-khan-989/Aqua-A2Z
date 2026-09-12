import type { MetadataRoute } from "next";
import { categories, services, locations, site } from "../data/site";

export default function sitemap(): MetadataRoute.Sitemap {
 const base = site.url;
 return [
  {url:base, lastModified:new Date(), changeFrequency:"weekly", priority:1},
  {url:`${base}/products`, lastModified:new Date(), changeFrequency:"weekly", priority:.9},
  {url:`${base}/services`, lastModified:new Date(), changeFrequency:"weekly", priority:.9},
  {url:`${base}/locations`, lastModified:new Date(), changeFrequency:"monthly", priority:.8},
  {url:`${base}/contact`, lastModified:new Date(), changeFrequency:"monthly", priority:.7},
  ...categories.map(x=>({url:`${base}/products/${x.slug}`,lastModified:new Date(),changeFrequency:"weekly" as const,priority:.8})),
  ...services.map(x=>({url:`${base}/services/${x.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.8})),
  ...locations.map(x=>({url:`${base}/locations/${x.toLowerCase().replaceAll(" ","-")}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.6})),
 ];
}