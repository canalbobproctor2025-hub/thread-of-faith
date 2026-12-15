import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/BarlowCondensed";
import { Fundo } from "./Fundo";
import { Multidao, Pessoa, VISUAIS } from "./Personagens";
import { Ator, Cena, Historia as THistoria, Icone } from "./tipos";

const { fontFamily } = loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });
export const FPS = 30;
const OURO = "#f7b733";
const CHAO = 1500;
const G = 1.75; // escala global dos personagens (grandes, como na referência)
const FADE = 12;

export const duracaoTotal = (h: THistoria) => Math.ceil(((h.fim ?? h.cenas.length * 4) + 0.2) * FPS);

const iniciosEmFrames = (h: THistoria) =>
  (h.inicios ?? h.cenas.map((_, i) => i * 4)).map((s) => Math.round(s * FPS));

// ---------- atores ----------
const AtorView: React.FC<{ a: Ator; f: number; dur: number; idx: number }> = ({ a, f, dur, idx }) => {
  const esc = (a.escala ?? 1) * G;
  const y = a.y ?? CHAO;
  let x = a.x;
  let rot = 0;
  let sy = 1 + Math.sin(f / 18 + idx) * 0.008; // respiração leve
  let pulo = 0;
  if (a.anim === "respira") sy = 1 + Math.sin(f / 14 + idx) * 0.015;
  if (a.anim === "entrar") {
    const p = interpolate(f, [0, 38], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
    x = a.x - 520 * (1 - p);
    pulo = p < 1 ? Math.abs(Math.sin(f / 4)) * 14 : 0;
  }
  if (a.anim === "cair") {
    const ini = dur * 0.52;
    rot = interpolate(f, [ini, ini + 22], [0, 84], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  }
  const tremer = a.anim === "tremer" ? f : 0;
  const piscar = f % 110 > 104;
  const flip = a.olhar === -1 ? -1 : 1;
  const entrada = a.anim === "entrar" ? 1 : interpolate(f, [0, 10], [0.92, 1], { extrapolateRight: "clamp" });

  let corpo: React.ReactNode;
  if (a.tipo === "multidao") {
    corpo = <Multidao qtd={a.qtd ?? 8} capacete={a.capacete} olhar={a.olhar} tremer={tremer} />;
  } else {
    const { v, tam } = VISUAIS[a.tipo];
    corpo = (
      <g transform={`scale(${tam})`}>
        <Pessoa
          v={v}
          pose={a.pose}
          olhar={a.olhar ?? 0}
          olhosFechados={a.olhosFechados}
          piscar={piscar}
          funda={a.pose === "funda" ? f * 14 : 0}
          pao={a.item === "pao"}
        />
      </g>
    );
  }
  const tamBase = a.tipo === "multidao" ? 1 : VISUAIS[a.tipo].tam;
  return (
    <g opacity={a.opacidade ?? 1}>
      {a.brilho && (
        <circle cx={x} cy={y - 300 * esc * tamBase} r={260 * esc} fill="url(#halo)" opacity={0.85 + Math.sin(f / 20) * 0.1} />
      )}
      <g
        transform={`translate(${x} ${y - pulo}) rotate(${rot}) scale(${esc * flip * entrada} ${esc * sy * entrada})`}
        filter={a.sombra ? "url(#silhueta)" : undefined}
      >
        {corpo}
      </g>
    </g>
  );
};

// ---------- ícones em bolha de luz ----------
const DesenhoIcone: React.FC<{ tipo: Icone["tipo"] }> = ({ tipo }) => {
  const c = "#2a1c18";
  switch (tipo) {
    case "pedras":
      return (
        <g stroke={c} strokeWidth={4}>
          {[[-34, 18], [0, 22], [34, 18], [-17, -12], [17, -12]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={20} ry={15} fill={["#9a9a9a", "#b3b0aa", "#8c8a86"][i % 3]} />
          ))}
        </g>
      );
    case "funda":
      return (
        <g>
          <path d="M -50 -40 Q -10 40 0 30 Q 10 40 50 -40" stroke="#6b4a2a" strokeWidth={7} fill="none" />
          <ellipse cx={0} cy={32} rx={22} ry={14} fill="#7a5534" stroke={c} strokeWidth={4} />
        </g>
      );
    case "armadura":
      return (
        <g stroke={c} strokeWidth={4}>
          <path d="M -46 -46 Q 0 -60 46 -46 L 40 40 Q 0 54 -40 40 Z" fill="#b8874a" />
          <path d="M -26 -20 Q 0 -12 26 -20 M -30 8 Q 0 16 30 8" stroke="#7d5a2c" strokeWidth={4} fill="none" />
        </g>
      );
    case "espada":
      return (
        <g stroke={c} strokeWidth={4} transform="rotate(35)">
          <path d="M -8 -62 L 0 -78 L 8 -62 L 8 24 L -8 24 Z" fill="#cfd3da" />
          <rect x={-28} y={24} width={56} height={12} rx={5} fill="#c9a03a" />
          <rect x={-7} y={36} width={14} height={30} rx={5} fill="#6b4a2a" />
        </g>
      );
    case "coracao":
      return <path d="M 0 40 C -70 -10 -40 -70 0 -32 C 40 -70 70 -10 0 40 Z" fill="#e2584f" stroke={c} strokeWidth={4} />;
  }
};

const IconeView: React.FC<{ i: Icone; f: number; dur: number; fps: number; idx: number }> = ({ i, f, dur, fps, idx }) => {
  const s = spring({ frame: f - 6 - idx * 6, fps, config: { damping: 12 } });
  const flut = Math.sin(f / 16 + idx) * 6;
  const risco = i.riscar ? interpolate(f, [dur * 0.45, dur * 0.45 + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <g transform={`translate(${i.x} ${i.y + flut}) scale(${s})`}>
      <circle r={150} fill="url(#halo)" />
      <circle r={88} fill="#ffffff" opacity={0.22} />
      <g transform="scale(1.2)">
        <DesenhoIcone tipo={i.tipo} />
      </g>
      {risco > 0 && (
        <line x1={-70} y1={-70} x2={-70 + 140 * risco} y2={-70 + 140 * risco} stroke="#d8443a" strokeWidth={12} strokeLinecap="round" />
      )}
    </g>
  );
};

// ---------- uma cena ----------
const CenaView: React.FC<{ c: Cena; f: number; dur: number; fps: number }> = ({ c, f, dur, fps }) => {
  const zoom = interpolate(f, [0, dur], [1, c.zoom ?? 1.05]);
  let pedra: React.ReactNode = null;
  if (c.pedra) {
    const p = interpolate(f, [dur * 0.36, dur * 0.52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (p > 0 && p < 1) {
      const [x0, y0] = c.pedra.de;
      const [x1, y1] = c.pedra.ate;
      const x = x0 + (x1 - x0) * p;
      const y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 160;
      pedra = (
        <g>
          <circle cx={x} cy={y} r={34} fill="#fff" opacity={0.35} />
          <ellipse cx={x} cy={y} rx={16} ry={13} fill="#9a9a9a" stroke="#2a1c18" strokeWidth={4} />
        </g>
      );
    }
    const flash = interpolate(f, [dur * 0.52, dur * 0.52 + 4, dur * 0.52 + 14], [0, 0.7, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (flash > 0) pedra = <circle cx={c.pedra.ate[0]} cy={c.pedra.ate[1]} r={140} fill="#fff" opacity={flash} />;
  }
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 45%" }}>
      <Fundo tipo={c.fundo} frame={f} />
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs>
            <radialGradient id="halo">
              <stop offset="0" stopColor="#fffbe8" stopOpacity={0.85} />
              <stop offset="0.5" stopColor="#fff3cf" stopOpacity={0.3} />
              <stop offset="1" stopColor="#fff3cf" stopOpacity={0} />
            </radialGradient>
            <filter id="silhueta">
              <feFlood floodColor="#1e1428" floodOpacity={0.88} />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          </defs>
          {(c.icones ?? []).map((i, k) => (
            <IconeView key={k} i={i} f={f} dur={dur} fps={fps} idx={k} />
          ))}
          {c.atores.map((a, k) => (
            <AtorView key={k} a={a} f={f} dur={dur} idx={k} />
          ))}
          {pedra}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- legenda palavra por palavra ----------
type Bloco = { palavras: { w: string; t: number }[]; t0: number };

const blocos = (h: THistoria): Bloco[] => {
  const pals = h.palavras ?? [];
  const inicios = h.inicios ?? [];
  const out: Bloco[] = [];
  let atual: Bloco | null = null;
  let cena = 0;
  pals.forEach(([w, t]) => {
    let novaCena = false;
    while (cena + 1 < inicios.length && t >= inicios[cena + 1]) {
      cena++;
      novaCena = true;
    }
    const texto = atual ? atual.palavras.map((p) => p.w).join(" ") + " " + w : w;
    const fimFrase = atual && /[.,:;?!]$/.test(atual.palavras[atual.palavras.length - 1].w);
    if (!atual || novaCena || atual.palavras.length >= 3 || texto.length > 17 || fimFrase) {
      atual = { palavras: [], t0: t };
      out.push(atual);
    }
    atual.palavras.push({ w, t });
  });
  return out;
};

const Legenda: React.FC<{ h: THistoria; t: number }> = ({ h, t }) => {
  const bs = React.useMemo(() => blocos(h), [h]);
  let idx = -1;
  for (let i = 0; i < bs.length; i++) if (t >= bs[i].t0 - 0.05) idx = i;
  if (idx < 0) return null;
  const b = bs[idx];
  const fimFala = (h.fim ?? 0) - 1.2;
  if (idx === bs.length - 1 && t > fimFala + 0.6) return null;
  const pop = interpolate(t - b.t0, [0, 0.12], [0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 1420, width: "100%", textAlign: "center", transform: `scale(${pop})` }}>
      <span style={{ fontFamily, fontWeight: 800, fontSize: 92, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.75), 0 2px 0 rgba(0,0,0,0.5)", letterSpacing: 0.5 }}>
        {b.palavras.map((p, k) => {
          const ativa = t >= p.t - 0.04 && (k === b.palavras.length - 1 || t < b.palavras[k + 1].t - 0.04);
          return (
            <span key={k} style={{ color: ativa ? OURO : "#fff" }}>
              {p.w.replace(/[,;:]$/, "")}
              {k < b.palavras.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    </div>
  );
};

// ---------- vídeo ----------
export const HistoriaVideo: React.FC<THistoria> = (h) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const ini = iniciosEmFrames(h);
  const t = frame / fps;
  let atual = 0;
  ini.forEach((s, i) => {
    if (frame >= s) atual = i;
  });
  const tituloOp = interpolate(frame, [0, 8, ini[1] ?? 90, (ini[1] ?? 90) + 10], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  const refOp = interpolate(frame - (ini[atual] ?? 0), [0, 12], [0, 0.85], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {h.cenas.map((c, i) => {
        const s = ini[i];
        const e = i + 1 < ini.length ? ini[i + 1] : durationInFrames;
        if (frame < s || frame > e + FADE) return null;
        const op = i === 0 ? 1 : interpolate(frame, [s, s + FADE], [0, 1], { extrapolateRight: "clamp" });
        return (
          <AbsoluteFill key={i} style={{ opacity: op }}>
            <CenaView c={c} f={frame - s} dur={e - s} fps={fps} />
          </AbsoluteFill>
        );
      })}
      {/* escurecido na frente, para a legenda */}
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 62%, rgba(14,8,14,0.55) 74%, rgba(10,6,10,0.9) 100%)" }} />
      {atual > 0 && (
        <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily, fontWeight: 700, fontSize: 40, color: "#fff", opacity: refOp, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
          {h.cenas[atual].ref}
        </div>
      )}
      {tituloOp > 0 && (
        <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 150, lineHeight: 1.02, opacity: tituloOp, textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>
          <div style={{ color: "#fff" }}>{h.titulo[0]}</div>
          <div style={{ color: OURO }}>{h.titulo[1]}</div>
        </div>
      )}
      {!h.capa && <Legenda h={h} t={t} />}
      {h.audio && <Audio src={staticFile(h.audio)} />}
      {h.musica && <Audio src={staticFile(h.musica)} volume={0.13} />}
    </AbsoluteFill>
  );
};
