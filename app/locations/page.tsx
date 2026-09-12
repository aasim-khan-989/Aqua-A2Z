import type { Metadata } from "next";
import Link from "next/link";
import { locations } from "../../data/site";

export const metadata: Metadata={title:"RO Service Areas in Aurangabad & Marathwada",description:"Aqua A2Z serves Aurangabad / Chhatrapati Sambhajinagar and surrounding Marathwada locations for RO products and service."};

export default function Locations(){
 return <><section className="pageHero"><div className="container"><span className="eyebrow">SERVICE AREA</span><h1>RO products & service across Aurangabad and Marathwada.</h1><p>Our strongest local focus is Aurangabad / Chhatrapati Sambhajinagar. Regional service depends on job type and availability.</p></div></section>
 <section className="section"><div className="container"><div className="locationList">{locations.map(x=><Link href={`/locations/${x.toLowerCase().replaceAll(" ","-")}`} className="locationItem" key={x}>{x} →</Link>)}</div><div className="note" style={{marginTop:25}}>For locations outside our immediate service radius, contact us first. We will confirm availability before scheduling.</div></div></section></>;
}