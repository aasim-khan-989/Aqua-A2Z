"use client";

import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { site } from "../data/site";
import { useLanguage } from "./LanguageProvider";

export default function CTA() {
  const {t} = useLanguage();
  return <section className="ctaSection">
    <div className="container ctaBox">
      <div>
        <span className="eyebrow">AQUA A2Z • AURANGABAD</span>
        <h2>{t("ctaTitle")}</h2>
        <p>{t("ctaText")}</p>
      </div>
      <div className="ctaActions">
        <a className="btn primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{t("whatsapp")}</a>
        <a className="btn light" href={`tel:${site.phone}`}><Phone size={18}/>{t("call")}</a>
        <a className="circleBtn" href="/contact" aria-label="Contact"><ArrowUpRight/></a>
      </div>
    </div>
  </section>
}