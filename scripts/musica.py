"""Compõe uma trilha original, calma e emotiva (sem direitos de terceiros) para as histórias.

Uso:  python scripts/musica.py [semente] [bpm]
Gera public/musica/trilha-<NN>.mp3 (~95s): pads suaves + piano em arpejo lento, tom de reflexão.
Sementes diferentes = progressões e melodias diferentes.
"""
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
SR = 44100
semente = int(sys.argv[1]) if len(sys.argv) > 1 else 1
BPM = float(sys.argv[2]) if len(sys.argv) > 2 else 72.0
rng = np.random.default_rng(semente)
BAT = 60.0 / BPM
DUR = 95.0
N = int(DUR * SR)
mix = np.zeros(N)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def piano(m, dur, vel):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(m)
    onda = sum(a * np.sin(2 * np.pi * f * k * t) for k, a in [(1, 1.0), (2, 0.35), (3, 0.12), (4, 0.05)])
    env = np.minimum(t / 0.008, 1) * np.exp(-t * 2.2)
    return onda * env * vel


def pad(ms, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in ms:
        for d in (-0.07, 0.07):  # leve desafinação = som mais cheio
            s += np.sin(2 * np.pi * hz(m) * (1 + d / 100) * t)
    ataque = np.minimum(t / 1.2, 1)
    solta = np.minimum((dur - t) / 1.2, 1)
    return s * ataque * solta / (len(ms) * 2)


def soma(sinal, ini):
    i = int(ini * SR)
    if i >= N:
        return
    fim = min(N, i + len(sinal))
    mix[i:fim] += sinal[: fim - i]


# progressões em Dó maior (graus a partir de 60)
PROGS = [
    [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]],  # C Am F G
    [[-7, -3, 0], [0, 4, 7], [-5, -1, 2], [-3, 0, 4]],  # F C G Am
    [[-3, 0, 4], [-7, -3, 0], [0, 4, 7], [-5, -1, 2]],  # Am F C G
]
tom = int(rng.integers(-3, 3))
prog = PROGS[semente % len(PROGS)]
COMP = 4 * BAT * 2  # cada acorde dura 2 compassos
t = 0.0
k = 0
while t < DUR:
    ac = [60 + tom + g for g in prog[k % len(prog)]]
    soma(pad([m - 12 for m in ac], COMP + 1.2) * 0.22, t)
    soma(pad([ac[0] - 24], COMP + 1.2) * 0.18, t)
    # arpejo de piano em colcheias, com variação
    notas = ac + [ac[1] + 12, ac[2]]
    for j in range(16):
        if rng.random() < 0.18:
            continue
        m = notas[(j + int(rng.integers(0, 2))) % len(notas)]
        if j % 4 == 0 and rng.random() < 0.5:
            m += 12
        soma(piano(m, 2.5, 0.16 + 0.05 * rng.random()), t + j * BAT / 2)
    t += COMP
    k += 1

# reverberação simples (ecos) e fade
eco = np.zeros_like(mix)
for atraso, g in [(0.13, 0.3), (0.29, 0.22), (0.47, 0.15), (0.71, 0.1)]:
    d = int(atraso * SR)
    eco[d:] += mix[:-d] * g
mix = mix + eco
fade = int(3 * SR)
mix[:int(1.5 * SR)] *= np.linspace(0, 1, int(1.5 * SR))
mix[-fade:] *= np.linspace(1, 0, fade)
mix = mix / np.max(np.abs(mix)) * 0.8

saida = RAIZ / "public" / "musica" / f"trilha-{semente:02d}.mp3"
saida.parent.mkdir(parents=True, exist_ok=True)
wav = saida.with_suffix(".wav")
with wave.open(str(wav), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-b:a", "160k", str(saida)], check=True)
wav.unlink()
print(f"Pronto: {saida}")
