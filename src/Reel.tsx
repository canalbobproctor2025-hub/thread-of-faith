import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/BarlowCondensed";
import { Cenario, Ondas } from "./Cenario";
import { NO_AR, OBJETOS } from "./Objetos";
import { Pessoa, VISUAIS } from "./Personagens";

// Motor dos Reels curtos (lotes): cenas rápidas, luz dourada, câmera em movimento.
const { fontFamily } = loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });
export const FPS = 30;
const OURO = "#f7b733";
const CHAO = 1500;
const G = 1.75;
const FADE = 7;

export type El = { t: string; x: number; y?: number; e: number; fl: string[]; txt?: string };
export type CenaR = { fala: string; ref: string; fundo: string; els: El[] };
export type ReelProps = {
  titulo: [string, string]; musica?: string; cenas: CenaR[]; capa?: boolean; arroba?: string;
  audio?: string; palavras?: [string, number][]; inicios?: number[]; fim?: number;
};
export const duracaoReel = (h: ReelProps) => Math.ceil((h.fim ?? h.cenas.length * 4) * FPS);

const POSES = ["aponta", "ceu", "grita", "ri", "reza", "segura", "abre"];

const Elemento: React.FC<{ a: El; f: number; dur: number; i: number }> = ({ a, f, dur, i }) => {
  const tem = (x: string) => a.fl.includes(x);
  const pessoa = VISUAIS[a.t];
  const Obj = OBJETOS[a.t];
  if (!pessoa && !Obj) throw new Error(`elemento desconhecido: ${a.t}`);
  if (a.t === "chuva") return <Obj f={f} dur={dur} />;
  const base = a.e * (pessoa ? G * pessoa.tam : 1);
  let x = a.x, y = a.y ?? (NO_AR.has(a.t) ? 620 : CHAO), rot = 0, op = 1, e = base;
  const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) } as const;
  if (tem("entra")) { const p = interpolate(f, [0, 30], [0, 1], ease); x -= 620 * (1 - p); if (pessoa && p < 1) y -= Math.abs(Math.sin(f / 3.5)) * 16; }
  if (tem("entrad")) { const p = interpolate(f, [0, 30], [0, 1], ease); x += 620 * (1 - p); if (pessoa && p < 1) y -= Math.abs(Math.sin(f / 3.5)) * 16; }
  if (tem("desce")) y -= 700 * (1 - interpolate(f, [0, 34], [0, 1], ease));
  if (tem("sobe")) y -= 900 * interpolate(f, [dur * 0.25, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  if (tem("anda")) { x += interpolate(f, [0, dur], [-90, 90]); if (pessoa) y -= Math.abs(Math.sin(f / 5)) * 9; }
  if (tem("cresce")) e *= interpolate(f, [0, dur], [0.75, 1.15]);
  if (tem("cai")) rot = pessoa ? interpolate(f, [dur * 0.45, dur * 0.45 + 18], [0, 86], { ...ease, easing: Easing.in(Easing.quad) }) : 0;
  if (tem("deita")) rot = -88;
  if (tem("surge")) { op = interpolate(f, [dur * 0.3, dur * 0.3 + 14], [0, 1], ease); e *= interpolate(op, [0, 1], [0.7, 1]); }
  if (tem("some")) op = interpolate(f, [dur * 0.45, dur * 0.8], [1, 0], ease);
  if (tem("treme")) x += Math.sin(f * 1.4 + i) * 4;
  if (tem("voa")) y += Math.sin(f / 13 + i) * 18;
  const pop = !pessoa && !tem("fixo") && NO_AR.has(a.t) ? interpolate(f, [0, 9], [0.5, 1], ease) : 1;
  const esq = tem("esq") ? -1 : 1;
  const pose = (POSES.find(tem) ?? "normal") as any;
  return (
    <g opacity={op}>
      {tem("luz") && !pessoa && <circle cx={x} cy={y} r={420} fill="url(#halo)" opacity={0.85} />}
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${e * esq * pop} ${e * pop * (pessoa ? 1 + Math.sin(f / 15 + i) * 0.01 : 1)})`} filter={tem("sombra") ? "url(#silhueta)" : undefined}>
        {pessoa
          ? <Pessoa v={pessoa.v} pose={pose} olhar={tem("esq") || tem("dir") ? 1 : 0} olhosFechados={tem("dorme")} piscar={(f + i * 37) % 95 > 90} bate={f} />
          : <Obj f={f} dur={dur} txt={a.txt} v={a.fl.find((z) => !["entra", "entrad", "esq", "luz", "surge", "anda", "voa", "desce", "sobe", "fixo", "cresce", "some", "treme", "sombra"].includes(z))} />}
      </g>
    </g>
  );
};

// câmeras alternadas: aproxima, afasta, desliza
const CAMERAS = [
  (p: number) => `scale(${1 + p * 0.13})`,
  (p: number) => `scale(1.12) translateX(${(0.5 - p) * 5}%)`,
  (p: number) => `scale(${1.14 - p * 0.12})`,
  (p: number) => `scale(1.12) translateX(${(p - 0.5) * 5}%)`,
];

// cena com mais de 5 s ganha um corte de aproximação no meio
const camera = (f: number, dur: number, n: number) => {
  const p = Math.min(1, f / dur);
  if (dur < 5 * FPS) return CAMERAS[n % 4](p);
  return p < 0.5 ? CAMERAS[n % 4](p * 2) : `scale(${1.2 + (p - 0.5) * 0.16})`;
};

const ordenar = (els: El[]) => {
  const anjos = els.filter((a) => a.t === "anjo");
  const resto = [...els.filter((a) => a.t === "estrela"), ...els.filter((a) => a.t !== "anjo" && a.t !== "estrela")];
  const k = resto.findIndex((a) => VISUAIS[a.t]);
  return k < 0 ? [...resto, ...anjos] : [...resto.slice(0, k), ...anjos, ...resto.slice(k)];
};

const Cena: React.FC<{ c: CenaR; f: number; dur: number; n: number }> = ({ c, f, dur, n }) => (
  <AbsoluteFill style={{ transform: camera(f, dur, n), transformOrigin: "50% 52%" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="halo"><stop offset="0" stopColor="#fffbe8" stopOpacity={0.85} /><stop offset="0.5" stopColor="#ffe9b0" stopOpacity={0.3} /><stop offset="1" stopColor="#ffe9b0" stopOpacity={0} /></radialGradient>
        <filter id="silhueta"><feFlood floodColor="#1e1428" floodOpacity={0.88} /><feComposite in2="SourceAlpha" operator="in" /></filter>
      </defs>
      <Cenario tipo={c.fundo} f={f} id={`c${n}`} />
      {/* anjos primeiro: as asas não podem cobrir as outras pessoas */}
      {c.els.filter((a) => VISUAIS[a.t] && a.fl.includes("luz")).map((a, i) => {
        const e = a.e * G * VISUAIS[a.t].tam;
        return <circle key={`l${i}`} cx={a.x} cy={(a.y ?? CHAO) - 290 * e} r={Math.max(420, 290 * e)} fill="url(#halo)" opacity={0.85} />;
      })}
      {ordenar(c.els).map((a, i) => <Elemento key={i} a={a} f={f} dur={dur} i={i} />)}
      {(c.fundo === "mar" || c.fundo === "tempestade") && <Ondas tipo={c.fundo} f={f} />}
      {Array.from({ length: 16 }, (_, i) => {
        const y = 1500 - ((i * 173 + f * (1.6 + (i % 4) * 0.5)) % 1400);
        return <circle key={i} cx={(i * 263) % 1080 + Math.sin(f / 22 + i) * 26} cy={y} r={3 + (i % 3) * 2} fill="#ffe7a0" opacity={0.3 + 0.35 * Math.sin(f / 9 + i * 2)} />;
      })}
    </svg>
  </AbsoluteFill>
);

type Bloco = { p: { w: string; t: number }[]; t0: number };
const blocos = (h: ReelProps): Bloco[] => {
  const out: Bloco[] = []; let b: Bloco | null = null; let c = 0; const ini = h.inicios ?? [];
  (h.palavras ?? []).forEach(([w, t]) => {
    let nova = false;
    while (c + 1 < ini.length && t >= ini[c + 1]) { c++; nova = true; }
    const ant = b ? b.p[b.p.length - 1].w : "";
    const tam = b ? b.p.map((q) => q.w).join(" ").length + 1 + w.length : 0;
    if (!b || nova || b.p.length >= 3 || tam > 18 || /[.,:;?!]$/.test(ant)) { b = { p: [], t0: t }; out.push(b); }
    b.p.push({ w, t });
  });
  return out;
};

const Legenda: React.FC<{ h: ReelProps; t: number }> = ({ h, t }) => {
  const bs = React.useMemo(() => blocos(h), [h]);
  let k = -1;
  for (let i = 0; i < bs.length; i++) if (t >= bs[i].t0 - 0.05) k = i;
  if (k < 0) return null;
  const b = bs[k];
  const pop = interpolate(t - b.t0, [-0.05, 0.1], [0.86, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 1485, width: "100%", textAlign: "center", transform: `scale(${pop})`, fontFamily, fontWeight: 800, fontSize: 106, color: "#fff", textShadow: "0 5px 16px rgba(0,0,0,0.85), 0 0 5px rgba(0,0,0,0.9)" }}>
      {b.p.map((q, i) => {
        const on = t >= q.t - 0.04 && (i === b.p.length - 1 || t < b.p[i + 1].t - 0.04);
        return <span key={i} style={{ color: on ? OURO : "#fff" }}>{q.w.replace(/[,;:]$/, "")}{i < b.p.length - 1 ? " " : ""}</span>;
      })}
    </div>
  );
};

export const ReelVideo: React.FC<ReelProps> = (h) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const ini = (h.inicios ?? h.cenas.map((_, i) => i * 4)).map((x) => Math.round(x * fps));
  let at = 0;
  ini.forEach((x, i) => { if (frame >= x) at = i; });
  const fimT = ini[1] ?? 100;
  const tOp = h.capa ? 1 : interpolate(frame, [fimT - 2, fimT + 7], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const maior = Math.max(...h.titulo.map((x) => x.length));
  const tam = Math.min(h.capa ? 190 : 160, Math.floor(2150 / maior));
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {h.cenas.map((c, i) => {
        const a = ini[i], b = i + 1 < ini.length ? ini[i + 1] : durationInFrames;
        if (frame < a || frame > b + FADE) return null;
        return <AbsoluteFill key={i} style={{ opacity: i === 0 ? 1 : interpolate(frame, [a, a + FADE], [0, 1], { extrapolateRight: "clamp" }) }}><Cena c={c} f={h.capa ? 60 : frame - a} dur={Math.max(1, b - a)} n={i} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(10,6,14,0.35) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 64%, rgba(14,8,14,0.5) 76%, rgba(10,6,10,0.85) 100%)" }} />
      {at > 0 && <div style={{ position: "absolute", top: 235, width: "100%", textAlign: "center", fontFamily, fontWeight: 700, fontSize: 42, color: "#fff", opacity: 0.9, textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{h.cenas[at].ref}</div>}
      {tOp > 0 && (
        <div style={{ position: "absolute", top: 270, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: tam, lineHeight: 1.02, opacity: tOp, textShadow: "0 6px 22px rgba(0,0,0,0.85), 0 0 6px rgba(0,0,0,0.8)" }}>
          <div style={{ color: "#fff" }}>{h.titulo[0]}</div><div style={{ color: OURO }}>{h.titulo[1]}</div>
        </div>
      )}
      {!h.capa && <Legenda h={h} t={frame / fps} />}
      <div style={{ position: "absolute", top: 1660, width: "100%", textAlign: "center", fontFamily, fontWeight: 700, fontSize: 34, color: "#fff", opacity: 0.5 }}>{h.arroba ?? "@threadoffaith_79"}</div>
      {h.audio && <Audio src={staticFile(h.audio)} />}
      {h.musica && <Audio src={staticFile(h.musica)} volume={(f) => 0.16 * interpolate(f, [durationInFrames - 20, durationInFrames], [1, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
    </AbsoluteFill>
  );
};
