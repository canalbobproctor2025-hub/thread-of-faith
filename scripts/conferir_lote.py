"""Conferência independente do corte: transcreve cada mp3 (Whisper local) e compara com o roteiro.
Uso: python scripts/conferir_lote.py lote02"""
import difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

sys.stdout.reconfigure(encoding="utf-8")
R = Path(__file__).resolve().parent.parent
lote = sys.argv[1]
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=6)
norm = lambda t: re.sub(r"[^a-z ]", "", t.lower().replace("-", " ")).split()
ruins = 0


def ler(arq):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(arq), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


for n in json.loads((R / "lote" / lote / "ordem.json").read_text(encoding="utf-8")):
    h = json.loads((R / "historias" / lote / f"{n}.json").read_text(encoding="utf-8"))
    a = norm(" ".join(c["fala"] for c in h["cenas"]))
    segs, _ = m.transcribe(ler(R / "public" / h["audio"]), language="en", word_timestamps=True, beam_size=1)
    ws = [w for s in segs for w in s.words]
    b = norm(" ".join(w.word for w in ws))
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    # diferença entre o tempo da legenda e o tempo ouvido, nas palavras iguais
    plan = [(norm(w), t) for w, t in h["palavras"]]
    ouv = [(norm(w.word), w.start) for w in ws]
    pa = [(x, t) for k, t in plan for x in k]; pb = [(x, t) for k, t in ouv for x in k]
    d = sorted(abs(pa[i.a + k][1] - pb[i.b + k][1]) for i in difflib.SequenceMatcher(None, [x for x, _ in pa], [x for x, _ in pb], autojunk=False).get_matching_blocks() for k in range(i.size))
    ok = sm.ratio() > 0.9 and difflib.SequenceMatcher(None, a[:4], b[:4]).ratio() >= 0.5 and difflib.SequenceMatcher(None, a[-4:], b[-4:]).ratio() >= 0.5
    ruins += not ok
    print(f"{'ok ' if ok else 'VER'} {n:<20} igual {sm.ratio():.0%} | legenda: mediana {d[len(d)//2]:.2f}s p95 {d[int(len(d)*.95)]:.2f}s", "" if ok else f"\n   {' '.join(a[:5])} ... {' '.join(a[-5:])}\n   {' '.join(b[:5])} ... {' '.join(b[-5:])}", flush=True)
print("problemas:", ruins)
