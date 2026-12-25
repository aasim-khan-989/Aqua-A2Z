"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from "lucide-react";
import { site } from "../data/site";

const pages = Array.from({ length: 10 }, (_, i) => ({
  src: `/images/catalogue/page-${String(i + 1).padStart(2, "0")}.jpg`,
  n: i + 1,
}));

export default function Catalogue() {
  const [open, setOpen] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, left: 0, moved: false });
  const paused = useRef(false);

  const update = () => {
    const el = viewport.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  };

  const go = (dir: 1 | -1) => {
    const el = viewport.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".catCard");
    const step = (card?.offsetWidth ?? 272) + 20;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  useEffect(() => { update(); }, []);

  // gentle auto-scroll until the visitor interacts
  useEffect(() => {
    const id = window.setInterval(() => {
      if (paused.current || open !== null) return;
      const el = viewport.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else go(1);
    }, 3800);
    return () => window.clearInterval(id);
  }, [open]);

  // lightbox keyboard controls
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

  const onPointerDown = (e: React.PointerEvent) => {
    const el = viewport.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, left: el.scrollLeft, moved: false };
    el.classList.add("dragging");
    paused.current = true;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = viewport.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.left - dx;
  };

  const endDrag = () => {
    drag.current.down = false;
    viewport.current?.classList.remove("dragging");
    window.setTimeout(() => { paused.current = false; }, 1500);
  };

  return (
    <section className="section sectionPale" id="catalogue">
      <div className="container">
        <div className="sectionHead">
          <span className="eyebrow">PRODUCT CATALOGUE</span>
          <h2>Complete Water Solutions — Product Collection 2026–27</h2>
          <p>
            Swipe or use the arrows to browse all 10 catalogue pages — RO purifiers,
            commercial RO plants, water softeners, filters and spare parts. Tap a page to zoom.
          </p>
        </div>
      </div>

      <div className="container catWrap">
        <button className="catArrow prev" onClick={() => go(-1)} disabled={atStart} aria-label="Scroll catalogue left">
          <ChevronLeft/>
        </button>

        <div
          className="catViewport"
          ref={viewport}
          onScroll={update}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
        >
          <div className="catTrack">
            {pages.map((p, i) => (
              <button
                className="catCard"
                key={p.n}
                style={{ animationDelay: `${Math.min(i * 70, 560)}ms` }}
                onClick={() => { if (!drag.current.moved) setOpen(p.n - 1); }}
                aria-label={`Open catalogue page ${p.n}`}
              >
                <img src={p.src} alt={`Aqua A2Z product catalogue page ${p.n}`} loading="lazy" draggable={false} />
                <span className="catChip">Page {String(p.n).padStart(2, "0")}</span>
                <span className="catHint"><Maximize2 size={15}/></span>
              </button>
            ))}
          </div>
        </div>

        <button className="catArrow next" onClick={() => go(1)} disabled={atEnd} aria-label="Scroll catalogue right">
          <ChevronRight/>
        </button>
      </div>

      <div className="catProgress" aria-hidden="true"><span style={{ width: `${10 + progress * 90}%` }}/></div>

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
