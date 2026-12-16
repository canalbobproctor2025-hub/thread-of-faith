import React from "react";

// Objetos, animais e efeitos. Origem: base (chão) para coisas no chão; centro para coisas no ar.
const K = "#2a1c18";
const st = { stroke: K, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type P = { f: number; dur: number; txt?: string; v?: string };
type O = React.FC<P>;
const s = Math.sin;
const prog = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));

const Ovelha: O = ({ f }) => (
  <g transform={`translate(0 ${-Math.abs(s(f / 16)) * 5})`}>
    {[-45, -18, 22, 48].map((x) => <rect key={x} x={x - 8} y={-45} width={16} height={45} rx={6} fill="#4a3a32" {...st} />)}
    {[[-50, -85, 42], [0, -105, 50], [48, -88, 42], [0, -70, 50]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fbf6ea" {...st} />)}
    <ellipse cx={0} cy={-84} rx={74} ry={40} fill="#fbf6ea" />
    <ellipse cx={92} cy={-118} rx={30} ry={36} fill="#4a3a32" {...st} />
    <circle cx={92} cy={-152} r={20} fill="#fbf6ea" {...st} />
    <circle cx={100} cy={-122} r={7} fill="#fff" />
    <circle cx={102} cy={-121} r={3.5} fill="#111" />
  </g>
);
const Jumento: O = ({ f }) => (
  <g>
    {[-85, -50, 50, 85].map((x) => <rect key={x} x={x - 12} y={-110} width={24} height={110} rx={9} fill="#8d7d70" {...st} />)}
    <path d="M -120 -190 Q 0 -230 110 -195 L 110 -95 Q 0 -70 -120 -95 Z" fill="#a39385" {...st} />
    <path d="M 70 -190 L 130 -310 L 185 -280 L 120 -130 Z" fill="#a39385" {...st} />
    <g transform={`rotate(${s(f / 20) * 4} 150 -300)`}>
      <path d="M 120 -330 L 105 -410 L 140 -345 M 150 -345 L 155 -425 L 178 -340" fill="#a39385" {...st} />
      <path d="M 110 -335 Q 165 -370 200 -320 L 250 -255 Q 245 -225 215 -232 L 130 -275 Z" fill="#a39385" {...st} />
      <ellipse cx={234} cy={-246} rx={22} ry={16} fill="#e0d4c6" {...st} />
      <circle cx={172} cy={-310} r={11} fill="#fff" {...st} strokeWidth={3} />
      <circle cx={175} cy={-309} r={5.5} fill="#111" />
    </g>
    <path d="M -120 -180 Q -165 -150 -150 -80" fill="none" {...st} strokeWidth={9} />
  </g>
);
const Camelo: O = ({ f }) => (
  <g transform={`translate(0 ${s(f / 10) * 5})`}>
    {[-85, -55, 50, 80].map((x, i) => <rect key={x} x={x - 11} y={-150} width={22} height={150} rx={9} fill="#c08f52" {...st} transform={`rotate(${s(f / 9 + i * 1.6) * 7} ${x} -150)`} />)}
    <path d="M -125 -170 Q -110 -250 -60 -240 Q -30 -340 20 -255 Q 90 -260 115 -190 Q 110 -120 0 -125 Q -110 -120 -125 -170 Z" fill="#d6a564" {...st} />
    <path d="M -60 -245 Q -20 -300 40 -250 L 55 -180 L -70 -180 Z" fill="#a83a3a" {...st} />
    <path d="M -66 -200 L 52 -200" stroke="#f2c230" strokeWidth={9} />
    <path d="M 95 -215 Q 165 -220 160 -330 L 195 -330 Q 210 -190 110 -160 Z" fill="#d6a564" {...st} />
    <path d="M 150 -365 Q 190 -385 215 -352 L 255 -330 Q 250 -305 215 -310 L 155 -320 Z" fill="#d6a564" {...st} />
    <circle cx={195} cy={-350} r={6} fill="#111" />
  </g>
);
const Leao: O = ({ f, v }) => (
  <g>
    <path d="M -110 -40 Q -190 -60 -180 -130" fill="none" stroke="#d29a3f" strokeWidth={14} />
    <circle cx={-180} cy={-135} r={17} fill="#8a4f1f" {...st} />
    <ellipse cx={-30} cy={-70} rx={115} ry={66} fill="#dba64a" {...st} />
    {[30, 75].map((x) => <rect key={x} x={x - 17} y={-60} width={34} height={60} rx={14} fill="#dba64a" {...st} />)}
    <g transform={`translate(55 -150) rotate(${s(f / 22) * 2})`}>
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={0} cy={-74} rx={27} ry={34} fill="#8a4f1f" {...st} transform={`rotate(${i * 30})`} />)}
      <circle r={66} fill="#e4b35a" {...st} />
      {v === "bravo" ? (
        <g>
          <circle cx={-23} cy={0} r={8} fill="#111" /><circle cx={23} cy={0} r={8} fill="#111" />
          <path d="M -38 -22 L -12 -10 M 38 -22 L 12 -10" {...st} strokeWidth={8} />
          <path d="M -26 26 Q 0 14 26 26 Q 22 54 0 54 Q -22 54 -26 26 Z" fill="#6a1c1c" {...st} />
          <path d="M -16 25 l 5 13 l 6 -13 M 5 25 l 6 13 l 5 -13" fill="#fff" />
        </g>
      ) : (
        <path d="M -34 -4 Q -23 7 -12 -4 M 12 -4 Q 23 7 34 -4 M -18 32 Q -9 41 0 30 Q 9 41 18 32" fill="none" {...st} />
      )}
      <path d="M -12 12 L 12 12 L 0 26 Z" fill="#5a2c16" />
    </g>
  </g>
);
const Peixao: O = ({ f }) => (
  <g transform={`translate(0 ${s(f / 18) * 14}) rotate(${s(f / 26) * 3})`}>
    <path d="M -330 20 Q -430 -90 -470 -80 Q -440 10 -480 90 Q -420 90 -330 30 Z" fill="#3f6f94" {...st} />
    <path d="M -340 20 Q -200 -190 60 -180 Q 310 -170 340 0 Q 300 160 40 165 Q -200 160 -340 20 Z" fill="#4f86ad" {...st} />
    <path d="M -230 90 Q 0 190 250 110 Q 320 60 338 10 Q 180 60 60 60 Q -120 70 -230 90 Z" fill="#dbe8ec" {...st} />
    <circle cx={210} cy={-50} r={26} fill="#fff" {...st} /><circle cx={218} cy={-46} r={12} fill="#111" />
    <path d="M -20 60 Q -40 150 -110 170 Q -100 90 -90 66 Z" fill="#3f6f94" {...st} />
  </g>
);
const Barco: O = ({ f }) => (
  <g transform={`translate(0 ${s(f / 15) * 12}) rotate(${s(f / 19) * 4})`}>
    <rect x={-9} y={-430} width={18} height={330} fill="#7a5230" {...st} />
    <path d="M 14 -420 Q 190 -300 14 -150 Z" fill="#f3e8cf" {...st} />
    <path d="M -280 -120 Q 0 -90 280 -120 Q 250 10 170 30 L -170 30 Q -250 10 -280 -120 Z" fill="#9a6a3e" {...st} />
    <path d="M -262 -72 Q 0 -44 262 -72 M -232 -22 Q 0 2 232 -22" fill="none" stroke="#6b4526" strokeWidth={7} />
  </g>
);
const Arca: O = ({ f }) => (
  <g transform={`translate(0 ${s(f / 20) * 10}) rotate(${s(f / 27) * 2})`}>
    <path d="M -230 -190 L 230 -190 L 190 -320 L -190 -320 Z" fill="#8a5a32" {...st} />
    <path d="M -220 -315 L 0 -400 L 220 -315 Z" fill="#6b4022" {...st} />
    {[-130, -45, 45, 130].map((x) => <rect key={x} x={x - 24} y={-285} width={48} height={52} rx={8} fill="#2b1a10" {...st} />)}
    <path d="M -400 -200 Q 0 -160 400 -200 Q 370 10 250 40 L -250 40 Q -370 10 -400 -200 Z" fill="#a8713f" {...st} />
    <path d="M -375 -130 Q 0 -90 375 -130 M -340 -60 Q 0 -22 340 -60" fill="none" stroke="#744a26" strokeWidth={9} />
  </g>
);
const Manjedoura: O = ({ f }) => (
  <g>
    <circle cx={0} cy={-140} r={300} fill="url(#halo)" opacity={0.85 + s(f / 14) * 0.15} />
    <path d="M -95 -70 L -125 0 M 95 -70 L 125 0 M -95 -10 L 95 -70 M 95 -10 L -95 -70" strokeLinecap="round" stroke="#6b4526" strokeWidth={20} />
    <path d="M -150 -150 L 150 -150 L 110 -50 L -110 -50 Z" fill="#a06c3c" {...st} />
    <path d="M -165 -150 L -130 -185 L -95 -155 L -60 -190 L -20 -158 L 25 -190 L 60 -156 L 105 -188 L 130 -155 L 165 -150 Z" fill="#f0cf6a" {...st} />
    <path d="M -100 -165 Q -10 -235 95 -170 Q 60 -135 -60 -140 Z" fill="#fffaf0" {...st} />
    <circle cx={-78} cy={-188} r={42} fill="#d9a577" {...st} />
    <path d="M -112 -206 Q -88 -240 -50 -216" fill="none" stroke="#3a2418" strokeWidth={11} strokeLinecap="round" />
    <path d="M -98 -186 q 8 7 16 0 M -70 -186 q 8 7 16 0 M -86 -168 q 9 7 17 0" fill="none" {...st} strokeWidth={4} />
  </g>
);
const Estrela: O = ({ f }) => (
  <g transform={`scale(${1 + s(f / 9) * 0.07})`}>
    <circle r={290} fill="url(#halo)" />
    <path d="M 0 -60 L 60 1000 L -60 1000 Z" fill="#fff6d0" opacity={0.2} />
    <path d="M 0 -170 L 17 -17 L 110 0 L 17 17 L 0 210 L -17 17 L -110 0 L -17 -17 Z" fill="#fffdf0" />
    <path d="M 0 -60 L 8 -8 L 60 0 L 8 8 L 0 60 L -8 8 L -60 0 L -8 -8 Z" fill="#ffe08a" transform="rotate(45)" />
  </g>
);
const Presentes: O = () => (
  <g>
    <g transform="translate(-150 0)">
      <path d="M -60 -62 Q 0 -128 60 -62 Z" fill="#c95f4a" {...st} />
      {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-72} r={17} fill="#f2c230" {...st} />)}
      <rect x={-60} y={-62} width={120} height={62} rx={8} fill="#a83a3a" {...st} />
    </g>
    <path d="M -42 0 L 42 0 L 55 -70 Q 0 -100 -55 -70 Z" fill="#e2b33a" {...st} />
    <path d="M -10 -95 Q -35 -130 0 -155 Q 30 -180 5 -215" fill="none" stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
    <g transform="translate(140 0)">
      <path d="M -34 0 L 34 0 Q 62 -60 22 -92 L 22 -120 L -22 -120 L -22 -92 Q -62 -60 -34 0 Z" fill="#3f7f8c" {...st} />
      <rect x={-28} y={-140} width={56} height={24} rx={8} fill="#e2b33a" {...st} />
    </g>
  </g>
);
const Fogo: O = ({ f }) => (
  <g>
    {[[-80, 0.8, 0], [75, 0.85, 2], [0, 1.25, 4]].map(([x, e, d], i) => (
      <g key={i} transform={`translate(${x} 0) scale(${e} ${e * (1 + s(f / 4 + d) * 0.1)})`}>
        <path d="M -70 0 Q -110 -90 -40 -160 Q -30 -110 -8 -130 Q -20 -210 40 -260 Q 30 -180 72 -140 Q 110 -70 66 0 Z" fill="#f0752e" />
        <path d="M -40 0 Q -60 -60 -14 -100 Q 0 -70 12 -140 Q 60 -70 38 0 Z" fill="#ffd257" />
      </g>
    ))}
  </g>
);
const Sarca: O = (p) => (
  <g>
    <circle cy={-200} r={330} fill="url(#halo)" />
    <path d="M 0 0 L 0 -150 M 0 -70 L -80 -180 M 0 -90 L 85 -190" stroke="#5a3a20" strokeWidth={20} strokeLinecap="round" />
    {[[-90, -200], [0, -250], [90, -205], [-45, -160], [50, -165]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={72} fill={i % 2 ? "#5f8a3f" : "#4f7a35"} {...st} />)}
    <g transform="translate(0 -120) scale(1.15)" opacity={0.9}><Fogo {...p} /></g>
  </g>
);
const Tabuas: O = () => (
  <g>
    {[-78, 78].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M -70 90 L -70 -60 Q 0 -150 70 -60 L 70 90 Z" fill="#b9b2a6" {...st} />
        {[-45, -18, 9, 36, 63].map((y) => <path key={y} d={`M -42 ${y} L 42 ${y}`} stroke="#6d665c" strokeWidth={8} strokeLinecap="round" />)}
      </g>
    ))}
  </g>
);
const Arvore: O = () => (
  <g>
    <path d="M -35 0 Q -20 -160 -60 -260 L 0 -220 L 60 -270 Q 20 -150 38 0 Z" fill="#7a4e2a" {...st} />
    {[[-130, -330, 100], [130, -340, 100], [0, -430, 130], [-60, -290, 90], [70, -290, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#5f9a4a" : "#4f8a3f"} {...st} />)}
    {[[-120, -310], [0, -400], [110, -350], [50, -270], [-50, -470]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill="#d8443a" {...st} strokeWidth={4} />)}
  </g>
);
const COBRA = "M -140 0 Q -80 -70 -20 -20 Q 40 30 90 -40 Q 130 -110 80 -190";
const Serpente: O = ({ f }) => (
  <g transform={`rotate(${s(f / 14) * 4})`}>
    <path d={COBRA} fill="none" stroke={K} strokeWidth={46} strokeLinecap="round" />
    <path d={COBRA} fill="none" stroke="#5f9a3f" strokeWidth={34} strokeLinecap="round" />
    <ellipse cx={66} cy={-208} rx={44} ry={31} fill="#6fae4a" {...st} />
    <circle cx={50} cy={-216} r={8} fill="#ffd93b" /><circle cx={49} cy={-216} r={4} fill="#111" />
    <path d="M 22 -203 L -8 -196 L -20 -206 M -8 -196 L -20 -186" fill="none" stroke="#d8443a" strokeWidth={5} />
  </g>
);
const Altar: O = (p) => (
  <g>
    <path d="M -120 0 L -105 -120 L 105 -120 L 120 0 Z" fill="#9a9184" {...st} />
    <path d="M -112 -60 L 112 -60 M -40 -120 L -44 -60 M 45 -120 L 48 -60 M 0 -60 L 0 0" stroke="#5f584e" strokeWidth={6} />
    {p.v !== "frio" && <g transform="translate(0 -118) scale(0.75)"><Fogo {...p} /></g>}
  </g>
);
const Tumulo: O = ({ f, dur, v }) => {
  const a = v === "aberto" ? 1 : v === "abre" ? prog(f, dur * 0.25, dur * 0.65) : 0;
  return (
    <g>
      <path d="M -420 0 Q -400 -420 0 -480 Q 400 -420 420 0 Z" fill="#8d8479" {...st} />
      <path d="M -140 0 L -140 -190 Q 0 -330 140 -190 L 140 0 Z" fill={a > 0.3 ? "#fff3c4" : "#1d1512"} {...st} />
      {a > 0 && <circle cx={0} cy={-150} r={330} fill="url(#halo)" opacity={a} />}
      <g transform={`translate(${a * 300} -145) rotate(${a * 170})`}>
        <circle r={152} fill="#b3a999" {...st} />
        <path d="M -60 -60 L 10 -20 M 40 50 L 90 20 M -70 60 L -30 80" stroke="#7d7467" strokeWidth={8} />
      </g>
    </g>
  );
};
const Cruz: O = () => (
  <g>
    <circle cy={-330} r={330} fill="url(#halo)" />
    <path d="M -26 0 L -26 -330 L -150 -330 L -150 -385 L -26 -385 L -26 -510 L 26 -510 L 26 -385 L 150 -385 L 150 -330 L 26 -330 L 26 0 Z" fill="#7a4e2a" {...st} />
  </g>
);
const PEIXE = "M -60 0 Q 0 -38 46 0 Q 0 38 -60 0 M 40 0 L 78 -24 L 78 24 Z";
const Paes: O = () => (
  <g>
    {[-95, -35, 25].map((x) => <ellipse key={x} cx={x} cy={-85} rx={44} ry={30} fill="#d79a52" {...st} />)}
    <path transform="translate(95 -95) rotate(-25)" d={PEIXE} fill="#8fb3c4" {...st} />
    <path d="M -150 -70 L 150 -70 L 115 0 L -115 0 Z" fill="#b98a4a" {...st} />
    <path d="M -140 -45 L 140 -45 M -128 -20 L 128 -20" stroke="#7a5530" strokeWidth={5} />
  </g>
);
const Pergaminho: O = () => (
  <g>
    <rect x={-120} y={-130} width={240} height={260} fill="#f3e4bf" {...st} />
    {[-85, -50, -15, 20, 55, 90].map((y, i) => <path key={y} d={`M -85 ${y} L ${i % 2 ? 50 : 85} ${y}`} stroke="#8a6a44" strokeWidth={8} strokeLinecap="round" />)}
    {[-140, 140].map((y) => <rect key={y} x={-145} y={y - 18} width={290} height={36} rx={18} fill="#a8713f" {...st} />)}
  </g>
);
const CASACO = "M -60 -120 L 60 -120 L 160 -50 L 122 15 L 78 -15 L 90 150 L -90 150 L -78 -15 L -122 15 L -160 -50 Z";
const Tunica: O = () => (
  <g>
    <circle r={260} fill="url(#halo)" />
    <path d={CASACO} fill="#d8443a" {...st} />
    {["#f2c230", "#4f86b8", "#5f9a4a", "#a85fa0"].map((c, i) => <rect key={c} x={-78} y={-70 + i * 52} width={156} height={26} fill={c} />)}
    <path d={CASACO} fill="none" {...st} />
  </g>
);
const Muralha: O = ({ f, dur, v }) => {
  const q = v === "cai" ? prog(f, dur * 0.35, dur * 0.75) : 0;
  const k = q * q;
  return (
    <g transform={q > 0 && q < 1 ? `translate(${s(f * 2) * 7} 0)` : undefined}>
      {Array.from({ length: 35 }, (_, i) => {
        const c = i % 7, l = Math.floor(i / 7);
        const x = (c - 3) * 150 + (l % 2) * 40 + k * s(i * 7) * 130;
        const y = Math.min(-50 - l * 100 + k * (l * 100 + s(i * 3) * 40), -20);
        return <rect key={i} x={-75} y={-50} width={150} height={100} rx={6} fill={["#c9a774", "#b99562", "#d6b684"][(i * 5 + l) % 3]} {...st} transform={`translate(${x} ${y}) rotate(${k * s(i * 5) * 70})`} />;
      })}
    </g>
  );
};
const Colunas: O = ({ f, dur, v }) => {
  const q = v === "cai" ? prog(f, dur * 0.4, dur * 0.75) : 0;
  return (
    <g>
      {[-230, 230].map((x) => (
        <g key={x} transform={`translate(${x} 0) rotate(${q * q * (x < 0 ? -62 : 62)})`}>
          <rect x={-48} y={-700} width={96} height={700} fill="#d8c5a0" {...st} />
          <rect x={-70} y={-735} width={140} height={44} fill="#c9b083" {...st} />
          <path d="M -18 -680 L -18 -10 M 18 -680 L 18 -10" stroke="#a8916a" strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};
const Carruagem: O = (p) => (
  <g transform={`translate(0 ${s(p.f / 8) * 8})`}>
    <circle cy={-120} r={420} fill="url(#halo)" />
    <g transform="translate(-60 -10) scale(1.5 1)" opacity={0.9}><Fogo {...p} /></g>
    <path d="M -170 -70 L -170 -210 Q -60 -160 60 -230 L 60 -70 Z" fill="#e2b33a" {...st} />
    <g transform={`translate(-60 -40) rotate(${p.f * 7})`}>
      <circle r={66} fill="none" stroke={K} strokeWidth={20} /><circle r={66} fill="none" stroke="#f0752e" strokeWidth={10} />
      {[0, 45, 90, 135].map((a) => <path key={a} d="M -62 0 L 62 0" stroke="#a83a1a" strokeWidth={9} transform={`rotate(${a})`} />)}
    </g>
    <g transform="translate(190 -40)" fill="#ffb347" {...st}>
      <path d="M -60 0 L -90 60 M -30 0 L -35 60 M 45 -10 L 65 55 M 70 -20 L 115 35" stroke="#e08a2a" strokeWidth={18} />
      <path d="M -80 -60 Q 0 -120 70 -70 L 120 -170 L 175 -125 L 160 -100 L 125 -105 L 100 -20 Q 0 10 -80 0 Z" />
      <path d="M 120 -170 L 100 -90 L 60 -70 L 78 -140 Z" fill="#f0752e" />
    </g>
  </g>
);
const Poco: O = () => (
  <g>
    <path d="M -110 -120 L -110 -330 M 110 -120 L 110 -330" stroke="#6b4526" strokeWidth={20} />
    <path d="M -165 -310 L 0 -410 L 165 -310 Z" fill="#8a5a32" {...st} />
    <rect x={-140} y={-130} width={280} height={130} rx={14} fill="#a39a8c" {...st} />
    <path d="M -140 -65 L 140 -65 M -50 -130 L -50 -65 M 50 -130 L 50 -65 M 0 -65 L 0 0" stroke="#6d665c" strokeWidth={6} />
  </g>
);
const Moedas: O = ({ v }) => (
  <g>
    {(v === "2" ? [[-38, 0], [38, 10]] : [[-60, 10], [0, 16], [60, 10], [-30, -32], [30, -32], [0, -74]]).map(([x, y], i) => (
      <g key={i}><circle cx={x} cy={y} r={36} fill="#f2c230" {...st} /><circle cx={x} cy={y} r={20} fill="none" stroke="#b5832a" strokeWidth={5} /></g>
    ))}
  </g>
);
const Mao: O = ({ f, dur, txt }) => {
  const p = prog(f, 5, dur * 0.75), t = txt || "MENE MENE TEKEL";
  return (
    <g>
      <circle r={380} fill="url(#halo)" opacity={0.7} />
      <text textAnchor="middle" y={-30} fontSize={112} fontWeight={800} fontFamily="Barlow Condensed" fill="#ffdf7a" stroke="#7a3b10" strokeWidth={4}>{t.slice(0, Math.ceil(t.length * p))}</text>
      <g transform={`translate(${-330 + 660 * p} ${50 + s(f / 3) * 8}) rotate(-28)`}>
        <path d="M -28 20 L -28 190 L 48 190 L 52 40 Q 60 10 34 8 L 20 8 L 14 -62 Q 2 -84 -12 -62 L -10 16 Z" fill="#e8c3a0" {...st} />
        <path d="M 14 12 L 16 52 M 34 12 L 34 52" {...st} strokeWidth={4} />
      </g>
    </g>
  );
};
const Pomba: O = ({ f, v }) => (
  <g transform={`translate(0 ${s(f / 12) * 12})`}>
    <circle r={200} fill="url(#halo)" />
    <path d="M -95 20 Q -20 -35 50 -20 Q 85 -60 108 -28 L 138 -18 L 108 -6 Q 80 62 -10 55 L -110 62 Z" fill="#fff" {...st} />
    <path transform={`rotate(${s(f / 4) * 18})`} d="M -20 -5 Q -60 -130 30 -160 Q 60 -70 40 0 Z" fill="#f4f4f8" {...st} />
    <circle cx={102} cy={-26} r={5} fill="#111" />
    {v === "ramo" && <g><path d="M 136 -14 Q 165 10 185 45" fill="none" stroke="#5f8a3f" strokeWidth={7} /><ellipse cx={170} cy={4} rx={20} ry={10} fill="#6fae4a" /><ellipse cx={160} cy={34} rx={20} ry={10} fill="#6fae4a" /></g>}
  </g>
);
const Coroa: O = () => (
  <g>
    <circle r={220} fill="url(#halo)" />
    <path d="M -100 60 L -115 -60 L -55 -5 L 0 -90 L 55 -5 L 115 -60 L 100 60 Z" fill="#f2c230" {...st} />
    {[-55, 0, 55].map((x, i) => <circle key={x} cx={x} cy={34} r={13} fill={["#d8443a", "#4f86b8", "#5f9a4a"][i]} {...st} strokeWidth={4} />)}
  </g>
);
const Coracao: O = ({ f }) => (
  <g transform={`scale(${1.7 + Math.abs(s(f / 9)) * 0.15})`}>
    <circle r={120} fill="url(#halo)" />
    <path d="M 0 40 C -70 -10 -40 -70 0 -32 C 40 -70 70 -10 0 40 Z" fill="#e2584f" {...st} strokeWidth={4} />
  </g>
);
const Roda: O = ({ f }) => (
  <g>
    <circle r={420} fill="url(#halo)" />
    {[[0, 1], [90, -1]].map(([a, d], k) => (
      <g key={k} transform={`rotate(${a}) scale(1 0.42) rotate(${f * 1.6 * d})`}>
        <circle r={260} fill="none" stroke={K} strokeWidth={66} /><circle r={260} fill="none" stroke="#e2b33a" strokeWidth={54} />
        {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`rotate(${i * 36}) translate(260 0)`}><ellipse rx={22} ry={24} fill="#fff" stroke={K} strokeWidth={4} /><circle r={10} fill="#2f5fa8" /></g>)}
      </g>
    ))}
    <circle r={56} fill="#fff8d8" opacity={0.95} />
  </g>
);
const ASA = "M 0 0 C 60 -130 190 -190 270 -150 C 250 -110 250 -95 262 -70 C 232 -55 232 -40 236 -15 C 200 -8 195 10 190 35 C 150 30 140 50 125 75 C 80 70 30 60 0 40 Z";
const Serafim: O = (p) => (
  <g transform={`translate(0 ${s(p.f / 18) * 16})`}>
    <circle r={560} fill="url(#halo)" />
    <g transform="translate(0 250) scale(1.9 1.7)" opacity={0.75}><Fogo {...p} /></g>
    {[[62, 1.25, "#ffc46b"], [-8, 1.5, "#ffdc96"]].map(([a, e, c], k) => [-1, 1].map((l) => (
      <path key={`${k}${l}`} d={ASA} fill={c as string} {...st} transform={`scale(${l} 1) translate(30 -30) rotate(${(a as number) + s(p.f / 9 + k) * 9}) scale(${e})`} />
    )))}
    <path d="M -50 -60 Q 0 -80 50 -60 L 92 230 Q 0 262 -92 230 Z" fill="#fff6d8" {...st} />
    <circle cy={-120} r={64} fill="#ffe9b8" {...st} />
    {[-1, 1].map((l) => <path key={l} d={ASA} fill="#fff1c9" {...st} transform={`scale(${l} 1) translate(96 -20) rotate(${-128 + s(p.f / 14) * 3}) scale(0.82 -0.82)`} />)}
  </g>
);
const Nuvem: O = ({ f }) => (
  <g transform={`translate(${s(f / 40) * 20} 0)`} fill="#fffaf2" opacity={0.95}>
    <circle cx={-110} r={70} /><circle cx={-20} cy={-35} r={95} /><circle cx={90} cy={-5} r={80} /><rect x={-165} y={0} width={320} height={70} rx={35} />
  </g>
);
const Raio: O = ({ f }) => (f % 34 < 9 ? <path d="M 20 -260 L -70 20 L 0 10 L -50 260 L 100 -40 L 20 -30 L 90 -260 Z" fill="#fff6b0" {...st} /> : null);
const ArcoIris: O = ({ f, dur }) => {
  const p = prog(f, 4, dur * 0.5);
  return (
    <g fill="none" strokeWidth={34} opacity={0.85}>
      {["#d8443a", "#f0912e", "#f7d23b", "#5f9a4a", "#4f86b8", "#7a5fb0"].map((c, i) => {
        const r = 520 - i * 34;
        return <path key={c} d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0`} stroke={c} strokeDasharray={`${Math.PI * r * p} 9999`} />;
      })}
    </g>
  );
};
const Porta: O = ({ v }) => (
  <g>
    <rect x={-210} y={-640} width={420} height={640} fill="#c9a774" {...st} />
    <path d="M -110 0 L -110 -300 Q 0 -430 110 -300 L 110 0 Z" fill={v === "aberta" ? "#ffe9a8" : "#7a4e2a"} {...st} />
    {v !== "aberta" && <g><path d="M 0 -370 L 0 0" {...st} /><circle cx={24} cy={-160} r={11} fill="#f2c230" {...st} /></g>}
    <rect x={-150} y={-560} width={80} height={90} rx={8} fill="#ffd257" {...st} /><rect x={70} y={-560} width={80} height={90} rx={8} fill="#ffd257" {...st} />
  </g>
);
const Rede: O = () => (
  <g>
    <path d="M -190 -150 Q 0 -90 190 -150 L 130 70 Q 0 130 -130 70 Z" fill="#ffffff22" {...st} />
    {[[-60, 10], [40, -20], [10, 55]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d={PEIXE} fill="#8fb3c4" {...st} />)}
    {[-120, -60, 0, 60, 120].map((x) => <path key={x} d={`M ${x} -125 L ${x * 0.7} 100`} stroke="#e8dcc0" strokeWidth={5} />)}
    {[-80, -30, 20, 65].map((y) => <path key={y} d={`M -160 ${y} Q 0 ${y + 45} 160 ${y}`} stroke="#e8dcc0" strokeWidth={5} fill="none" />)}
  </g>
);
const Escada: O = ({ f }) => (
  <g>
    <path d="M -95 0 L -45 -1100 M 95 0 L 45 -1100" stroke="#ffe9a8" strokeWidth={20} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${-92 + i * 3.7} ${-50 - i * 82} L ${92 - i * 3.7} ${-50 - i * 82}`} stroke="#fff6d0" strokeWidth={15} opacity={0.75 + s(f / 8 + i) * 0.25} />)}
  </g>
);
const Sol: O = ({ f }) => (
  <g transform={`rotate(${f * 0.5})`}>
    <circle r={330} fill="url(#halo)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 135 -20 L 205 0 L 135 20 Z" fill="#ffd257" transform={`rotate(${i * 30})`} />)}
    <circle r={115} fill="#ffe08a" {...st} />
  </g>
);
const Lua: O = () => <g><circle r={170} fill="url(#halo)" /><path d="M 30 -90 A 92 92 0 1 0 80 50 A 74 74 0 1 1 30 -90 Z" fill="#f4f0dc" {...st} /></g>;
const Letreiro: O = ({ f, txt, v }) => (
  <g transform={`scale(${Math.min(1, 0.6 + f / 14)})`} fontFamily="Barlow Condensed" fontWeight={800}>
    <text textAnchor="middle" fontSize={v === "gde" ? 260 : 150} fill="#f7b733" stroke="#1a1014" strokeWidth={16} paintOrder="stroke">{txt}</text>
  </g>
);
const Cajado: O = () => <path d="M 0 0 L 0 -420 Q 0 -500 60 -490 Q 105 -470 80 -420" fill="none" stroke="#6b4526" strokeWidth={20} strokeLinecap="round" />;
const Berco: O = () => (
  <g>
    <path d="M -90 -82 Q 0 -150 90 -82 Z" fill="#fffaf0" {...st} /><circle cx={-48} cy={-108} r={34} fill="#c08a62" {...st} />
    <path d="M -63 -108 q 7 6 13 0 M -42 -108 q 7 6 13 0" fill="none" {...st} strokeWidth={4} />
    <path d="M -130 -80 Q 0 -50 130 -80 L 105 0 Q 0 25 -105 0 Z" fill="#b98a4a" {...st} />
  </g>
);
const Chuva: O = ({ f }) => (
  <g stroke="#cfe3f2" strokeWidth={5} opacity={0.55}>
    {Array.from({ length: 55 }, (_, i) => <path key={i} d={`M ${((i * 0.618034) % 1) * 1200 - 60} ${((((i * 0.754878) % 1) * 2000 + f * 46) % 2000) - 60} l -14 62`} />)}
  </g>
);
const Porcos: O = () => (
  <g>
    {[-90, 80].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        {[-35, 30].map((k) => <rect key={k} x={k - 8} y={-35} width={16} height={35} fill="#d98f8f" {...st} />)}
        <ellipse cy={-66} rx={72} ry={44} fill="#eaa9a9" {...st} /><circle cx={62} cy={-84} r={34} fill="#eaa9a9" {...st} />
        <ellipse cx={86} cy={-80} rx={13} ry={17} fill="#d98080" {...st} strokeWidth={4} /><circle cx={58} cy={-94} r={5} fill="#111" />
      </g>
    ))}
  </g>
);
const Espada: O = () => (
  <g transform="rotate(20) scale(2)">
    <circle r={120} fill="url(#halo)" />
    <path d="M -9 -92 L 0 -112 L 9 -92 L 9 30 L -9 30 Z" fill="#dfe3ea" {...st} strokeWidth={4} />
    <rect x={-36} y={30} width={72} height={13} rx={6} fill="#e2b33a" {...st} strokeWidth={4} /><rect x={-8} y={43} width={16} height={38} rx={6} fill="#6b4a2a" {...st} strokeWidth={4} />
  </g>
);

const Pinheiro: O = ({ f }) => (
  <g>
    <rect x={-24} y={-70} width={48} height={70} fill="#7a4e2a" {...st} />
    {[[0, 190], [110, 155], [215, 118]].map(([y, w]) => <path key={y} d={`M ${-w} ${-60 - y} L 0 ${-270 - y} L ${w} ${-60 - y} Q 0 ${-30 - y} ${-w} ${-60 - y} Z`} fill="#3f7a45" {...st} />)}
    {[[-100, -90], [10, -85], [105, -95], [-60, -200], [55, -205], [0, -300], [-25, -150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={["#f2c230", "#d8443a", "#4f86b8"][i % 3]} opacity={0.7 + 0.3 * s(f / 6 + i)} {...st} strokeWidth={3} />)}
    <path d="M 0 -540 L 13 -505 L 48 -503 L 20 -482 L 30 -448 L 0 -468 L -30 -448 L -20 -482 L -48 -503 L -13 -505 Z" fill="#ffd257" {...st} strokeWidth={4} />
  </g>
);

export const OBJETOS: Record<string, O> = {
  ovelha: Ovelha, jumento: Jumento, camelo: Camelo, leao: Leao, peixao: Peixao, barco: Barco, arca: Arca, manjedoura: Manjedoura,
  estrela: Estrela, presentes: Presentes, fogo: Fogo, sarca: Sarca, tabuas: Tabuas, arvore: Arvore, serpente: Serpente, altar: Altar,
  tumulo: Tumulo, cruz: Cruz, paes: Paes, pergaminho: Pergaminho, tunica: Tunica, muralha: Muralha, colunas: Colunas, carruagem: Carruagem,
  poco: Poco, moedas: Moedas, mao: Mao, pomba: Pomba, coroa: Coroa, coracao: Coracao, roda: Roda, serafim: Serafim, nuvem: Nuvem,
  raio: Raio, arcoiris: ArcoIris, porta: Porta, rede: Rede, escada: Escada, sol: Sol, lua: Lua, txt: Letreiro, cajado: Cajado,
  berco: Berco, chuva: Chuva, porcos: Porcos, espada: Espada, pinheiro: Pinheiro,
};
// centro no ar: posição vertical padrão
export const NO_AR = new Set(["estrela", "tabuas", "pergaminho", "tunica", "moedas", "mao", "pomba", "coroa", "coracao", "roda", "serafim", "nuvem", "raio", "rede", "sol", "lua", "txt", "peixao", "espada"]);
