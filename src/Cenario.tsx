import React from "react";

type C = { ceu: [string, string, string]; sol?: [number, number, number, string]; m1: string; m2: string; chao: string; estrelas?: boolean };
export const CEN: Record<string, C> = {
  noite: { ceu: ["#0a1530", "#1b3155", "#4a5f88"], sol: [850, 260, 44, "#f4f7ff"], m1: "#2a3b5c", m2: "#1d2b47", chao: "#23263f", estrelas: true },
  belem: { ceu: ["#0b1233", "#24346b", "#7a6a9a"], m1: "#2c3563", m2: "#222a4f", chao: "#4a3d52", estrelas: true },
  dia: { ceu: ["#4f9bb0", "#9cc9c4", "#e6e6c4"], sol: [830, 280, 70, "#fff8dc"], m1: "#7fa877", m2: "#5f8a5c", chao: "#54693f" },
  tarde: { ceu: ["#d98a6a", "#efb98e", "#f8dfb5"], sol: [540, 640, 120, "#fff1d6"], m1: "#c48874", m2: "#a66d63", chao: "#6b4644" },
  aurora: { ceu: ["#5f7fae", "#d0b3b8", "#f9d3a3"], sol: [540, 660, 140, "#fff6e0"], m1: "#9a7f9a", m2: "#7a627e", chao: "#4c3a4c" },
  deserto: { ceu: ["#e0a25a", "#f1c98a", "#fbe7bd"], sol: [220, 300, 80, "#fff6dc"], m1: "#dba862", m2: "#c98f4c", chao: "#b57a3c" },
  ceu: { ceu: ["#f0a94a", "#fbd98f", "#fff6dc"], sol: [540, 640, 190, "#ffffff"], m1: "#fff3d6", m2: "#ffe9bd", chao: "#f6d79a" },
  mar: { ceu: ["#4f9bb0", "#a5d0cc", "#f2ecc8"], sol: [270, 300, 70, "#fff8dc"], m1: "#7fa8b0", m2: "#6a98a5", chao: "#2f7f9a" },
  tempestade: { ceu: ["#161c30", "#2c3a55", "#50627c"], m1: "#2c3a50", m2: "#243145", chao: "#1f3f5c" },
  estabulo: { ceu: ["#2c1a10", "#6a4222", "#9a6432"], m1: "#6b4526", m2: "#5a381e", chao: "#b98a44" },
  palacio: { ceu: ["#3a2030", "#7a4650", "#b5786a"], m1: "#8a5560", m2: "#74434f", chao: "#8a2f3a" },
  caverna: { ceu: ["#1b1513", "#3a2c27", "#5a463b"], m1: "#352722", m2: "#2a1e1a", chao: "#4a3830" },
  fornalha: { ceu: ["#2a0d08", "#8a2a10", "#f0752e"], m1: "#6a1f0c", m2: "#4f1608", chao: "#3a1208" },
  partido: { ceu: ["#4f7fa8", "#f0cf9a", "#fff1cc"], sol: [540, 620, 110, "#fffbe8"], m1: "#e0b878", m2: "#d3a25c", chao: "#c08f4c" },
};
const EST = Array.from({ length: 50 }, (_, i) => [(i * 397) % 1080, (i * 211) % 950, 1.6 + ((i * 7) % 4) * 0.8]);
const CASAS = [[40, 190, 230], [210, 140, 170], [330, 170, 260], [690, 160, 200], [830, 150, 280], [960, 180, 190]];

export const Cenario: React.FC<{ tipo: string; f: number; id: string }> = ({ tipo, f, id }) => {
  const p = CEN[tipo] ?? CEN.dia;
  const interno = ["estabulo", "palacio", "caverna", "fornalha"].includes(tipo);
  const mar = tipo === "mar" || tipo === "tempestade";
  const [sx, sy, sr, sc] = p.sol ?? [540, interno ? 60 : 420, 0, "#ffe9b0"];
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.ceu[0]} /><stop offset="0.4" stopColor={p.ceu[1]} /><stop offset="0.68" stopColor={p.ceu[2]} />
        </linearGradient>
        <radialGradient id={`${id}b`}>
          <stop offset="0" stopColor={sc} stopOpacity={0.8} /><stop offset="0.3" stopColor={sc} stopOpacity={0.3} /><stop offset="1" stopColor={sc} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id})`} />
      {p.estrelas && EST.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.5 + 0.4 * Math.sin(f / 14 + i)} />)}
      <g transform={`translate(${sx} ${sy}) rotate(${f * 0.12})`} opacity={interno ? 0.09 : 0.15}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 0 L 1700 -85 L 1700 85 Z" fill={sc} transform={`rotate(${i * 30})`} />)}
      </g>
      <circle cx={sx} cy={sy} r={Math.max(sr * 5, 480)} fill={`url(#${id}b)`} />
      {sr > 0 && <circle cx={sx} cy={sy} r={sr} fill={sc} />}
      {tipo === "estabulo" && (
        <g>
          {[60, 300, 780, 1020].map((x) => <rect key={x} x={x - 24} y={-50} width={48} height={1480} fill="#4a2c16" opacity={0.75} />)}
          <rect x={-50} y={380} width={1180} height={54} fill="#4a2c16" opacity={0.8} />
          <path d="M -50 430 L 250 -60 M 1130 430 L 830 -60" stroke="#4a2c16" strokeWidth={44} opacity={0.8} />
          <path d="M 420 -50 L 660 -50 L 930 1500 L 150 1500 Z" fill="#ffe9a8" opacity={0.2 + Math.sin(f / 25) * 0.04} />
        </g>
      )}
      {tipo === "palacio" && (
        <g>
          <path d="M 180 0 Q 350 330 190 620 M 900 0 Q 730 330 890 620" fill="none" stroke="#a83a4a" strokeWidth={70} opacity={0.7} />
          {[90, 990].map((x) => (
            <g key={x}><rect x={x - 65} y={260} width={130} height={1160} fill="#c9a06a" /><rect x={x - 90} y={215} width={180} height={60} fill="#e0bd84" /><path d={`M ${x - 22} 280 V 1410 M ${x + 22} 280 V 1410`} stroke="#a37c4c" strokeWidth={8} /></g>
          ))}
        </g>
      )}
      {tipo === "caverna" && <path d="M -100 -100 H 1180 V 900 Q 1000 500 800 360 Q 540 230 280 360 Q 80 500 -100 900 Z" fill="#0e0a09" opacity={0.75} />}
      {!interno && !mar && tipo !== "ceu" && (
        <g>
          <path d="M -200 1120 Q 260 1000 520 1090 T 1280 1050 V 2100 H -200 Z" fill={p.m1} />
          <path d="M -200 1220 Q 330 1140 640 1200 T 1280 1170 V 2100 H -200 Z" fill={p.m2} />
        </g>
      )}
      {tipo === "belem" && (
        <g fill="#1a2148">
          {CASAS.map(([x, w, h], i) => (
            <g key={i}><rect x={x} y={1240 - h} width={w} height={h + 160} /><rect x={x + w / 2 - 17} y={1240 - h + 45} width={34} height={46} rx={6} fill="#ffcf5a" opacity={0.8 + Math.sin(f / 10 + i) * 0.2} /></g>
          ))}
        </g>
      )}
      {tipo === "ceu" && (
        <g fill="#fffaf0">{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={i * 115 - 30 + Math.sin(f / 40 + i) * 12} cy={1440 + (i % 3) * 45} r={165} opacity={0.9} />)}</g>
      )}
      <rect x={-200} y={mar ? 1230 : 1400} width={1480} height={900} fill={p.chao} />
      {tipo === "partido" && [-1, 1].map((l) => (
        <g key={l} transform={`translate(540 0) scale(${l} 1)`}>
          <path d={`M 300 1560 Q ${330 + Math.sin(f / 9) * 14} 900 ${400 + Math.sin(f / 13) * 12} 480 Q 560 380 760 460 V 2100 H 240 Z`} fill="#2f7fa5" stroke="#dff3f7" strokeWidth={14} />
          <path d="M 400 1500 Q 420 1000 490 600 M 510 1500 Q 530 1050 590 640" fill="none" stroke="#6fb5d0" strokeWidth={12} />
        </g>
      ))}
    </g>
  );
};

// ondas na frente dos barcos
export const Ondas: React.FC<{ tipo: string; f: number }> = ({ tipo, f }) => {
  const t = tipo === "tempestade";
  const a = t ? 46 : 18;
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const y = 1385 + k * 85;
        const dx = Math.sin(f / (t ? 7 : 15) + k) * 55;
        const d = `M -300 ${y} ` + Array.from({ length: 9 }, (_, i) => `Q ${-200 + i * 200 + dx} ${y - a * (i % 2 ? 1 : -1)} ${-100 + i * 200 + dx} ${y}`).join(" ") + " V 2100 H -300 Z";
        return <path key={k} d={d} fill={(t ? ["#2f5878", "#264a68", "#1d3b55"] : ["#3f93ad", "#32839e", "#27718b"])[k]} stroke="#ffffff55" strokeWidth={6} />;
      })}
    </g>
  );
};
