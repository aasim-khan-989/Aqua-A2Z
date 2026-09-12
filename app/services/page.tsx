import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Droplets, Wrench } from "lucide-react";
import { services } from "../../data/site";

export const metadata: Metadata={title:"RO Service in Aurangabad | Domestic & Commercial RO",description:"Domestic RO service, commercial RO service and RO installation in Aurangabad from Aqua A2Z."};

export default function Services(){
 return <><section className="pageHero"><div className="container"><span className="eyebrow">RO SERVICE • AURANGABAD</span><h1>RO service that starts with the actual problem.</h1><p>Domestic and commercial RO support for filter changes, maintenance, installation and troubleshooting.</p></div></section>
 <section className="section"><div className="container"><div className="serviceGrid">
 {services.map((s,i)=><div className="serviceCard" key={s.slug}><div className="icon">{i===1?<Building2/>:i===2?<Droplets/>:<Wrench/>}</div><h3>{s.title}</h3><p>{s.description}</p><ul>{s.points.map(p=><li key={p}>{p}</li>)}</ul><Link className="arrow" href={`/services/${s.slug}`}>Learn more <ArrowRight size={16}/></Link></div>)}
 </div></div></section></>;
}