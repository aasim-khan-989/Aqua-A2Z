import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone, Mail, Clock } from "lucide-react";
import { site } from "../../data/site";

export const metadata: Metadata={title:"Contact Aqua A2Z | RO Service & Parts in Aurangabad",description:"Contact Aqua A2Z in Aurangabad for RO parts, water products, domestic RO service and commercial RO service."};

export default function Contact(){
 const wa=`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Aqua A2Z, I need information about an RO / water product or service.")}`;
 return <><section className="pageHero"><div className="container"><span className="eyebrow">GET IN TOUCH</span><h1>Tell us what you need.</h1><p>For fastest help, WhatsApp us with your requirement and a photo/model number if you have one.</p></div></section>
 <section className="section"><div className="container contactGrid">
   <div className="contactCard"><h2>Aqua A2Z</h2><p style={{color:"var(--muted)",lineHeight:1.7}}>RO systems • RO spare parts • PP filters • water jars • bottles • domestic & commercial RO service.</p>
    <div className="contactRow"><div className="icon"><MapPin/></div><div><strong>Store location</strong><span>{site.address}</span></div></div>
    <div className="contactRow"><div className="icon"><Phone/></div><div><strong>Phone</strong><a href={`tel:${site.phone}`}><span>{site.phone}</span></a></div></div>
    <div className="contactRow"><div className="icon"><Mail/></div><div><strong>Email</strong><a href={`mailto:${site.email}`}><span>{site.email}</span></a></div></div>
    <div className="contactRow"><div className="icon"><Clock/></div><div><strong>Store hours</strong><span>Update these hours before launch.</span></div></div>
   </div>
   <div className="contactCard"><h2>Quick enquiry</h2><p className="note">This website is intentionally backend-free. Use WhatsApp, phone or email to place an enquiry.</p>
     <div className="actions" style={{marginTop:24}}><a className="btn primary" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp Aqua A2Z</a><a className="btn secondary" href={`tel:${site.phone}`}><Phone size={18}/> Call store</a></div>
     <div className="note" style={{marginTop:25}}><strong>Tip:</strong> For RO parts, send the old part photo, RO brand/model and the issue. For service, send your location and a short description of the problem.</div>
   </div>
 </div></section></>;
}