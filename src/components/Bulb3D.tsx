"use client";
/* eslint-disable react-hooks/immutability -- R3F idiom: three.js uniforms and counters are mutated per frame inside useFrame by design */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap, useGSAP } from "@/lib/gsap";
import { BulbPrint } from "@/components/Woodcut";

// Woodcut look: tone from lighting becomes screen-space hatching (one direction, cross-hatch in the darks),
// ink on paper. uLight (0..1) turns the filament on and washes the glass with the lamp's warm light.
// White-line woodcut on the graphite palette: light cut lines (--text-secondary), graphite stock (--color-graphite),
// warm-white lamp light (--lamp-light). The filament stays dark so it reads against the lit glass.
const INK = new THREE.Color("#c4cccd");
const NEWS = new THREE.Color("#353839");
const LIGHT = new THREE.Color("#ece6d6");
const FILAMENT = new THREE.Color("#232b2b");

const hatchVert = /* glsl */ `
  varying vec3 vN; varying vec3 vW; varying vec3 vV;
  void main(){
    vec4 w = modelMatrix * vec4(position,1.0);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

const hatchFrag = /* glsl */ `
  uniform vec3 uInk; uniform vec3 uPaper; uniform vec3 uLightCol;
  uniform float uLight; uniform float uGlass; uniform float uDpr; uniform float uBase;
  varying vec3 vN; varying vec3 vW; varying vec3 vV;
  void main(){
    vec3 n = normalize(vN);
    vec3 key = normalize(vec3(-0.6, 0.9, 0.7));
    float diff = max(dot(n, key), 0.0);
    // inner lamp: light from the filament at the bulb's centre
    vec3 toF = normalize(vec3(0.0, 1.35, 0.0) - vW);
    float lamp = uLight * (0.55 + 0.45 * max(dot(-n, toF), 0.0));
    float rim = pow(1.0 - max(dot(n, normalize(vV)), 0.0), 2.0);
    float tone = clamp(uBase + diff * 0.75 + lamp * 0.5 - rim * 0.35 * (1.0 - uLight), 0.0, 1.0);

    vec2 p = gl_FragCoord.xy / uDpr;
    float s = 7.0;
    float a = (p.x + p.y) / s;
    float b = (p.x - p.y) / s;
    float w1 = (1.0 - tone) * 0.55;            // line thickness grows in the shadows
    float h1 = smoothstep(w1 + 0.08, w1 - 0.08, abs(fract(a) - 0.5));
    float w2 = max(0.0, 0.45 - tone) * 1.2;    // cross-hatch only in the deep darks
    float h2 = smoothstep(w2 + 0.08, w2 - 0.08, abs(fract(b) - 0.5)) * step(0.01, w2);
    float ink = max(h1, h2);

    vec3 paper = mix(uPaper, uLightCol, clamp(uLight * uGlass, 0.0, 1.0));
    gl_FragColor = vec4(mix(paper, uInk, ink), 1.0);
  }`;

function hatchMaterial(base: number, glass: number, paper: THREE.Color, dpr: number) {
  return new THREE.ShaderMaterial({
    vertexShader: hatchVert,
    fragmentShader: hatchFrag,
    uniforms: {
      uInk: { value: INK },
      uPaper: { value: paper },
      uLightCol: { value: LIGHT },
      uLight: { value: 0 },
      uGlass: { value: glass },
      uDpr: { value: dpr },
      uBase: { value: base },
    },
  });
}

// Rays behind the bulb, cut like a woodblock: alternating wedges, fading out from the centre.
const raysFrag = /* glsl */ `
  uniform float uLight; uniform vec3 uInk; uniform vec3 uLightCol;
  varying vec2 vUv;
  void main(){
    vec2 c = vUv - 0.5;
    float r = length(c) * 2.0;
    float ang = atan(c.y, c.x);
    float wedge = step(0.5, fract(ang / 6.2831853 * 28.0));
    float inner = smoothstep(0.32, 0.36, r);
    float outer = 1.0 - smoothstep(0.78, 1.0, r);
    float m = wedge * inner * outer * uLight;
    gl_FragColor = vec4(uInk, m);
  }`;
const raysVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

function bulbProfile() {
  const pts: THREE.Vector2[] = [];
  // neck
  pts.push(new THREE.Vector2(0.34, 0));
  pts.push(new THREE.Vector2(0.34, 0.28));
  // flare into the globe
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const r = 0.34 + (0.831 - 0.34) * Math.sin((t * Math.PI) / 2) ** 1.6;
    pts.push(new THREE.Vector2(r, 0.28 + t * 0.85));
  }
  // globe top: sphere of radius 0.86 centred at y 1.35, starting where the flare ends (y 1.13)
  const a0 = Math.asin((1.13 - 1.35) / 0.86);
  for (let i = 1; i <= 24; i++) {
    const ang = a0 + ((Math.PI / 2 - a0) * i) / 24;
    pts.push(new THREE.Vector2(Math.max(0.001, 0.86 * Math.cos(ang)), 1.35 + 0.86 * Math.sin(ang)));
  }
  return pts;
}

function Bulb({ light, dpr, onReady }: { light: { v: number }; dpr: number; onReady?: () => void }) {
  const group = useRef<THREE.Group>(null);
  const frames = useRef(0);
  const { invalidate, gl } = useThree();

  const mats = useMemo(
    () => ({
      glass: hatchMaterial(0.42, 1.0, NEWS, dpr),
      metal: hatchMaterial(0.12, 0.0, NEWS, dpr),
      outline: new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }),
      filament: new THREE.MeshBasicMaterial({ color: FILAMENT, depthTest: false }),
      rays: new THREE.ShaderMaterial({
        vertexShader: raysVert,
        fragmentShader: raysFrag,
        transparent: true,
        depthWrite: false,
        uniforms: { uLight: { value: 0 }, uInk: { value: INK }, uLightCol: { value: LIGHT } },
      }),
    }),
    [dpr],
  );

  const geo = useMemo(() => {
    const glass = new THREE.LatheGeometry(bulbProfile(), 72);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.16, 0.45, 0),
      new THREE.Vector3(-0.2, 1.05, 0),
      new THREE.Vector3(-0.28, 1.32, 0.02),
      new THREE.Vector3(-0.14, 1.42, -0.02),
      new THREE.Vector3(0.0, 1.3, 0.02),
      new THREE.Vector3(0.14, 1.42, -0.02),
      new THREE.Vector3(0.28, 1.32, 0.02),
      new THREE.Vector3(0.2, 1.05, 0),
      new THREE.Vector3(0.16, 0.45, 0),
    ]);
    const filament = new THREE.TubeGeometry(curve, 120, 0.022, 8, false);
    return { glass, filament };
  }, []);

  useFrame(() => {
    // After the first frames, hand over from the still print only if every shader compiled; a rejected shader keeps the print.
    if (++frames.current === 3) {
      const programs = (gl.info as unknown as { programs?: { diagnostics?: { runnable: boolean } }[] }).programs ?? [];
      if (programs.length && programs.every((p) => !p.diagnostics || p.diagnostics.runnable)) onReady?.();
    }
    const v = light.v;
    mats.glass.uniforms.uLight.value = v;
    mats.metal.uniforms.uLight.value = v * 0.35;
    mats.rays.uniforms.uLight.value = v;
  });

  useGSAP(() => {
    if (!group.current) return;
    // One slow turn on its axis after it lights, then rest: under 5s, so no pause control is owed (WCAG 2.2.2).
    gsap.to(group.current.rotation, { y: 0.55, duration: 4.4, delay: 2.4, ease: "power3.inOut", onUpdate: invalidate });
  }, []);

  return (
    <group ref={group} position={[0, -0.75, 0]} rotation={[0, -0.55, 0.12]}>
      <mesh position={[0, 1.35, -0.6]} material={mats.rays} renderOrder={-1}>
        <planeGeometry args={[4.5, 4.5]} />
      </mesh>
      {/* glass + ink outline (inverted hull) */}
      <mesh geometry={geo.glass} material={mats.outline} scale={1.035} position={[0, -0.02, 0]} />
      <mesh geometry={geo.glass} material={mats.glass} />
      <mesh geometry={geo.filament} material={mats.filament} renderOrder={10} />
      {/* filament stem */}
      <mesh position={[0, 0.3, 0]} material={mats.metal}>
        <cylinderGeometry args={[0.07, 0.16, 0.5, 24]} />
      </mesh>
      {/* screw base: shell, threads, insulator, tip */}
      <mesh position={[0, -0.3, 0]} material={mats.outline} scale={[1.06, 1.02, 1.06]}>
        <cylinderGeometry args={[0.36, 0.33, 0.62, 48]} />
      </mesh>
      <mesh position={[0, -0.3, 0]} material={mats.metal}>
        <cylinderGeometry args={[0.36, 0.33, 0.62, 48]} />
      </mesh>
      {[-0.08, -0.22, -0.36, -0.5].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.outline}>
          <torusGeometry args={[0.355, 0.035, 10, 48]} />
        </mesh>
      ))}
      <mesh position={[0, -0.68, 0]} material={mats.outline}>
        <cylinderGeometry args={[0.2, 0.14, 0.16, 32]} />
      </mesh>
      <mesh position={[0, -0.8, 0]} material={mats.metal}>
        <sphereGeometry args={[0.1, 24, 12]} />
      </mesh>
    </group>
  );
}

export default function Bulb3D({ light, onReady }: { light: { v: number }; onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLDivElement>(null);
  // Render only while the hero is on screen; a scrolled-away canvas costs nothing.
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);
  const handOver = () => {
    gsap.to(still.current, { autoAlpha: 0, duration: 0.8, ease: "power3.out" });
    onReady?.();
  };
  const dpr = typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.5 : 2);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={dpr}
        frameloop={onScreen ? "always" : "never"}
        camera={{ position: [0, 0.55, 7.2], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        aria-hidden="true"
      >
        <Bulb light={light} dpr={dpr} onReady={handOver} />
      </Canvas>
      {/* the still print sits over the canvas until every shader has compiled; a rejected shader leaves it in place */}
      <div ref={still} className="cover__poster">
        <BulbPrint lit />
      </div>
    </div>
  );
}
