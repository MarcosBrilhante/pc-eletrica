"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// One segment of the ink wire. Each section draws its own as it scrolls through, so the wire looks continuous
// down the page while never crossing a section edge. A small knot marks where the section's heading sits.
export default function Fio() {
  const svg = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const path = svg.current!.querySelector("path")!;
      // Plain media check (not gsap.matchMedia): useGSAP's context already reverts everything below.
      if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 1024px)").matches) return;
      gsap.fromTo(
        path,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "power3.inOut",
          scrollTrigger: { trigger: svg.current!.closest("section"), start: "top 85%", end: "bottom 60%", scrub: 1 },
        },
      );
    },
    { scope: svg },
  );

  return (
    <svg ref={svg} className="fio" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength={1}
        strokeDasharray="1 1"
        d="M12 0 V96 C12 112 22 118 22 128 C22 140 2 140 2 128 C2 118 12 112 12 96 M12 128 V420 C12 440 18 450 12 470 C6 490 12 500 12 520 V1000"
      />
    </svg>
  );
}
