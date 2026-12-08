// Small woodcut plates: ink strokes carry the form, a hatch pattern carries the tone.
import type { ReactNode } from "react";

function Plate({ id, children, label }: { id: string; children: ReactNode; label?: string }) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <pattern id={`h-${id}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="2.2" />
        </pattern>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

const H = (id: string) => `url(#h-${id})`;

export const plates: Record<string, (id: string) => ReactNode> = {
  // Casa com o fio entrando
  casa: (id) => (
    <Plate id={id}>
      <path d="M10 30 32 12l22 18" />
      <path d="M16 26v26h32V26" />
      <rect x="27" y="36" width="10" height="16" fill={H(id)} />
      <path d="M54 8c-6 4-9 10-9 18" />
    </Plate>
  ),
  // Quadro de disjuntores
  quadro: (id) => (
    <Plate id={id}>
      <rect x="12" y="8" width="40" height="48" />
      <rect x="12" y="8" width="40" height="10" fill={H(id)} />
      {[20, 28, 36, 44].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="26" width="6" height="12" />
          <line x1={x} y1="29" x2={x} y2="33" />
        </g>
      ))}
      <path d="M18 46h28" />
    </Plate>
  ),
  // Chave de fenda e alicate
  manutencao: (id) => (
    <Plate id={id}>
      <path d="M14 50 36 28" />
      <rect x="34" y="12" width="8" height="20" transform="rotate(45 38 22)" fill={H(id)} />
      <path d="M44 50 30 36M50 44 36 30" />
      <path d="M30 36c-4-4-4-8 0-10M36 30c4-4 8-4 10 0" />
    </Plate>
  ),
  // Lâmpada acesa
  iluminacao: (id) => (
    <Plate id={id}>
      <path d="M24 38c-6-4-8-9-8-14a16 16 0 0 1 32 0c0 5-2 10-8 14v6H24z" />
      <path d="M24 44h16v8H24z" fill={H(id)} />
      <path d="M28 30l4 6 4-6" />
      <path d="M32 4v4M8 24h4M52 24h4M14 8l3 3M50 8l-3 3" />
    </Plate>
  ),
  // Tomada
  tomada: (id) => (
    <Plate id={id}>
      <rect x="12" y="12" width="40" height="40" rx="4" />
      <circle cx="32" cy="32" r="12" fill={H(id)} />
      <circle cx="27" cy="32" r="2" fill="currentColor" />
      <circle cx="37" cy="32" r="2" fill="currentColor" />
    </Plate>
  ),
  // Prédio de condomínio
  condominio: (id) => (
    <Plate id={id}>
      <rect x="16" y="8" width="24" height="48" />
      <rect x="40" y="24" width="12" height="32" fill={H(id)} />
      {[16, 26, 36, 46].map((y) => (
        <g key={y}>
          <rect x="21" y={y - 2} width="5" height="5" />
          <rect x="30" y={y - 2} width="5" height="5" />
        </g>
      ))}
      <path d="M8 56h48" />
    </Plate>
  ),
  // Relógio: emergência em horário comercial
  horario: (id) => (
    <Plate id={id}>
      <circle cx="32" cy="34" r="20" />
      <path d="M32 34V22M32 34l9 6" />
      <path d="M22 8h20" />
      <path d="M32 14a20 20 0 0 1 20 20H32z" fill={H(id)} stroke="none" />
    </Plate>
  ),
};

export function WoodcutPlate({ name, id }: { name: keyof typeof plates; id: string }) {
  return <>{plates[name](id)}</>;
}

// The lit bulb as a still print: the poster under the 3D canvas, the reduced-motion and no-WebGL view.
export function BulbPrint({ lit = true }: { lit?: boolean }) {
  return (
    <svg viewBox="0 0 400 520" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="bp-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#899596" strokeWidth="2.4" />
        </pattern>
        <pattern id="bp-x" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#899596" strokeWidth="2.4" />
        </pattern>
        <clipPath id="bp-glass">
          <path d="M152 330c-34-26-62-62-62-112a110 110 0 0 1 220 0c0 50-28 86-62 112v24H152z" />
        </clipPath>
      </defs>
      {lit &&
        Array.from({ length: 28 }, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          const a2 = a + Math.PI / 28;
          const r1 = 138, r2 = 196, cx = 200, cy = 218;
          const P = (r: number, t: number) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
          return (
            <path
              key={i}
              d={`M${P(r1, a)}L${P(r2, a)}L${P(r2, a2)}L${P(r1, a2)}Z`}
              fill="#c4cccd"
            />
          );
        })}
      <path d="M152 330c-34-26-62-62-62-112a110 110 0 0 1 220 0c0 50-28 86-62 112v24H152z" fill={lit ? "#ece6d6" : "#353839"} stroke="#c4cccd" strokeWidth="6" />
      <g clipPath="url(#bp-glass)">
        <path d="M250 120c40 20 60 70 50 120-8 40-30 70-52 90h60V100z" fill="url(#bp-h)" />
        {!lit && <path d="M90 100h220v260H90z" fill="url(#bp-x)" opacity=".5" />}
      </g>
      <path d="M176 336V262l-12-36 18 14 18-22 18 22 18-14-12 36v74" fill="none" stroke="#353839" strokeWidth="5" strokeLinejoin="round" />
      <rect x="148" y="352" width="104" height="80" fill="url(#bp-h)" stroke="#c4cccd" strokeWidth="6" />
      {[372, 392, 412].map((y) => (
        <line key={y} x1="146" y1={y} x2="254" y2={y} stroke="#c4cccd" strokeWidth="6" />
      ))}
      <path d="M170 432h60l-10 28h-40z" fill="#c4cccd" />
      <circle cx="200" cy="470" r="10" fill="#c4cccd" />
    </svg>
  );
}
