"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { WoodcutPlate, plates } from "@/components/Woodcut";
import Fio from "@/components/Fio";

const SERVICES: { id: string; plate: keyof typeof plates; title: string; text: string; z: number }[] = [
  { id: "s1", plate: "casa", title: "Instalação e reforma elétrica", text: "Fiação nova e troca de fio antigo na reforma.", z: 260 },
  { id: "s2", plate: "quadro", title: "Quadro de disjuntores", text: "Montagem e troca, um disjuntor certo por circuito.", z: 200 },
  { id: "s3", plate: "manutencao", title: "Manutenção e reparos", text: "Disjuntor que cai, tomada que esquenta, curto.", z: 320 },
  { id: "s4", plate: "iluminacao", title: "Iluminação", text: "LED, luminárias, spots, fachada e jardim.", z: 180 },
  { id: "s5", plate: "tomada", title: "Tomadas, chuveiro e ar-condicionado", text: "Pontos novos e circuito próprio para cada aparelho.", z: 280 },
  { id: "s6", plate: "condominio", title: "Condomínios", text: "Áreas comuns, quadros gerais, garagem e corredores.", z: 220 },
  { id: "s7", plate: "horario", title: "Emergência em horário comercial", text: "Falta de luz em parte da casa ou cheiro de queimado.", z: 300 },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Plain media check (not gsap.matchMedia): useGSAP's context already reverts everything below.
      if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 1024px)").matches) return;
      const q = gsap.utils.selector(root);
      const depth = (_: number, el: HTMLElement) => Number(el.dataset.z);
      // Camera rig from the kit: one dolly-in that settles its tilt; each piece flies in from its own depth and lands flat.
      // The dolly runs while the section scrolls in and lands at rest the moment it fills the screen.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 95%", end: "top top", scrub: 0.8 },
      });
      tl.fromTo(
        q("[data-camera]"),
        { z: -600, rotateX: 10, rotateY: -6 },
        { z: 0, rotateX: 0, rotateY: 0, duration: 2, ease: "power3.inOut" },
        0,
      )
        .from(q("[data-piece]"), { autoAlpha: 0, y: 50, z: depth, duration: 0.8, ease: "power3.out", stagger: 0.14 }, 0.1)
        .fromTo(q("[data-photo] img"), { scale: 1.12 }, { scale: 1, duration: 2, ease: "power3.inOut" }, 0);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="servicos" className="section ground-news services" style={{ ["--h" as string]: 1 }}>
      <div className="wrap services__stage">
        <Fio />
        <div data-camera className="services__camera">
          <div className="services__list">
            <h2>Serviços elétricos para casa, prédio e comércio</h2>
            <ol className="pieces">
              {SERVICES.map((s) => (
                <li key={s.id} className="piece" data-piece data-z={s.z}>
                  <span className="piece__plate"><WoodcutPlate name={s.plate} id={s.id} /></span>
                  <div>
                    <h3>{s.title}</h3>
                    <p className="muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="frame services__photo" data-photo>
            <img
              src="/img/photo-f198466012.webp"
              srcSet="/img/photo-f198466012-500.webp 500w, /img/photo-f198466012-960.webp 960w, /img/photo-f198466012.webp 1280w"
              sizes="(max-width: 1023px) 100vw, 628px"
              width={1280}
              height={2133}
              alt="Mão ligando um interruptor numa parede de casa"
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject="interruptor residencial"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
