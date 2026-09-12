"use client";

import Link from "next/link";
import { Menu, X, Droplets, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLanguage, Lang } from "./LanguageProvider";
import { site } from "../data/site";

export default function Header() {
  const {lang, setLang, t} = useLanguage();
  const [open, setOpen] = useState(false);
  const [langs, setLangs] = useState(false);

  const nav = [
    ["/", t("home")],
    ["/products", t("products")],
    ["/services", t("services")],
    ["/locations", t("locations")],
  ];

  return (
    <header className="header">
      <div className="container nav">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logoMark"><Droplets size={22}/></span>
          <span>Aqua <b>A2Z</b></span>
        </Link>

        <nav className={`navLinks ${open ? "show" : ""}`}>
          {nav.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="navCta" href="/contact" onClick={() => setOpen(false)}>{t("shop")}</Link>
        </nav>

        <div className="navActions">
          <div className="langWrap">
            <button className="langBtn" onClick={() => setLangs(!langs)} aria-label="Change language">
              {lang === "en" ? "EN" : lang === "mr" ? "मराठी" : "हिंदी"} <ChevronDown size={15}/>
            </button>
            {langs && <div className="langMenu">
              {([["en","English"],["mr","मराठी"],["hi","हिंदी"]] as [Lang,string][]).map(([v,l]) =>
                <button key={v} onClick={() => {setLang(v); setLangs(false)}}>{l}</button>
              )}
            </div>}
          </div>
          <button className="mobileMenu" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
  );
}