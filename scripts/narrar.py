"""Gera a narração de uma história pelo Dark Planner e marca o tempo de cada palavra e cena.

Uso:  python scripts/narrar.py historias/001-david-goliath.json [--forcar]

- Junta as falas das cenas (1 por cena) com pausas e gera 1 áudio (gasta 1 da cota).
- Se o mp3 já existir, NÃO gera de novo (use --forcar para gastar outro áudio).
- Grava no JSON: "audio", "palavras" ([palavra, início_s]), "inicios" (início de cada cena) e "fim".
"""
import json
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DARKPLANNER = str(Path.home() / ".claude" / "darkplanner" / "darkplanner.py")
VOZ = "08ae497d-de82-4fc8-a154-9d99773fda14"  # Adam - Deep English Story Voice (en americano, calmo, narração)
PAUSA = ' <break time="0.45s"/> '
ANTECIPA = 0.15  # a cena entra um pouquinho antes da fala
FIM_EXTRA = 1.8  # segundos depois da última palavra


def seg(t):
    h, m, s = t.replace(",", ".").split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)


def ler_trechos(caminho: Path):
    blocos = re.split(r"\n\s*\n", caminho.read_text(encoding="utf-8-sig").strip())
    trechos = []
    for b in blocos:
        linhas = [l for l in b.splitlines() if l.strip()]
        tempo = next((l for l in linhas if "-->" in l), None)
        if not tempo:
            continue
        ini, fim = [seg(x.strip()) for x in tempo.split("-->")]
        texto = " ".join(linhas[linhas.index(tempo) + 1:]).strip()
        trechos.append((ini, fim, texto))
    return trechos


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    forcar = "--forcar" in sys.argv
    arq = Path(args[0]).resolve()
    h = json.loads(arq.read_text(encoding="utf-8"))
    falas = [c["fala"] for c in h["cenas"]]

    nome = arq.stem
    mp3 = RAIZ / "public" / "audio" / f"{nome}.mp3"
    srt = mp3.with_suffix(".palavra.srt")
    mp3.parent.mkdir(parents=True, exist_ok=True)
    if mp3.exists() and srt.exists() and not forcar:
        print(f"Áudio já existe, reaproveitando: {mp3.name}")
    else:
        txt = mp3.with_suffix(".txt")
        txt.write_text(PAUSA.join(falas), encoding="utf-8")
        subprocess.run([sys.executable, DARKPLANNER, "gerar", str(txt), str(mp3), VOZ, "--srt"], check=True)

    # Cada trecho do SRT tem ~8 palavras; dentro do trecho, o tempo é dividido pelo tamanho das palavras.
    trechos = ler_trechos(srt)
    tempos = []
    for ini, fim, texto in trechos:
        ws = texto.split()
        pesos = [len(w) + 2 for w in ws]
        tot = sum(pesos)
        acc = 0
        for p in pesos:
            tempos.append(ini + (fim - ini) * acc / tot)
            acc += p

    palavras = [w for f in falas for w in f.split()]
    if len(palavras) != len(tempos):
        sys.exit(f"contagem de palavras não bate: roteiro {len(palavras)} x SRT {len(tempos)}")

    inicios, k = [], 0
    for f in falas:
        inicios.append(0.0 if k == 0 else max(0.0, tempos[k] - ANTECIPA))
        k += len(f.split())

    h["audio"] = f"audio/{nome}.mp3"
    h["palavras"] = [[w, round(t, 3)] for w, t in zip(palavras, tempos)]
    h["inicios"] = [round(t, 3) for t in inicios]
    h["fim"] = round(trechos[-1][1] + FIM_EXTRA, 3)
    arq.write_text(json.dumps(h, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Duração: {h['fim']:.1f}s | cenas começam em: {h['inicios']}")


if __name__ == "__main__":
    main()
