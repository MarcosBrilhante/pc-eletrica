"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenis: Lenis | null = null;

// Anchor jumps go through Lenis (project rule: no other programmatic scroll).
export function scrollToId(hash: string) {
  const el = document.querySelector(hash) as HTMLElement | null;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView();
  if (hash !== "#top") el.setAttribute("tabindex", "-1"), el.focus({ preventScroll: true });
}

// The app's single Lenis instance, driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // syncTouch: Lenis also owns touch scroll, so pinned sections don't jump a frame behind on phones.
    lenis = new Lenis({ autoRaf: false, smoothWheel: !reduce, syncTouch: !reduce });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis!.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return children;
}
