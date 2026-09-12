"use client";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, site } from "../../../data/site";
import CTA from "../../../components/CTA";

function titleCase(s:string){return s.split("-").map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ")}
export function generateStaticParams(){return locations.map(x=>({slug:x.toLowerCase().replaceAll(" ","-")}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const n=locations.find(x=>x.toLowerCase().replaceAll(" ","-")===slug); if(!n)return {};
 return {title:`RO Service & RO Parts in ${n} | Aqua A2Z`,description:`Aqua A2Z offers RO products, spare parts and service support for customers in ${n}, Maharashtra, subject to availability.`};
}
export default async function Location({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const n=locations.find(x=>x.toLowerCase().replaceAll(" ","-")===slug); if(!n)notFound();
 return <><section className="pageHero"><div className="container"><span className="eyebrow">AQUA A2Z • MAHARASHTRA</span><h1>RO products & service in {titleCase(slug)}.</h1><p>Aqua A2Z is a local RO and water solutions store based in {site.city}, serving customers in and around Marathwada.</p></div></section>
 <section className="section"><div className="container split"><div><h2>What you can get</h2><p style={{color:"var(--muted)",lineHeight:1.8}}>Domestic RO, commercial RO support, RO spare parts, PP filters, water jar caps, jars and bottles. Contact us before travelling so we can confirm stock or service availability.</p></div><div className="featureList"><div className="feature"><strong>RO Parts</strong><span>Ask about compatible replacement parts.</span></div><div className="feature"><strong>RO Service</strong><span>Domestic and commercial service enquiries.</span></div><div className="feature"><strong>Water Products</strong><span>PP filters, jars, caps and bottles.</span></div><div className="feature"><strong>Local pickup</strong><span>Visit our store in Aurangabad.</span></div></div></div></section><CTA/></>;
}