import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "../../../data/site";
import CTA from "../../../components/CTA";

export function generateStaticParams(){return services.map(x=>({slug:x.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const s=services.find(x=>x.slug===slug); if(!s)return {};
 return {title:`${s.title} in Aurangabad | Aqua A2Z`,description:`${s.description} Aqua A2Z provides RO service in Aurangabad and surrounding Marathwada areas.`};
}
export default async function Service({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const s=services.find(x=>x.slug===slug); if(!s)notFound();
 return <><section className="pageHero"><div className="container"><span className="eyebrow">AQUA A2Z SERVICE</span><h1>{s.title}</h1><p>{s.description}</p></div></section>
 <section className="section"><div className="container split"><div><h2>How we can help</h2><p style={{color:"var(--muted)",lineHeight:1.8}}>Tell us your RO model, issue, location and—if possible—send a photo of the system or part. This helps us understand the job before the visit.</p></div><div className="featureList">{s.points.map(p=><div className="feature" key={p}><strong>{p}</strong><span>Ask Aqua A2Z about availability and service support for your requirement.</span></div>)}</div></div></section><CTA/></>;
}