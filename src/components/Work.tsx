"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Fio from "@/components/Fio";

// Stand-in photographs (Wikimedia Commons, see credits): replace with the client's own jobs.
const PHOTOS = [
  { id: "f81573118", w: 960, h: 1315, big: false, alt: "Quadro de disjuntores montado e organizado, com os cabos presos nos barramentos", cls: "work__tall" },
  { id: "f147729683", w: 1280, h: 853, big: true, alt: "Mãos de eletricista trocando a ligação elétrica de um ventilador", cls: "work__wide" },
  { id: "f37797902", w: 960, h: 1067, big: false, alt: "Chuveiro elétrico ligado, com a fiação própria chegando pela parede", cls: "work__a" },
  { id: "f10999232", w: 1280, h: 941, big: true, alt: "Caixa de passagem aberta com os fios emendados no conector", cls: "work__b" },
];

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Plain media check (not gsap.matchMedia): useGSAP's context already reverts everything below.
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      const q = gsap.utils.selector(root);
      // Moment "picture-develops": each print comes up out of the tray once, darks first, then colour.
      // Filter only: the <img> transform belongs to the CSS hover zoom, and an inline transform would freeze it.
      q("[data-develop]").forEach((img, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: img, start: "top 82%", once: true }, delay: i * 0.12 })
          .fromTo(
            img,
            { filter: "grayscale(1) contrast(0.45) brightness(1.55)" },
            { filter: "grayscale(1) contrast(1.15) brightness(1)", duration: 0.8, ease: "power3.out" },
          )
          .to(img, { filter: "grayscale(0) contrast(1) brightness(1)", duration: 0.9, ease: "power3.inOut", clearProps: "filter" });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="trabalhos" className="section ground-paper" style={{ ["--h" as string]: 1 }}>
      <div className="wrap">
        <Fio />
        <div className="sec-head">
          <h2>O tipo de serviço que fazemos todo dia</h2>
          <p>Quadro de disjuntores, chuveiro elétrico, fiação e consertos em casas, apartamentos e lojas da Grande Recife.</p>
        </div>
        <div className="work">
          {PHOTOS.map((p) => (
            <figure key={p.id} className={`frame ${p.cls}`}>
              <img
                data-develop
                src={`/img/photo-${p.id}${p.big ? "" : "-960"}.webp`}
                srcSet={`/img/photo-${p.id}-500.webp 500w, /img/photo-${p.id}-960.webp 960w${p.big ? `, /img/photo-${p.id}.webp 1280w` : ""}`}
                sizes="(max-width: 639px) 100vw, 50vw"
                width={p.w}
                height={p.h}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="trabalho elétrico"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
