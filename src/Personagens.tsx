import React from "react";
import { Ator, Pose } from "./tipos";

// Personagens em desenho 2D simples (estilo cartoon chapado, contorno escuro).
// Origem = centro dos pés. Uma pessoa normal tem ~370 de altura antes da escala.

const CONTORNO = "#2a1c18";
const SW = 5;

type Visual = {
  pele: string;
  roupa: string;
  faixa: string;
  cabelo: string;
  barba?: boolean;
  coroa?: boolean;
  capacete?: boolean;
  armadura?: boolean;
  cabeloLongo?: boolean;
  bravo?: boolean;
  lanca?: boolean;
};

const ANGULOS: Record<Pose, [number, number]> = {
  // [braço esquerdo (da tela), braço direito] — 0 = pendurado; + gira para fora à esquerda, - para fora à direita
  normal: [14, -14],
  aponta: [14, -92],
  ceu: [150, -150],
  funda: [14, -168],
  grita: [55, -55],
  ri: [30, -30],
};

const Braco: React.FC<{ x: number; ang: number; cor: string; pele: string }> = ({ x, ang, cor, pele }) => (
  <g transform={`translate(${x} -228) rotate(${ang})`}>
    <rect x={-18} y={-6} width={36} height={140} rx={18} fill={cor} stroke={CONTORNO} strokeWidth={SW} />
    <circle cx={0} cy={140} r={19} fill={pele} stroke={CONTORNO} strokeWidth={SW} />
  </g>
);

export const Pessoa: React.FC<{
  v: Visual;
  pose?: Pose;
  olhar?: number;
  olhosFechados?: boolean;
  piscar?: boolean;
  funda?: number; // giro da funda (graus)
  pao?: boolean;
}> = ({ v, pose = "normal", olhar = 0, olhosFechados, piscar, funda = 0, pao }) => {
  const [aE, aD] = ANGULOS[pose];
  const dx = olhar !== 0 ? 6 : 0;
  const boca = pose === "grita" || pose === "ri";
  const fechado = olhosFechados || piscar;
  const hy = -300; // centro da cabeça
  return (
    <g>
      {/* lança atrás do corpo */}
      {v.lanca && (
        <g>
          <rect x={84} y={-600} width={14} height={610} rx={6} fill="#7a5532" stroke={CONTORNO} strokeWidth={SW} />
          <path d="M 91 -680 L 112 -598 L 70 -598 Z" fill="#c9ccd2" stroke={CONTORNO} strokeWidth={SW} />
        </g>
      )}
      <Braco x={-50} ang={aE} cor={v.roupa} pele={v.pele} />
      {/* pés */}
      <ellipse cx={-30} cy={0} rx={26} ry={11} fill="#4a3022" stroke={CONTORNO} strokeWidth={SW} />
      <ellipse cx={30} cy={0} rx={26} ry={11} fill="#4a3022" stroke={CONTORNO} strokeWidth={SW} />
      {/* túnica */}
      <path d="M -52 -240 Q 0 -256 52 -240 L 80 -10 Q 0 4 -80 -10 Z" fill={v.roupa} stroke={CONTORNO} strokeWidth={SW} strokeLinejoin="round" />
      {v.armadura && (
        <g>
          <path d="M -54 -236 Q 0 -250 54 -236 L 62 -120 Q 0 -104 -62 -120 Z" fill="#b8874a" stroke={CONTORNO} strokeWidth={SW} />
          <path d="M -30 -200 Q 0 -190 30 -200 M -36 -160 Q 0 -150 36 -160" stroke="#7d5a2c" strokeWidth={5} fill="none" />
          {[-60, -30, 0, 30].map((x) => (
            <rect key={x} x={x} y={-112} width={30} height={60} rx={6} fill="#a87a40" stroke={CONTORNO} strokeWidth={4} />
          ))}
        </g>
      )}
      {!v.armadura && <rect x={-66} y={-132} width={132} height={20} rx={6} fill={v.faixa} stroke={CONTORNO} strokeWidth={4} />}
      {/* cabelo longo atrás */}
      {v.cabeloLongo && <path d={`M -64 ${hy} Q -78 ${hy + 110} -48 ${hy + 128} L 48 ${hy + 128} Q 78 ${hy + 110} 64 ${hy} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={SW} />}
      {/* cabeça */}
      <circle cx={0} cy={hy} r={64} fill={v.pele} stroke={CONTORNO} strokeWidth={SW} />
      {/* cabelo */}
      {!v.capacete && (
        <path d={`M -64 ${hy + 4} Q -66 ${hy - 70} 0 ${hy - 68} Q 66 ${hy - 70} 64 ${hy + 4} Q 50 ${hy - 34} 0 ${hy - 36} Q -50 ${hy - 34} -64 ${hy + 4} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={4} />
      )}
      {v.barba && (
        <path d={`M -58 ${hy + 12} Q -54 ${hy + 78} 0 ${hy + 84} Q 54 ${hy + 78} 58 ${hy + 12} Q 40 ${hy + 46} 0 ${hy + 48} Q -40 ${hy + 46} -58 ${hy + 12} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={4} />
      )}
      {/* olhos */}
      {fechado ? (
        <g stroke={CONTORNO} strokeWidth={5} fill="none" strokeLinecap="round">
          <path d={`M -36 ${hy + 2} Q -24 ${hy + 12} -12 ${hy + 2}`} />
          <path d={`M 12 ${hy + 2} Q 24 ${hy + 12} 36 ${hy + 2}`} />
        </g>
      ) : (
        <g>
          {[-24, 24].map((ex) => (
            <g key={ex}>
              <ellipse cx={ex} cy={hy} rx={14} ry={17} fill="#fff" stroke={CONTORNO} strokeWidth={3.5} />
              <circle cx={ex + dx} cy={hy + 3} r={7.5} fill="#1d1410" />
            </g>
          ))}
        </g>
      )}
      {v.bravo && (
        <g stroke={CONTORNO} strokeWidth={7} strokeLinecap="round">
          <line x1={-40} y1={hy - 30} x2={-10} y2={hy - 20} />
          <line x1={40} y1={hy - 30} x2={10} y2={hy - 20} />
        </g>
      )}
      {/* boca */}
      {boca ? (
        <ellipse cx={0} cy={hy + 36} rx={pose === "ri" ? 18 : 13} ry={pose === "ri" ? 11 : 14} fill="#5a1d1d" stroke={CONTORNO} strokeWidth={3.5} />
      ) : (
        !v.barba && <path d={`M -15 ${hy + 32} Q 0 ${hy + 44} 15 ${hy + 32}`} stroke={CONTORNO} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
      {v.coroa && (
        <path d={`M -46 ${hy - 50} L -52 ${hy - 104} L -26 ${hy - 76} L 0 ${hy - 112} L 26 ${hy - 76} L 52 ${hy - 104} L 46 ${hy - 50} Z`} fill="#f2c230" stroke={CONTORNO} strokeWidth={SW} strokeLinejoin="round" />
      )}
      {v.capacete && (
        <g>
          <path d={`M -68 ${hy - 4} Q -70 ${hy - 82} 0 ${hy - 84} Q 70 ${hy - 82} 68 ${hy - 4} Z`} fill="#b8874a" stroke={CONTORNO} strokeWidth={SW} />
          <rect x={-8} y={hy - 120} width={16} height={40} rx={5} fill="#9c2b2b" stroke={CONTORNO} strokeWidth={4} />
        </g>
      )}
      <Braco x={50} ang={aD} cor={v.roupa} pele={v.pele} />
      {pose === "funda" && (
        <g transform={`translate(50 -228) rotate(${aD}) translate(0 140) rotate(${funda})`}>
          <path d="M 0 0 Q 30 40 0 90" stroke="#6b4a2a" strokeWidth={5} fill="none" />
          <ellipse cx={0} cy={92} rx={14} ry={10} fill="#6b4a2a" stroke={CONTORNO} strokeWidth={3} />
        </g>
      )}
      {pao && (
        <g transform="translate(-92 -100)">
          <ellipse cx={0} cy={0} rx={44} ry={26} fill="#d79a52" stroke={CONTORNO} strokeWidth={SW} />
          <path d="M -20 -8 Q -14 -2 -20 6 M 0 -10 Q 6 -2 0 8 M 20 -8 Q 26 -2 20 6" stroke="#9c6430" strokeWidth={4} fill="none" />
        </g>
      )}
    </g>
  );
};

export const VISUAIS: Record<string, { v: Visual; tam: number }> = {
  davi: { v: { pele: "#a86b45", roupa: "#d2a96a", faixa: "#5f8a4a", cabelo: "#3a2418" }, tam: 0.9 },
  golias: { v: { pele: "#8a5a3c", roupa: "#7a3b2e", faixa: "#3d2a1d", cabelo: "#22150f", barba: true, capacete: true, armadura: true, bravo: true, lanca: true }, tam: 1.85 },
  saul: { v: { pele: "#9a6240", roupa: "#6b3f8f", faixa: "#e2b33a", cabelo: "#2c1b12", barba: true, coroa: true }, tam: 1.0 },
  pessoa: { v: { pele: "#a86b45", roupa: "#3f7f8c", faixa: "#e7c27a", cabelo: "#2c1b12", cabeloLongo: true }, tam: 0.95 },
  soldado: { v: { pele: "#9a6240", roupa: "#8a6a3c", faixa: "#4a3a2a", cabelo: "#2c1b12", capacete: true }, tam: 1.0 },
};

const CORES_MULTIDAO = ["#7f9c6a", "#c89a5a", "#6a7fa8", "#a86a5a", "#8a6aa0", "#5f8f8f", "#b5a06a", "#9a7a5a"];
const PELES = ["#a86b45", "#8a5a3c", "#b9805a", "#7a4c32"];

export const Multidao: React.FC<{ qtd: number; capacete?: boolean; olhar?: number; tremer: number }> = ({ qtd, capacete, olhar = 0, tremer }) => {
  const itens = Array.from({ length: qtd }, (_, i) => {
    const fila = i % 2;
    const col = Math.floor(i / 2);
    const total = Math.ceil(qtd / 2);
    const x = (col - (total - 1) / 2) * 150 + (fila ? 75 : 0);
    return { i, x, y: fila ? -90 : 0, fila };
  }).sort((a, b) => a.y - b.y);
  return (
    <g>
      {itens.map(({ i, x, y }) => (
        <g key={i} transform={`translate(${x + Math.sin(tremer * 1.7 + i * 1.3) * 3} ${y})`}>
          <Pessoa
            v={{ pele: PELES[i % PELES.length], roupa: CORES_MULTIDAO[i % CORES_MULTIDAO.length], faixa: "#3d2a1d", cabelo: "#2a1a12", capacete, barba: i % 3 === 0 }}
            olhar={olhar}
          />
        </g>
      ))}
    </g>
  );
};
