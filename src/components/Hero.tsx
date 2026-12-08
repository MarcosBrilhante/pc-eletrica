"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MAIN_ACTION, WHATSAPP_URL } from "@/lib/site";
import { BulbPrint } from "@/components/Woodcut";
import { scrollToId } from "@/components/SmoothScroll";

const Bulb3D = dynamic(() => import("@/components/Bulb3D"), { ssr: false });

const H1 = "Eletricista para casas, condomínios e lojas";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [light] = useState(() => ({ v: 0 })); // a stable mutable object GSAP tweens and the canvas reads each frame
  const [live, setLive] = useState(false);
  const ready = useRef<() => void>(() => {});

  useGSAP(
    (_, contextSafe) => {
      const q = gsap.utils.selector(root);
      // Reduced motion: the still print of the lit bulb, every word visible, nothing moves.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      {
        if (hasWebGL()) setLive(true);

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(q("[data-word]"), { yPercent: 140, duration: 1.1, stagger: 0.06 })
          .from(q("[data-fade]"), { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.1 }, "-=0.75")
          // The cover lands like a block in the press: from slightly above and larger, settling flat.
          .from(q("[data-cover]"), { autoAlpha: 0, y: -28, scale: 1.04, duration: 1.1, ease: "power3.out" }, 0.15)
          .from(q("[data-cover-title] span"), { yPercent: 120, duration: 0.9, stagger: 0.05, ease: "power3.out" }, 0.55);

        // The lamp switches on once the canvas exists: two hesitant flickers, then full light.
        ready.current = contextSafe!(() => {
          gsap
            .timeline({ delay: 0.9 })
            .to(light, { v: 0.45, duration: 0.6, ease: "expo.out" })
            .to(light, { v: 0.12, duration: 0.6, ease: "power3.in" })
            .to(light, { v: 0.7, duration: 0.6, ease: "expo.out" })
            .to(light, { v: 0.3, duration: 0.6, ease: "power3.in" })
            .to(light, { v: 1, duration: 1.4, ease: "expo.out" });
        });

        // As the hero leaves, the cover drifts up a little slower than the page: depth, not decoration.
        gsap.to(q("[data-cover]"), {
          yPercent: -6,
          ease: "power3.inOut",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 },
        });
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero ground-paper" data-enter style={{ ["--h" as string]: 1, ["--hm" as string]: 1 }}>
      <div className="wrap">
        <div className="hero-text hero__grid">
        <div className="hero__copy">
          <h1 aria-label={H1}>
            {H1.split(" ").map((w, i) => (
              <span key={i} aria-hidden="true">
                {i > 0 && " "}
                <span className="mask">
                  <span data-word className="inline-block">{w}</span>
                </span>
              </span>
            ))}
          </h1>
          <p className="lead hero__lead" data-fade>
            Há mais de 10 anos fazendo instalação, quadro de disjuntores, iluminação e manutenção na Grande Recife. Serviço
            com garantia e emergência em horário comercial.
          </p>
          <div className="hero__actions" data-fade>
            <a className="btn btn--primary" href={WHATSAPP_URL} target="_blank" rel="noopener">
              {MAIN_ACTION} <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a
              className="btn btn--secondary"
              href="#servicos"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#servicos");
              }}
            >
              Ver os serviços
            </a>
          </div>
        </div>

        <div className="cover hero__media" data-cover>
          <div className="cover__inner">
            <p className="cover__mast" aria-hidden="true"><span>Folheto nº 1</span><span>Grande Recife · PE</span></p>
            <p className="cover__title" data-cover-title aria-hidden="true">
              <span className="mask"><span>PC</span></span> <span className="mask"><span>Elétrica</span></span>
            </p>
            <div className="cover__art">
              {live ? (
                <Bulb3D light={light} onReady={() => ready.current()} />
              ) : (
                <div className="cover__poster">
                  <BulbPrint lit />
                </div>
              )}
            </div>
            <p className="cover__foot" aria-hidden="true">
              <span>Grande Recife</span>
              <span>Pernambuco</span>
            </p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
