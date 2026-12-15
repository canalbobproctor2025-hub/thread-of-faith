import React from "react";
import { AbsoluteFill } from "remotion";
import { Fundo as TipoFundo } from "./tipos";

type Paleta = {
  ceu: [string, string, string];
  sol: [number, number, number]; // x, y, raio
  corSol: string;
  morro1: string;
  morro2: string;
  chao: string;
  estrelas?: boolean;
};

export const PALETAS: Record<TipoFundo, Paleta> = {
  noite: { ceu: ["#0a1530", "#1b3155", "#3a4f72"], sol: [790, 330, 46], corSol: "#f4f7ff", morro1: "#22324f", morro2: "#18243b", chao: "#1a1626", estrelas: true },
  dia: { ceu: ["#4f9bb0", "#9cc9c4", "#e6e6c4"], sol: [770, 360, 70], corSol: "#fff8dc", morro1: "#7fa877", morro2: "#5f8a5c", chao: "#4a5a3a" },
  tarde: { ceu: ["#d9a184", "#efc39e", "#f6dcb8"], sol: [540, 560, 120], corSol: "#fff1d6", morro1: "#c48874", morro2: "#a66d63", chao: "#5a3a3e" },
  aurora: { ceu: ["#5f7fae", "#c7b3b8", "#f5cfa3"], sol: [540, 640, 140], corSol: "#fff6e0", morro1: "#9a7f9a", morro2: "#7a627e", chao: "#3e2e3e" },
};

// estrelas fixas (pseudoaleatórias)
const ESTRELAS = Array.from({ length: 60 }, (_, i) => ({
  x: (i * 397) % 1080,
  y: (i * 211) % 900,
  r: 1.5 + ((i * 7) % 4) * 0.6,
  f: i * 0.7,
}));

export const Fundo: React.FC<{ tipo: TipoFundo; frame: number }> = ({ tipo, frame }) => {
  const p = PALETAS[tipo];
  const [sx, sy, sr] = p.sol;
  const giro = frame * 0.08;
  const id = `f-${tipo}`;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${id}-ceu`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.ceu[0]} />
            <stop offset="0.45" stopColor={p.ceu[1]} />
            <stop offset="0.7" stopColor={p.ceu[2]} />
          </linearGradient>
          <radialGradient id={`${id}-brilho`}>
            <stop offset="0" stopColor={p.corSol} stopOpacity={0.9} />
            <stop offset="0.25" stopColor={p.corSol} stopOpacity={0.35} />
            <stop offset="1" stopColor={p.corSol} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`${id}-escuro`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#140c14" stopOpacity={0} />
            <stop offset="0.35" stopColor="#140c14" stopOpacity={0.55} />
            <stop offset="1" stopColor="#0e080e" stopOpacity={0.92} />
          </linearGradient>
          <radialGradient id={`${id}-bokeh`}>
            <stop offset="0" stopColor="#fff" stopOpacity={0.22} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill={`url(#${id}-ceu)`} />
        {p.estrelas &&
          ESTRELAS.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#fff" opacity={0.45 + 0.4 * Math.sin(frame / 14 + e.f)} />
          ))}
        {/* raios de luz */}
        <g transform={`translate(${sx} ${sy}) rotate(${giro})`} opacity={0.16}>
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d="M 0 0 L 1500 -70 L 1500 70 Z" fill={p.corSol} transform={`rotate(${(i * 360) / 14})`} />
          ))}
        </g>
        <circle cx={sx} cy={sy} r={sr * 6} fill={`url(#${id}-brilho)`} />
        <circle cx={sx} cy={sy} r={sr} fill={p.corSol} opacity={0.95} />
        {/* bokeh */}
        {[
          [180, 420, 70],
          [930, 820, 55],
          [120, 980, 40],
          [880, 200, 45],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x + Math.sin(frame / 50 + i) * 12} cy={y + Math.cos(frame / 60 + i) * 10} r={r} fill={`url(#${id}-bokeh)`} />
        ))}
        {/* morros */}
        <path d="M 0 1120 Q 260 1010 520 1090 T 1080 1060 L 1080 1920 L 0 1920 Z" fill={p.morro1} />
        <path d="M 0 1210 Q 330 1140 640 1200 T 1080 1180 L 1080 1920 L 0 1920 Z" fill={p.morro2} />
        <rect x={0} y={1400} width={1080} height={520} fill={p.chao} />
        <rect x={0} y={1150} width={1080} height={770} fill={`url(#${id}-escuro)`} />
      </svg>
    </AbsoluteFill>
  );
};
