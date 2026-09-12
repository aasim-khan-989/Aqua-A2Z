import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "../../../data/site";
import CTA from "../../../components/CTA";

export function generateStaticParams(){return categories.map(x=>({slug:x.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const c=categories.find(x=>x.slug===slug); if(!c)return {};
 return {title:`${c.title} in Aurangabad | Aqua A2Z`,description:`${c.title} from Aqua A2Z in Aurangabad, Maharashtra. Enquire for availability, pricing and service.`};
}
export default async function Product({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const c=categories.find(x=>x.slug===slug); if(!c)notFound();
 return <><section className="pageHero"><div className="container"><span className="eyebrow">AQUA A2Z • AURANGABAD</span><h1>{c.title}</h1><p>{c.description} Enquire with Aqua A2Z for current stock, compatible options and pricing.</p></div></section>
 <section className="section"><div className="container split"><div><h2>What you can enquire about</h2><p style={{color:"var(--muted)",lineHeight:1.8}}>We can help you identify the right product for your RO or water setup. Share a photo, model name or the old part when contacting us.</p></div>
 <div className="featureList"><div className="feature"><strong>Availability</strong><span>Ask about current store stock and suitable alternatives.</span></div><div className="feature"><strong>Compatibility</strong><span>Get help matching the part to your RO system.</span></div><div className="feature"><strong>Replacement</strong><span>Need service along with the part? We can help with that too.</span></div><div className="feature"><strong>Local pickup</strong><span>Visit Aqua A2Z in Aurangabad for retail purchase.</span></div></div></div></section><CTA/></>;
}