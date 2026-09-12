"use client";
import Link from "next/link";
import { Droplets, MapPin, Phone, Mail } from "lucide-react";
import { site } from "../data/site";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const {t} = useLanguage();
  return <footer className="footer">
    <div className="container footerGrid">
      <div>
        <Link href="/" className="logo footerLogo"><span className="logoMark"><Droplets size={20}/></span><span>Aqua <b>A2Z</b></span></Link>
        <p>{t("footer")}</p>
        <div className="socialNote">Local RO & water solutions store in Aurangabad, Maharashtra.</div>
      </div>
      <div>
        <h4>Explore</h4>
        <Link href="/products">Products</Link>
        <Link href="/services">Services</Link>
        <Link href="/locations">Service Areas</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <div>
        <h4>Contact</h4>
        <span><MapPin size={16}/> {site.address}</span>
        <a href={`tel:${site.phone}`}><Phone size={16}/> {site.phone}</a>
        <a href={`mailto:${site.email}`}><Mail size={16}/> {site.email}</a>
      </div>
    </div>
    <div className="container footerBottom">
      <span>© {new Date().getFullYear()} Aqua A2Z. All rights reserved.</span>
      <span>RO Parts • RO Service • Water Jars • PP Filters</span>
    </div>
  </footer>
}