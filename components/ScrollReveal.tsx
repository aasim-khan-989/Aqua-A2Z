"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = [
  ".sectionHead",
  ".card",
  ".feature",
  ".serviceCard",
  ".areaTag",
  ".ctaBox",
  ".productCard",
  ".contactCard",
  ".locationItem",
  ".split > div:first-child",
  ".split .featureList",
  ".pageHero .container > *",
].join(",");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const timer = setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR))
        .filter(el => !el.classList.contains("sr") && !el.classList.contains("sr-in"));

      const io = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting) continue;
          io.unobserve(el);
          const delay = parseFloat(el.style.transitionDelay) || 0;
          el.classList.add("sr-in");
          // clean up so original hover transitions are restored
          window.setTimeout(() => {
            el.classList.remove("sr", "sr-in");
            el.style.transitionDelay = "";
          }, delay * 1000 + 900);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

      for (const el of els) {
        // stagger siblings that share the same container
        const parent = el.parentElement;
        if (parent) {
          const group = Array.from(parent.children).filter(c => c.matches(SELECTOR));
          const idx = group.indexOf(el);
          if (idx > 0) el.style.transitionDelay = `${Math.min(idx * 70, 420)}ms`;
        }
        el.classList.add("sr");
        io.observe(el);
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
