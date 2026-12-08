"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// The live power grid behind the page (a street-plan of wires with current pulsing through it) and,
// above the content, one conductor down the left gutter whose spark follows the scroll and energizes
// each section as it passes that section's node. Both are drawn on canvases from gsap.ticker.
const WIRE = "rgba(137, 149, 150, 0.3)"; // --border-interactive, faint
const POLE = "rgba(137, 149, 150, 0.45)";
const DIM = "#414a4c";
const LIT = "#899596"; // --border-interactive
const LAMP = "236, 230, 214"; // --lamp-light
const TILE = 1400; // the grid repeats every TILE px of page
const PARALLAX = 0.3; // the grid moves at 30% of the scroll: it sits deeper than the content
const PAD = 40; // conductor margin inside the viewport

type Pulse = { vertical: boolean; fixed: number; from: number; to: number; t: number; len: number; boost: boolean };

export default function PowerGrid() {
  const bgRef = useRef<HTMLCanvasElement>(null);
  const wireRef = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const cb = bgRef.current!;
    const cw = wireRef.current!;
    const b = cb.getContext("2d")!;
    const w = cw.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let vw = 0, vh = 0, dpr = 1;
    let xs: number[] = [], ys: number[] = [], poles: [number, number][] = [];
    let nodes: number[] = [];
    const pulses: Pulse[] = [];
    const lit = new Set<number>();
    const prog = { p: 0 };
    const flash = { a: 0 };
    const rand = (a: number, z: number) => a + Math.random() * (z - a);
    const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

    const layout = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cb.width = vw * dpr; cb.height = vh * dpr;
      cw.width = 24 * dpr; cw.height = vh * dpr;
      const gut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gut")) || 24;
      const wrapLeft = (vw - Math.min(vw - 2 * gut, 1280)) / 2;
      cw.style.left = `${Math.max(12, wrapLeft - 36) - 12}px`;
      xs = []; for (let x = rand(40, 120); x < vw; x += rand(150, 280)) xs.push(Math.round(x));
      ys = []; for (let y = rand(40, 120); y < TILE - 60; y += rand(140, 260)) ys.push(Math.round(y));
      poles = [];
      for (const x of xs) for (const y of ys) if (Math.random() < 0.28) poles.push([x, y]);
    };

    const computeNodes = () => {
      const max = ScrollTrigger.maxScroll(window) || 1;
      nodes = [...document.querySelectorAll<HTMLElement>("main > section, footer.closing")].map((s) =>
        Math.min(1, (s.getBoundingClientRect().top + window.scrollY) / max),
      );
    };

    const spawn = (boostAt?: number) => {
      if (xs.length < 3 || ys.length < 3) return;
      const vertical = boostAt === undefined && Math.random() < 0.45;
      let p: Pulse;
      if (vertical) {
        const j = Math.floor(rand(0, ys.length - 2));
        const k = Math.min(ys.length - 1, j + Math.floor(rand(1, 4)));
        p = { vertical, fixed: pick(xs), from: ys[j], to: ys[k], t: 0, len: rand(50, 90), boost: false };
      } else {
        // a boost pulse runs on the horizontal wire nearest the given screen height
        const off = (window.scrollY * PARALLAX) % TILE;
        const fixed = boostAt === undefined ? pick(ys) : ys.reduce((a, y) => (Math.abs(((y - off + TILE) % TILE) - boostAt) < Math.abs(((a - off + TILE) % TILE) - boostAt) ? y : a), ys[0]);
        const j = Math.floor(rand(0, xs.length - 2));
        const k = Math.min(xs.length - 1, j + Math.floor(rand(2, 5)));
        p = { vertical: false, fixed, from: xs[j], to: xs[k], t: 0, len: rand(60, 110), boost: boostAt !== undefined };
      }
      if (Math.random() < 0.5) [p.from, p.to] = [p.to, p.from];
      pulses.push(p);
      gsap.to(p, {
        t: 1,
        duration: rand(2.2, 4.2),
        delay: p.boost ? rand(0, 0.3) : rand(0, 2.5),
        ease: "power3.inOut",
        onComplete: () => {
          pulses.splice(pulses.indexOf(p), 1);
          if (!p.boost) spawn();
        },
      });
    };

    const drawGrid = (off: number) => {
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      b.clearRect(0, 0, vw, vh);
      b.lineWidth = 1;
      b.strokeStyle = WIRE;
      b.beginPath();
      for (const x of xs) { b.moveTo(x + 0.5, 0); b.lineTo(x + 0.5, vh); }
      for (let base = -off; base < vh; base += TILE) for (const y of ys) {
        const sy = base + y;
        if (sy < -2 || sy > vh + 2) continue;
        b.moveTo(0, sy + 0.5); b.lineTo(vw, sy + 0.5);
      }
      b.stroke();
      b.fillStyle = POLE;
      for (let base = -off; base < vh; base += TILE) for (const [x, y] of poles) {
        const sy = base + y;
        if (sy > -4 && sy < vh + 4) b.fillRect(x - 2, sy - 2, 4, 4);
      }
    };

    const drawPulses = (off: number) => {
      const energy = 0.5 + flash.a * 0.5;
      b.lineCap = "round";
      for (const p of pulses) {
        const head = p.from + (p.to - p.from) * p.t;
        const dir = Math.sign(p.to - p.from) || 1;
        const tail = head - dir * p.len;
        const fade = Math.min(1, p.t * 6, (1 - p.t) * 6); // ease in and out of the wire
        const a = energy * fade * (p.boost ? 1 : 0.8);
        for (let base = -off; base < vh + TILE; base += TILE) {
          let x1, y1, x2, y2;
          if (p.vertical) { x1 = x2 = p.fixed + 0.5; y1 = base + tail; y2 = base + head; }
          else { y1 = y2 = base + p.fixed + 0.5; x1 = tail; x2 = head; }
          if (Math.max(y1, y2) < 0 || Math.min(y1, y2) > vh) continue;
          const g = b.createLinearGradient(x1, y1, x2, y2);
          g.addColorStop(0, `rgba(${LAMP}, 0)`);
          g.addColorStop(1, `rgba(${LAMP}, ${a})`);
          b.strokeStyle = g;
          b.lineWidth = 1.5;
          b.beginPath(); b.moveTo(x1, y1); b.lineTo(x2, y2); b.stroke();
          b.fillStyle = `rgba(${LAMP}, ${a})`;
          b.beginPath(); b.arc(x2, y2, 1.8, 0, Math.PI * 2); b.fill();
        }
      }
    };

    const drawConductor = () => {
      w.setTransform(dpr, 0, 0, dpr, 0, 0);
      w.clearRect(0, 0, 24, vh);
      const span = vh - PAD * 2;
      const sy = PAD + prog.p * span;
      w.lineWidth = 2;
      w.strokeStyle = DIM; w.beginPath(); w.moveTo(12, PAD); w.lineTo(12, vh - PAD); w.stroke();
      w.strokeStyle = LIT; w.beginPath(); w.moveTo(12, PAD); w.lineTo(12, sy); w.stroke();
      nodes.forEach((n, i) => {
        const ny = PAD + n * span;
        w.beginPath(); w.arc(12, ny, 3.5, 0, Math.PI * 2);
        if (lit.has(i)) { w.fillStyle = LIT; w.fill(); }
        else { w.fillStyle = "#0e1111"; w.fill(); w.strokeStyle = DIM; w.lineWidth = 1.5; w.stroke(); w.lineWidth = 2; }
      });
      const glow = w.createRadialGradient(12, sy, 0, 12, sy, 11);
      glow.addColorStop(0, `rgba(${LAMP}, 0.9)`);
      glow.addColorStop(1, `rgba(${LAMP}, 0)`);
      w.fillStyle = glow; w.beginPath(); w.arc(12, sy, 11, 0, Math.PI * 2); w.fill();
      w.fillStyle = `rgb(${LAMP})`; w.beginPath(); w.arc(12, sy, 2.6, 0, Math.PI * 2); w.fill();
      if (flash.a > 0.01) {
        w.strokeStyle = `rgba(${LAMP}, ${flash.a})`; w.lineWidth = 1.5;
        w.beginPath(); w.arc(12, sy, 4 + (1 - flash.a) * 8, 0, Math.PI * 2); w.stroke();
      }
    };

    // Section nodes light as the spark reaches them; a newly lit node flashes and sends current across the grid.
    const energize = () => {
      nodes.forEach((n, i) => {
        const on = prog.p >= n - 0.002;
        if (on && !lit.has(i)) {
          lit.add(i);
          if (!reduce && i > 0) {
            gsap.fromTo(flash, { a: 1 }, { a: 0, duration: 1.4, ease: "expo.out", overwrite: true });
            for (let k = 0; k < 5; k++) spawn(rand(vh * 0.15, vh * 0.85));
          }
        } else if (!on) lit.delete(i);
      });
    };

    layout();
    computeNodes();
    const onResize = () => { layout(); computeNodes(); };
    window.addEventListener("resize", onResize);
    ScrollTrigger.addEventListener("refresh", computeNodes);

    if (reduce) {
      // Still: the grid at rest, no current, no spark.
      cw.style.display = "none";
      drawGrid(0);
      return () => {
        window.removeEventListener("resize", onResize);
        ScrollTrigger.removeEventListener("refresh", computeNodes);
      };
    }

    for (let i = 0; i < 16; i++) spawn();
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.to(prog, { p: self.progress, duration: 0.6, ease: "power3.out", overwrite: true }),
    });
    const tick = () => {
      const off = (window.scrollY * PARALLAX) % TILE;
      drawGrid(off);
      drawPulses(off);
      energize();
      drawConductor();
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      ScrollTrigger.removeEventListener("refresh", computeNodes);
    };
  });

  return (
    <>
      <canvas ref={bgRef} className="grid-bg" aria-hidden="true" />
      <canvas ref={wireRef} className="grid-wire" aria-hidden="true" />
    </>
  );
}
