"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MAIN_ACTION, WHATSAPP_URL } from "@/lib/site";

// Phone bar: stays away while the hero's own button is on screen, so one screen never shows the action twice.
export default function ActionBar() {
  const bar = useRef<HTMLElement>(null);

  useGSAP(() => {
    const target = document.querySelector(".hero__actions");
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.set(bar.current, { autoAlpha: 0, yPercent: 100 });
    const io = new IntersectionObserver(([e]) => {
      gsap.to(bar.current, { autoAlpha: e.isIntersecting ? 0 : 1, yPercent: e.isIntersecting ? 100 : 0, duration: reduce ? 0 : 0.6, ease: "power3.out", overwrite: true });
    });
    io.observe(target);
    return () => io.disconnect();
  });

  return (
    <nav ref={bar} className="actionbar" aria-label="Contato rápido">
      <a className="btn btn--primary" href={WHATSAPP_URL} target="_blank" rel="noopener">
        {MAIN_ACTION} <span className="arrow" aria-hidden="true">→</span>
      </a>
    </nav>
  );
}
