import React from "react";
import { AbsoluteFill } from "remotion";

// Foto de perfil: um único fio dourado que entra pela esquerda, desenha a cruz e sai pela direita.
const FIO =
  "M -40 800 C 120 700 250 900 380 830 C 450 792 486 770 486 700 L 486 500 L 360 500 Q 306 500 306 446 Q 306 392 360 392 L 486 392 L 486 270 Q 486 216 540 216 Q 594 216 594 270 L 594 392 L 720 392 Q 774 392 774 446 Q 774 500 720 500 L 594 500 L 594 700 C 594 770 630 792 700 830 C 830 900 960 700 1120 800";

export const Perfil: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1080} viewBox="0 0 1080 1080">
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1530" />
          <stop offset="1" stopColor="#2f4a78" />
        </linearGradient>
        <radialGradient id="luz">
          <stop offset="0" stopColor="#fff1c9" stopOpacity={0.75} />
          <stop offset="0.4" stopColor="#ffd98a" stopOpacity={0.28} />
          <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} fill="url(#ceu)" />
      <g transform="translate(540 446)" opacity={0.13}>
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d="M 0 0 L 1100 -75 L 1100 75 Z" fill="#fff6dc" transform={`rotate(${(i * 360) / 14 + 8})`} />
        ))}
      </g>
      <circle cx={540} cy={446} r={470} fill="url(#luz)" />
      <path d={FIO} fill="none" stroke="#1a1226" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" />
      <path d={FIO} fill="none" stroke="#f7b733" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
      <path d={FIO} fill="none" stroke="#ffe09a" strokeWidth={9} strokeLinecap="round" strokeDasharray="20 24" />
    </svg>
  </AbsoluteFill>
);
