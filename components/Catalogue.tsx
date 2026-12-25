"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { site } from "../data/site";

const pages = Array.from({ length: 10 }, (_, i) => ({
  src: `/images/catalogue/page-${String(i + 1).padStart(2, "0")}.jpg`,
  n: i + 1,
}));

export default function Catalogue() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen(o => (o === null ? null : (o + 1) % pages.length));
      if (e.key === "ArrowLeft") setOpen(o => (o === null ? null : (o - 1 + pages.length) % pages.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section className="section sectionPale" id="catalogue">
      <div className="container">
        <div className="sectionHead">
          <span className="eyebrow">PRODUCT CATALOGUE</span>
          <h2>Complete Water Solutions — Product Collection 2026–27</h2>
          <p>
            Browse our full range: RO water purifiers, commercial RO plants, water
            softeners, filters, spare parts and more. Tap any page to view it full-size.
          </p>
        </div>
      </div>

      <div className="catMarquee">
        <div className="catTrack">
          {[0, 1].map(g => (
            <div className="catGroup" key={g} aria-hidden={g === 1}>
              {pages.map(p => (
                <button
                  className="catCard"
                  key={p.n}
                  onClick={() => setOpen(p.n - 1)}
                  aria-label={`Open catalogue page ${p.n}`}
                >
                  <img src={p.src} alt={`Aqua A2Z product catalogue page ${p.n}`} loading="lazy" />
                  <span className="catChip">{String(p.n).padStart(2, "0")} / 10</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container catActions">
        <a className="btn primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
          <MessageCircle size={17}/> Enquire on WhatsApp
        </a>
        <Link className="btn secondary" href="/products">
          Explore products <ArrowRight size={17}/>
        </Link>
      </div>

      {open !== null && (
        <div
          className="catLightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Product catalogue viewer"
          onClick={() => setOpen(null)}
        >
          <img src={pages[open].src} alt={`Aqua A2Z product catalogue page ${open + 1}`} onClick={e => e.stopPropagation()} />
          <button
            className="catNav prev"
            aria-label="Previous page"
            onClick={e => { e.stopPropagation(); setOpen((open - 1 + pages.length) % pages.length); }}
          >
            <ChevronLeft/>
          </button>
          <button
            className="catNav next"
            aria-label="Next page"
            onClick={e => { e.stopPropagation(); setOpen((open + 1) % pages.length); }}
          >
            <ChevronRight/>
          </button>
          <button className="catClose" aria-label="Close catalogue" onClick={() => setOpen(null)}>
            <X/>
          </button>
          <div className="catCount">Page {open + 1} of {pages.length}</div>
        </div>
      )}
    </section>
  );
}
