"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Fio from "@/components/Fio";

// Moment "word-highlight": one statement rests at half ink and inks itself word by word as it crosses the screen;
// an ink rule draws under the strong word. It runs back on the way up.
const TEXT =
  "Disjuntor que cai toda hora, tomada que esquenta e luz que pisca sem motivo são avisos da instalação. A PC Elétrica acha a causa antes que o problema cresça, com mais de 10 anos de serviço na Grande Recife.";
const STRONG = "avisos";

export default function Verse() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Plain media check (not gsap.matchMedia): useGSAP's context already reverts everything below.
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      const q = gsap.utils.selector(root);
      const trig = { trigger: q("[data-verse]")[0], start: "top 80%", end: "bottom 80%", scrub: 1 };
      gsap.fromTo(q("[data-w]"), { opacity: 0.5 }, { opacity: 1, stagger: 0.1, ease: "power3.inOut", duration: 0.6, scrollTrigger: trig });
      gsap.fromTo(
        q("strong"),
        { backgroundSize: "0% 0.12em" },
        { backgroundSize: "100% 0.12em", ease: "power3.inOut", duration: 0.6, scrollTrigger: { ...trig, start: "center 60%" } },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="avisos" className="section statement ground-news" aria-label="Sinais de problema na instalação" style={{ ["--h" as string]: 1 }}>
      <div className="wrap">
        <Fio />
        <p className="mo-wh__text verse__text" data-verse>
          {TEXT.split(" ").map((w, i) => {
            const bare = w.replace(/[.,]/g, "");
            const tail = w.slice(bare.length);
            return (
              <span key={i}>
                {i > 0 && " "}
                {bare === STRONG ? (
                  <>
                    <strong data-w className="verse__strong">{bare}</strong>
                    <span data-w>{tail}</span>
                  </>
                ) : (
                  <span data-w>{w}</span>
                )}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
