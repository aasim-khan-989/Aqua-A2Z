"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, Droplets, Filter, Settings2, ShieldCheck, Store, Truck, Wrench, Package } from "lucide-react";
import CTA from "../components/CTA";
import Catalogue from "../components/Catalogue";
import { categories, locations } from "../data/site";
import { useLanguage } from "../components/LanguageProvider";

const heroSlides = [
  { src: "/images/hero-service.jpg", alt: "Aqua A2Z technician servicing an RO water purifier" },
  { src: "/images/hero-showroom.jpg", alt: "Aqua A2Z showroom with RO water purifiers, filters and spares" },
];

const icons: Record<string, React.ReactNode> = {
  Droplets:<Droplets/>, Building2:<Building2/>, Settings2:<Settings2/>, Filter:<Filter/>, Package:<Package/>
};

export default function Home() {
  const {t} = useLanguage();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 4500);
    return () => window.clearInterval(id);
  }, []);

  return <>
    <section className="hero">
      <div className="container heroGrid">
        <div>
          <span className="eyebrow">{t("heroKicker")}</span>
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroText")}</p>
          <div className="actions">
            <Link className="btn primary" href="/products">{t("explore")} <ArrowRight size={17}/></Link>
            <Link className="btn secondary" href="/services"><Wrench size={17}/> {t("service")}</Link>
          </div>
        </div>
        <div className="heroVisual" aria-label="Aqua A2Z RO water purifiers, filters and spares">
          <div className="heroImageCard heroSlider">
            {heroSlides.map((s, i) => (
              <img key={s.src} src={s.src} alt={s.alt} className={i === slide ? "slide active" : "slide"} />
            ))}
            <div className="slideDots" role="tablist" aria-label="Hero images">
              {heroSlides.map((s, i) => (
                <button key={s.src} role="tab" aria-selected={i === slide} aria-label={`Show image ${i + 1}`}
                  className={i === slide ? "dot active" : "dot"} onClick={() => setSlide(i)} />
              ))}
            </div>
          </div>
          <div className="bubble b1">RO PARTS + SERVICE</div>
          <div className="bubble b2">AURANGABAD • MARATHWADA</div>
          <div className="bubble b3">WATER SOLUTIONS</div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="sectionHead">
          <span className="eyebrow">PRODUCTS</span>
          <h2>{t("categories")}</h2>
          <p>{t("categoriesText")}</p>
        </div>
        <div className="cardGrid">
          {categories.map(c => <Link href={`/products/${c.slug}`} className="card" key={c.slug}>
            <div className="icon">{icons[c.icon]}</div><h3>{c.title}</h3><p>{c.description}</p><div className="arrow"><ArrowRight size={18}/></div>
          </Link>)}
        </div>
      </div>
    </section>

    <Catalogue/>

    <section className="section sectionPale">
      <div className="container split">
        <div>
          <span className="eyebrow">LOCAL + ONLINE</span>
          <h2 className="bigStatement">{t("local")}</h2>
          <p style={{color:"var(--muted)",lineHeight:1.7}}>{t("localText")}</p>
          <Link className="btn primary" href="/contact" style={{marginTop:18}}>Contact Aqua A2Z <ArrowRight size={17}/></Link>
        </div>
        <div className="featureList">
          <div className="feature"><div className="icon"><Store/></div><strong>Retail store</strong><span>Buy common RO parts and water supplies locally in Aurangabad.</span></div>
          <div className="feature"><div className="icon"><Wrench/></div><strong>Service support</strong><span>Domestic and commercial RO service for practical water-system needs.</span></div>
          <div className="feature"><div className="icon"><ShieldCheck/></div><strong>Right-fit guidance</strong><span>Get help identifying the correct filter, part or replacement.</span></div>
          <div className="feature"><div className="icon"><Truck/></div><strong>Regional reach</strong><span>Serving Aurangabad first, with Marathwada-focused availability.</span></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="sectionHead">
          <span className="eyebrow">SERVICE</span><h2>{t("servicesTitle")}</h2><p>{t("serviceText")}</p>
        </div>
        <div className="serviceGrid">
          <div className="serviceCard"><div className="icon"><Wrench/></div><h3>Domestic RO Service</h3><p>Cleaning, filter replacement, leakage fixes and maintenance for home RO systems.</p><Link href="/services/domestic-ro-service" className="arrow">View service →</Link></div>
          <div className="serviceCard"><div className="icon"><Building2/></div><h3>Commercial RO Service</h3><p>Service and troubleshooting support for shops, offices and other commercial setups.</p><Link href="/services/commercial-ro-service" className="arrow">View service →</Link></div>
          <div className="serviceCard"><div className="icon"><Droplets/></div><h3>RO Installation</h3><p>New installation and replacement support for domestic and commercial water systems.</p><Link href="/services/ro-installation" className="arrow">View service →</Link></div>
        </div>
      </div>
    </section>

    <section className="section sectionPale">
      <div className="container">
        <div className="sectionHead"><span className="eyebrow">LOCAL SEO</span><h2>{t("areas")}</h2><p>{t("areasText")}</p></div>
        <div className="areaGrid">{locations.map(x => <Link href={`/locations/${x.toLowerCase().replaceAll(" ","-")}`} className="areaTag" key={x}>{x}</Link>)}</div>
      </div>
    </section>
    <CTA/>
  </>;
}