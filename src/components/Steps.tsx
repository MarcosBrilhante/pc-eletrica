"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Fio from "@/components/Fio";

// Order is the content here, so the steps keep their numbers.
const STEPS = [
  { n: "1", title: "Você chama no WhatsApp", text: "Conte o que está acontecendo e, se puder, mande uma foto do problema ou do quadro." },
  { n: "2", title: "A gente vai até você", text: "Combinamos o dia, olhamos a instalação de perto e passamos o orçamento." },
  { n: "3", title: "Serviço feito, com garantia", text: "Fazemos o serviço, testamos cada circuito e você fica com a garantia." },
];

export default function Steps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Plain media check (not gsap.matchMedia): useGSAP's context already reverts everything below.
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      const q = gsap.utils.selector(root);
      // The wire runs down from step to step, and each number is pressed in as the wire reaches it.
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".steps")[0], start: "top 75%", once: true } });
      tl.fromTo(q("[data-wire]"), { scaleY: 0 }, { scaleY: 1, duration: 1.8, ease: "power3.inOut" }, 0).from(
        q("[data-num]"),
        { autoAlpha: 0, scale: 1.3, duration: 0.7, ease: "expo.out", stagger: 0.55 },
        0.1,
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="como-funciona" className="section ground-paper" style={{ ["--h" as string]: 1 }}>
      <div className="wrap steps-row">
        <Fio />
        <div className="steps__col">
          <h2>Como funciona o atendimento</h2>
          <div className="steps__track">
          <span className="steps__wire" data-wire aria-hidden="true" />
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n} className="step">
                <span className="step__n" data-num aria-hidden="true">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          </div>
        </div>
        <figure className="frame steps__photo">
          <img
            src="/img/photo-f37948839.webp"
            srcSet="/img/photo-f37948839-500.webp 500w, /img/photo-f37948839-960.webp 960w, /img/photo-f37948839.webp 1280w"
            sizes="(max-width: 1023px) 100vw, 628px"
            width={1280}
            height={1103}
            alt="Pontas de prova de um multímetro, usadas para testar os circuitos"
            loading="lazy"
            decoding="async"
            data-source="stand-in"
            data-subject="teste de circuito"
          />
        </figure>
      </div>
    </section>
  );
}
