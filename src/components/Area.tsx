"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CITIES } from "@/lib/site";

// A woodcut map of the metropolitan area: the coast to the east, a wire from Recife to each town,
// and the towns lighting up one by one as the wire reaches them.
const RECIFE = CITIES.find((c) => c.name === "Recife")!;
const COAST = "M470 0 C462 40 470 80 466 120 C462 160 476 190 472 230 C468 262 448 286 440 320 C430 360 420 400 404 440 C396 470 388 500 380 520";

export default function Area() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Plain media check (not gsap.matchMedia): useGSAP's context already reverts everything below.
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".map")[0], start: "top 70%", once: true } });
      tl.fromTo(q("[data-coast]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power3.inOut" })
        .from(q("[data-recife]"), { scale: 0, transformOrigin: "center", duration: 0.8, ease: "expo.out" }, 0.4)
        .fromTo(q("[data-wire]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power3.inOut", stagger: 0.14 }, 0.8)
        .from(q("[data-town]"), { scale: 0.2, autoAlpha: 0, transformOrigin: "center", duration: 0.7, ease: "expo.out", stagger: 0.14 }, 1.3)
        .from(q("[data-name]"), { autoAlpha: 0, x: -8, duration: 0.6, ease: "power3.out", stagger: 0.14 }, 1.4)
        .from(q("[data-city]"), { autoAlpha: 0, y: 10, duration: 0.6, ease: "power3.out", stagger: 0.08 }, 1.2);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="area" className="section ground-inverse area" style={{ ["--h" as string]: 1 }}>
      <div className="wrap area__grid">
        <div className="area__text">
          <h2>Atendemos toda a Região Metropolitana do Recife</h2>
          <p className="lead muted">Vamos até a sua casa, o seu prédio ou a sua loja em Recife e nas cidades vizinhas.</p>
          <ul className="area__list" data-assumed>
            {CITIES.map((c) => (
              <li key={c.name} data-city>{c.name}</li>
            ))}
          </ul>
        </div>
        <svg className="map" viewBox="0 0 600 520" role="img" aria-label="Mapa das cidades atendidas na Região Metropolitana do Recife">
          <defs>
            <pattern id="sea" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1.4" opacity=".35" />
            </pattern>
          </defs>
          <path d={`${COAST} L600 520 L600 0 Z`} fill="url(#sea)" />
          <path data-coast d={COAST} pathLength={1} strokeDasharray="1 1" fill="none" stroke="currentColor" strokeWidth="2.5" />
          {CITIES.filter((c) => c !== RECIFE).map((c) => (
            <path
              key={`w-${c.name}`}
              data-wire
              pathLength={1}
              strokeDasharray="1 1"
              d={`M${RECIFE.x} ${RECIFE.y} Q${(RECIFE.x + c.x) / 2 + (c.y - RECIFE.y) * 0.12} ${(RECIFE.y + c.y) / 2 - (c.x - RECIFE.x) * 0.12} ${c.x} ${c.y}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity=".7"
            />
          ))}
          {CITIES.map((c) => {
            const isRecife = c === RECIFE;
                        return (
              <g key={c.name}>
                <circle
                  {...(isRecife ? { "data-recife": "" } : { "data-town": "" })}
                  cx={c.x}
                  cy={c.y}
                  r={isRecife ? 11 : 7}
                  fill="var(--p-accent)"
                  stroke="#353839"
                  strokeWidth="3"
                />
                <text
                  data-name
                  className={isRecife ? "map__name map__name--hub" : "map__name"}
                  stroke="#353839"
                  strokeWidth="7"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  x={c.side === "l" ? c.x - 16 : c.side === "r" ? c.x + 16 : c.x}
                  y={c.side === "t" ? c.y - 16 : c.y + 5}
                  textAnchor={c.side === "l" ? "end" : c.side === "r" ? "start" : "middle"}
                  fill="currentColor"
                  
                  fontFamily="var(--font-text)"
                  fontWeight={isRecife ? 500 : 400}
                >
                  {c.name}
                </text>
              </g>
            );
          })}
          <text x="540" y="400" fill="currentColor" fontSize="15" fontFamily="var(--font-display)" opacity=".7" textAnchor="middle">
            Atlântico
          </text>
        </svg>
      </div>
    </section>
  );
}
