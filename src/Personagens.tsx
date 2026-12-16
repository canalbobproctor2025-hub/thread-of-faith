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
  veu?: string;
  turbante?: string;
  nemes?: boolean;
  asas?: boolean;
  aureola?: boolean;
  barbaLonga?: boolean;
  manto?: string;
  rosto?: string;
};

const ANGULOS: Record<Pose, [number, number]> = {
  // [braço esquerdo (da tela), braço direito] — 0 = pendurado; + gira para fora à esquerda, - para fora à direita
  normal: [14, -14],
  aponta: [14, -92],
  ceu: [150, -150],
  funda: [14, -168],
  grita: [55, -55],
  ri: [30, -30],
  reza: [-22, 22],
  segura: [-48, 48],
  abre: [75, -75],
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
  bate?: number;
}> = ({ v, pose = "normal", olhar = 0, olhosFechados, piscar, funda = 0, pao, bate }) => {
  const [aE, aD] = ANGULOS[pose];
  const dx = olhar !== 0 ? 6 : 0;
  const boca = pose === "grita" || pose === "ri";
  const fechado = olhosFechados || piscar || pose === "reza";
  const frente = pose === "reza" || pose === "segura";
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
      {v.asas && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 30} -215) scale(${l} 1) rotate(${Math.sin((bate ?? 0) / 9) * 7})`}>
          <path d="M 0 0 C 60 -130 190 -190 270 -150 C 250 -110 250 -95 262 -70 C 232 -55 232 -40 236 -15 C 200 -8 195 10 190 35 C 150 30 140 50 125 75 C 80 70 30 60 0 40 Z" fill="#fffaf0" stroke={CONTORNO} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 40 -20 C 100 -70 170 -100 235 -105 M 45 5 C 100 -25 160 -42 215 -42 M 50 30 C 90 15 130 8 170 10" stroke="#dcc9a0" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {v.aureola && <ellipse cx={0} cy={-392} rx={52} ry={13} fill="none" stroke="#ffd966" strokeWidth={9} />}
      {v.veu && <path d="M -74 -300 Q -78 -382 0 -384 Q 78 -382 74 -300 L 88 -150 Q 0 -128 -88 -150 Z" fill={v.veu} stroke={CONTORNO} strokeWidth={SW} />}
      {!frente && <Braco x={-50} ang={aE} cor={v.roupa} pele={v.pele} />}
      {/* cabelo longo atrás */}
      {v.cabeloLongo && <path d={`M -64 ${hy} Q -78 ${hy + 110} -48 ${hy + 128} L 48 ${hy + 128} Q 78 ${hy + 110} 64 ${hy} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={SW} />}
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
      {v.manto && <path d="M -52 -240 Q -20 -250 -8 -240 L -22 -4 Q -60 0 -80 -10 Z" fill={v.manto} stroke={CONTORNO} strokeWidth={4} />}
      {!v.armadura && <rect x={-66} y={-132} width={132} height={20} rx={6} fill={v.faixa} stroke={CONTORNO} strokeWidth={4} />}
      {/* cabeça */}
      <circle cx={0} cy={hy} r={64} fill={v.pele} stroke={CONTORNO} strokeWidth={SW} />
      {/* cabelo */}
      {!v.capacete && (
        <path d={`M -64 ${hy + 4} Q -66 ${hy - 70} 0 ${hy - 68} Q 66 ${hy - 70} 64 ${hy + 4} Q 50 ${hy - 34} 0 ${hy - 36} Q -50 ${hy - 34} -64 ${hy + 4} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={4} />
      )}
      {v.barba && (
        <path d={`M -58 ${hy + 12} Q -54 ${hy + 78} 0 ${hy + 84} Q 54 ${hy + 78} 58 ${hy + 12} Q 40 ${hy + 46} 0 ${hy + 48} Q -40 ${hy + 46} -58 ${hy + 12} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={4} />
      )}
      {v.barbaLonga && <path d={`M -56 ${hy + 14} Q -50 ${hy + 130} 0 ${hy + 160} Q 50 ${hy + 130} 56 ${hy + 14} Q 38 ${hy + 48} 0 ${hy + 50} Q -38 ${hy + 48} -56 ${hy + 14} Z`} fill={v.cabelo} stroke={CONTORNO} strokeWidth={4} />}
      {v.veu && <path d={`M -66 ${hy + 40} Q -82 ${hy - 78} 0 ${hy - 80} Q 82 ${hy - 78} 66 ${hy + 40} Q 60 ${hy - 40} 0 ${hy - 42} Q -60 ${hy - 40} -66 ${hy + 40} Z`} fill={v.veu} stroke={CONTORNO} strokeWidth={4} />}
      {v.turbante && <g><path d={`M -70 ${hy - 14} Q -84 ${hy - 92} 0 ${hy - 98} Q 84 ${hy - 92} 70 ${hy - 14} Q 0 ${hy - 46} -70 ${hy - 14} Z`} fill={v.turbante} stroke={CONTORNO} strokeWidth={SW} /><path d={`M -60 ${hy - 40} Q 0 ${hy - 90} 62 ${hy - 44}`} stroke="#00000033" strokeWidth={6} fill="none" /><circle cx={0} cy={hy - 60} r={10} fill="#f2c230" stroke={CONTORNO} strokeWidth={4} /></g>}
      {v.nemes && <g><path d={`M -66 ${hy - 10} Q -70 ${hy - 84} 0 ${hy - 86} Q 70 ${hy - 84} 66 ${hy - 10} L 92 ${hy + 90} L 58 ${hy + 90} L 60 ${hy - 10} Q 0 ${hy - 44} -60 ${hy - 10} L -58 ${hy + 90} L -92 ${hy + 90} Z`} fill="#e8b93c" stroke={CONTORNO} strokeWidth={SW} strokeLinejoin="round" /><path d={`M -78 ${hy + 20} L -60 ${hy + 20} M -84 ${hy + 50} L -60 ${hy + 50} M 78 ${hy + 20} L 60 ${hy + 20} M 84 ${hy + 50} L 60 ${hy + 50}`} stroke="#2f5fa8" strokeWidth={9} /></g>}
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
        !v.barba && !v.barbaLonga && <path d={`M -15 ${hy + 34} Q 0 ${hy + (pose === "reza" ? 33 : 46)} 15 ${hy + 34}`} stroke={CONTORNO} strokeWidth={4.5} fill="none" strokeLinecap="round" />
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
      {frente && <Braco x={-50} ang={aE} cor={v.roupa} pele={v.pele} />}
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
  maria: { v: { pele: "#c08a62", roupa: "#e9dcc4", faixa: "#4f86b8", cabelo: "#3a2418", cabeloLongo: true, veu: "#4f86b8" }, tam: 0.92 },
  jose: { v: { pele: "#a86b45", roupa: "#8a5a36", faixa: "#d9b36a", cabelo: "#2c1b12", barba: true, manto: "#b98a52" }, tam: 1.0 },
  anjo: { v: { pele: "#d9a577", roupa: "#fffaf0", faixa: "#f2c230", cabelo: "#b9802e", asas: true, aureola: true }, tam: 1.0 },
  jesus: { v: { pele: "#b07850", roupa: "#f6efe0", faixa: "#b5423a", cabelo: "#3a2418", cabeloLongo: true, barba: true, manto: "#b5423a", aureola: true }, tam: 1.05 },
  pastor: { v: { pele: "#a86b45", roupa: "#9a7448", faixa: "#4a3a2a", cabelo: "#2c1b12", barba: true, veu: "#d8c7a0" }, tam: 0.95 },
  pastorzinho: { v: { pele: "#b9805a", roupa: "#6f8f5f", faixa: "#4a3a2a", cabelo: "#3a2418" }, tam: 0.68 },
  mago1: { v: { pele: "#8a5a3c", roupa: "#6b3f8f", faixa: "#e2b33a", cabelo: "#2c1b12", barba: true, turbante: "#e2b33a", manto: "#8f5fb5" }, tam: 1.0 },
  mago2: { v: { pele: "#c08a62", roupa: "#2f7a6b", faixa: "#e2b33a", cabelo: "#e8e4da", barbaLonga: true, coroa: true, manto: "#49a08e" }, tam: 1.0 },
  mago3: { v: { pele: "#6f452e", roupa: "#a83a3a", faixa: "#e2b33a", cabelo: "#1d120c", turbante: "#f1e3c0", manto: "#c95f4a" }, tam: 1.0 },
  herodes: { v: { pele: "#b07850", roupa: "#7a1f2b", faixa: "#e2b33a", cabelo: "#1d120c", barba: true, coroa: true, bravo: true, manto: "#3a1420" }, tam: 1.08 },
  rei: { v: { pele: "#9a6240", roupa: "#274f86", faixa: "#e2b33a", cabelo: "#1d120c", barba: true, coroa: true, manto: "#3d74bd" }, tam: 1.05 },
  rainha: { v: { pele: "#c08a62", roupa: "#a8467a", faixa: "#e2b33a", cabelo: "#2c1b12", cabeloLongo: true, coroa: true }, tam: 0.95 },
  velho: { v: { pele: "#b07850", roupa: "#7d6a52", faixa: "#d9b36a", cabelo: "#ece8de", barbaLonga: true }, tam: 0.98 },
  velha: { v: { pele: "#b9805a", roupa: "#6a5f7a", faixa: "#b9a67a", cabelo: "#ece8de", veu: "#cfc6b4" }, tam: 0.88 },
  moises: { v: { pele: "#a86b45", roupa: "#a5463a", faixa: "#e7d3a0", cabelo: "#cfc8ba", barbaLonga: true, manto: "#e7d3a0" }, tam: 1.04 },
  farao: { v: { pele: "#8a5a3c", roupa: "#f1e7cf", faixa: "#2f5fa8", cabelo: "#1d120c", nemes: true, bravo: true }, tam: 1.05 },
  homem: { v: { pele: "#a86b45", roupa: "#4f7a94", faixa: "#d9b36a", cabelo: "#2c1b12", barba: true }, tam: 1.0 },
  homem2: { v: { pele: "#8a5a3c", roupa: "#a86a3c", faixa: "#3d2a1d", cabelo: "#1d120c", barba: true }, tam: 1.0 },
  mulher: { v: { pele: "#b9805a", roupa: "#a85f6a", faixa: "#e7c27a", cabelo: "#2c1b12", cabeloLongo: true, veu: "#d8a0a0" }, tam: 0.93 },
  mulher2: { v: { pele: "#8a5a3c", roupa: "#5f8f6a", faixa: "#e7c27a", cabelo: "#1d120c", cabeloLongo: true }, tam: 0.93 },
  menino: { v: { pele: "#b07850", roupa: "#e9dcc4", faixa: "#b5423a", cabelo: "#3a2418" }, tam: 0.66 },
  jovem: { v: { pele: "#a86b45", roupa: "#3f6fa8", faixa: "#e7c27a", cabelo: "#2c1b12" }, tam: 0.95 },
  sansao: { v: { pele: "#a86b45", roupa: "#8a3f2a", faixa: "#e2b33a", cabelo: "#2c1b12", cabeloLongo: true, barba: true }, tam: 1.2 },
  adao: { v: { pele: "#a86b45", roupa: "#5f8a3f", faixa: "#3f6a2a", cabelo: "#2c1b12", barba: true }, tam: 1.0 },
  eva: { v: { pele: "#b9805a", roupa: "#6f9a4a", faixa: "#3f6a2a", cabelo: "#4a2c1a", cabeloLongo: true }, tam: 0.93 },
  lazaro: { v: { pele: "#b07850", roupa: "#efe8d8", faixa: "#cfc3a8", cabelo: "#2c1b12", veu: "#efe8d8" }, tam: 1.0 },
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
