"""Lote de Reels com UM único áudio do Dark Planner (gasta 1 da cota para o lote inteiro).

  python scripts/lote.py montar lote02   # historias/lote02/_fonte.txt -> historias/lote02/<nome>.json + lote/lote02/texto.txt
  python scripts/lote.py gerar  lote02   # 1 chamada ao Dark Planner -> lote/lote02/lote.mp3 (+ SRT); nunca gera duas vezes
  python scripts/lote.py cortar lote02   # 1 mp3 por Reel + tempos; se qualquer conferência falhar, não corta nada
  python scripts/lote.py folha  lote02 [nomes...]   # imagens de conferência das cenas em out/folhas/
  python scripts/lote.py render lote02   # renderiza o que falta em out/lote02/ (mp4 + capa png)
  python scripts/lote.py fila   lote02   # ordem de postagem: postagem/fila/lote02/NN-nome.mp4/.png/.txt

Formato do _fonte.txt (um bloco por Reel):
  # nome | título linha 1 | título linha 2 | hashtags
  > legenda do post
  fundo | referência | fala | elementos   (6 linhas = 6 cenas)
Elemento: tipo x escala [y=N] [t=TEXTO_COM_SUBLINHADO] opções... ; separados por ";"
  poses: aponta ceu grita ri reza segura abre | movimento: entra entrad anda desce sobe cai voa treme cresce surge some
  outros: luz esq dir deita dorme sombra
Corte: 3 s de pausa entre Reels; o ponto previsto pelo SRT (contando palavras) precisa coincidir com um silêncio real.
"""
import json
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from narrar import ANTECIPA, DARKPLANNER, VOZ, ler_trechos  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
PAUSA = ' <break time="0.35s"/> '
PAUSA_REEL = ' <break time="3s"/> '
SILENCIO_MIN, TOLERANCIA = 1.6, 1.6
FIM_EXTRA = 1.3
NPX = "npx.cmd" if sys.platform == "win32" else "npx"
TRILHAS = [f"musica/trilha-{i:02d}.mp3" for i in (1, 2, 3, 4)]
TAGS = "#bible #jesus #christian #faith #biblestories"


def elemento(txt, erro):
    ps = txt.split()
    el = {"t": ps[0], "x": float(ps[1]), "e": float(ps[2]), "fl": []}
    for p in ps[3:]:
        if p.startswith("y="):
            el["y"] = float(p[2:])
        elif p.startswith("t="):
            t = p[2:]
            if t.endswith("_gde"):
                t = t[:-4]
                el["fl"].append("gde")
            el["txt"] = t.replace("_", " ")
        elif re.fullmatch(r"[a-z]+", p):
            el["fl"].append(p)
        else:
            erro(f"opção estranha {p!r} em {txt!r}")
    return el


def ler_fonte(lote):
    erros, reels = [], []
    for b in re.split(r"(?m)^# ", (RAIZ / "historias" / lote / "_fonte.txt").read_text(encoding="utf-8"))[1:]:
        ls = [l for l in b.strip().splitlines() if l.strip()]
        nome, t1, t2, tags = [x.strip() for x in ls[0].split("|")]
        erro = lambda m, n=nome: erros.append(f"{n}: {m}")
        if not ls[1].startswith(">"):
            erro("falta a legenda")
        cenas = []
        for l in ls[2:]:
            ps = [x.strip() for x in l.split("|")]
            if len(ps) != 4:
                erro(f"linha com {len(ps)} partes: {l[:60]}")
                continue
            if re.search(r"[\d<>\[\]{}]", ps[2]):
                erro(f"número com algarismo ou tag na fala: {ps[2]!r}")
            cenas.append({"fundo": ps[0], "ref": ps[1], "fala": ps[2], "els": [elemento(x.strip(), erro) for x in ps[3].split(";") if x.strip()]})
        legenda = f"{ls[1][1:].strip()}\n\nFollow @threadoffaith_79 for a new Bible story every day.\n\n{TAGS} " + " ".join("#" + t for t in tags.split())
        reels.append({"nome": nome, "titulo": [t1, t2], "legenda": legenda, "musica": TRILHAS[len(reels) % 4], "cenas": cenas})
    nomes = [r["nome"] for r in reels]
    if len(set(nomes)) != len(nomes):
        erros.append("nome repetido")
    if erros:
        sys.exit("Corrija:\n- " + "\n- ".join(erros))
    return reels


def pastas(lote):
    return RAIZ / "historias" / lote, RAIZ / "lote" / lote


def salvar(arq, d):
    arq.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def montar(lote):
    """Pode rodar de novo depois do áudio para mudar o DESENHO; se a fala mudou, recusa."""
    dest, trab = pastas(lote)
    trab.mkdir(parents=True, exist_ok=True)
    reels = ler_fonte(lote)
    texto = PAUSA_REEL.join(PAUSA.join(c["fala"] for c in r["cenas"]) for r in reels)
    if (trab / "lote.mp3").exists() and (trab / "texto.txt").read_text(encoding="utf-8") != texto:
        sys.exit("O áudio do lote já existe e alguma fala ou a ordem mudou: não posso remontar.")
    (trab / "texto.txt").write_text(texto, encoding="utf-8")
    salvar(trab / "ordem.json", [r["nome"] for r in reels])
    for r in reels:
        arq = dest / f"{r['nome']}.json"
        if arq.exists():
            velho = json.loads(arq.read_text(encoding="utf-8"))
            r.update({k: velho[k] for k in ("audio", "palavras", "inicios", "fim") if k in velho})
        salvar(arq, r)
    pal = [sum(len(c["fala"].split()) for c in r["cenas"]) for r in reels]
    print(f"{len(reels)} Reels | {len(texto)} caracteres | palavras por Reel {min(pal)}-{max(pal)}")


def gerar(lote):
    _, trab = pastas(lote)
    mp3 = trab / "lote.mp3"
    if mp3.exists():
        return print("Áudio do lote já existe, não vou gastar outro.")
    subprocess.run([sys.executable, DARKPLANNER, "gerar", str(trab / "texto.txt"), str(mp3), VOZ, "--srt"], check=True)


def silencios(mp3):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mp3), "-af", f"silencedetect=noise=-40dB:d={SILENCIO_MIN}", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    return list(zip([float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)],
                    [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]))


def duracao(arq):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(arq)],
                                capture_output=True, text=True, check=True).stdout.strip())


def cortar(lote):
    dest, trab = pastas(lote)
    mp3 = trab / "lote.mp3"
    reels = [json.loads((dest / f"{n}.json").read_text(encoding="utf-8")) for n in json.loads((trab / "ordem.json").read_text(encoding="utf-8"))]
    ini, fim, txt = [], [], []
    for a, b, t in ler_trechos(mp3.with_suffix(".srt")):
        ws = t.split()
        pesos = [len(w) + 2 for w in ws]
        acc = 0
        for w, p in zip(ws, pesos):
            ini.append(a + (b - a) * acc / sum(pesos))
            acc += p
            fim.append(a + (b - a) * acc / sum(pesos))
            txt.append(w)
    esp = [w for r in reels for c in r["cenas"] for w in c["fala"].split()]
    norm = lambda w: re.sub(r"[^a-z]", "", w.lower())
    dif = [k for k, (x, y) in enumerate(zip(esp, txt)) if norm(x) != norm(y)]
    if len(esp) != len(txt) or dif:
        k = dif[0] if dif else min(len(esp), len(txt))
        sys.exit(f"SRT {len(txt)} palavras x roteiro {len(esp)}; diferença na {k}: {esp[k:k+6]} | {txt[k:k+6]}")
    sils, total = silencios(mp3), duracao(mp3)
    prim, g = [], 0
    for r in reels:
        prim.append(g)
        g += sum(len(c["fala"].split()) for c in r["cenas"])
    print(f"{total / 60:.1f} min | silêncios longos {len(sils)} | Reels {len(reels)}")
    ci, cf, prob = [0.0], [], []
    for k in range(1, len(reels)):
        c = [(abs(e - ini[prim[k]]), s, e) for s, e in sils if abs(e - ini[prim[k]]) <= TOLERANCIA]
        if not c:
            prob.append(f"{reels[k]['nome']}: nenhum silêncio longo perto de {ini[prim[k]]:.2f}s")
            continue
        _, s, e = min(c)
        cf.append(min(s + 0.3, e))
        ci.append(max(s, e - 0.12))
    cf.append(total)
    if prob or len(set(ci)) != len(reels):
        sys.exit("Corte cancelado, nada foi alterado:\n- " + "\n- ".join(prob or ["dois Reels no mesmo silêncio"]))
    pasta = RAIZ / "public" / "audio" / lote
    pasta.mkdir(parents=True, exist_ok=True)
    for k, r in enumerate(reels):
        a, b = ci[k], cf[k]
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", str(mp3), "-c:a", "libmp3lame", "-q:a", "2",
                        str(pasta / f"{r['nome']}.mp3")], check=True)
        inicios, p = [], prim[k]
        for c in r["cenas"]:
            inicios.append(0.0 if not inicios else round(max(0.0, ini[p] - a - ANTECIPA), 3))
            p += len(c["fala"].split())
        r.update(audio=f"audio/{lote}/{r['nome']}.mp3", palavras=[[txt_ok, round(max(0.0, ini[i] - a), 3)] for i, txt_ok in zip(range(prim[k], p), esp[prim[k]:p])],
                 inicios=inicios, fim=round(b - a + FIM_EXTRA - 0.3, 3))
        salvar(dest / f"{r['nome']}.json", r)
        print(f"{r['nome']:<22} {r['fim']:5.1f}s")
    print(f"OK: {len(reels)} áudios cortados e sincronizados.")


def remotion(cmd, cwd, check=True):
    """Roda o Remotion; repete se falhar por motivo passageiro (porta ocupada, navegador caiu)."""
    for t in range(4):
        if subprocess.run(cmd, cwd=cwd).returncode == 0:
            return
        print("repetindo...", flush=True)
        time.sleep(3 + 4 * t)
    sys.exit("Remotion falhou 4 vezes: " + " ".join(cmd))


def pacote():
    """Monta o projeto uma vez só; todos os renders usam a mesma cópia."""
    dest = RAIZ / "out" / "pacote"
    remotion([NPX, "remotion", "bundle", "src/index.ts", "--out-dir", str(dest), "--log=error"], cwd=RAIZ, check=True)
    return str(dest)


def folha(lote):
    dest, trab = pastas(lote)
    nomes = sys.argv[3:] or json.loads((trab / "ordem.json").read_text(encoding="utf-8"))
    pac, saida = pacote(), RAIZ / "out" / "folhas"
    saida.mkdir(parents=True, exist_ok=True)
    from concurrent.futures import ThreadPoolExecutor

    def uma(n):
        r = json.loads((dest / f"{n}.json").read_text(encoding="utf-8"))
        ini = r.get("inicios") or [i * 4 for i in range(len(r["cenas"]))]
        fs = [round(((a + b) / 2 + (b - a) * 0.25) * 30) for a, b in zip(ini, ini[1:] + [r.get("fim", len(ini) * 4)])]
        tmp = saida / n
        shutil.rmtree(tmp, ignore_errors=True)
        tmp.mkdir(parents=True)
        for i, f in enumerate(fs):
            remotion([NPX, "remotion", "still", pac, "Reel", str(tmp / f"{i}.jpeg"), f"--props={dest / (n + '.json')}", f"--frame={f}",
                            "--image-format=jpeg", "--scale=0.3", "--log=error"], cwd=RAIZ, check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp / "%d.jpeg"), "-vf", "tile=6x1", "-frames:v", "1", str(saida / f"{n}.jpg")], check=True)
        shutil.rmtree(tmp)
        return n
    with ThreadPoolExecutor(5) as ex:
        for n in ex.map(uma, nomes):
            print(n, flush=True)


def render(lote):
    dest, trab = pastas(lote)
    saida = RAIZ / "out" / lote
    saida.mkdir(parents=True, exist_ok=True)
    nomes = sys.argv[3:] or json.loads((trab / "ordem.json").read_text(encoding="utf-8"))
    falta = [n for n in nomes if not ((saida / f"{n}.mp4").exists() and (saida / f"{n}.png").exists())]
    pac = pacote() if falta else ""
    for i, n in enumerate(falta, 1):
        arq, mp4, bruto = dest / f"{n}.json", saida / f"{n}.mp4", trab / f"{n}.bruto.mp4"
        capa = trab / f"{n}.capa.json"
        salvar(capa, {**json.loads(arq.read_text(encoding="utf-8")), "capa": True})
        remotion([NPX, "remotion", "still", pac, "Reel", str(saida / f"{n}.png"), f"--props={capa}", "--frame=0", "--log=error"], cwd=RAIZ, check=True)
        remotion([NPX, "remotion", "render", pac, "Reel", str(bruto), f"--props={arq}", "--concurrency=10", "--gl=angle", "--jpeg-quality=90", "--log=error"], cwd=RAIZ, check=True)
        tmp = trab / f"{n}.tmp.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(bruto), "-vf", "scale=out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium",
                        "-crf", "20", "-maxrate", "5000k", "-bufsize", "10000k", "-profile:v", "high", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
                        "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(tmp)], check=True)
        tmp.replace(mp4)
        bruto.unlink()
        capa.unlink()
        print(f"[{i}/{len(falta)}] {n}", flush=True)


def fila(lote):
    dest, trab = pastas(lote)
    ordem = json.loads((trab / "ordem.json").read_text(encoding="utf-8"))
    pub = dest / "_ordem_postagem.txt"  # opcional: ordem diferente da do áudio
    if pub.exists():
        nova = pub.read_text(encoding="utf-8").split()
        if sorted(nova) != sorted(ordem):
            sys.exit(f"_ordem_postagem.txt não bate com o lote: {set(nova) ^ set(ordem)}")
        ordem = nova
    q = RAIZ / "postagem" / "fila" / lote
    q.mkdir(parents=True, exist_ok=True)
    prontos = 0
    for i, n in enumerate(ordem, 1):
        if not (RAIZ / "out" / lote / f"{n}.mp4").exists():
            if "--parcial" in sys.argv:
                break  # só envia o começo da fila, sem pular ninguém
            sys.exit(f"falta renderizar {n}")
        prontos += 1
        for ext in ("mp4", "png"):
            shutil.copy2(RAIZ / "out" / lote / f"{n}.{ext}", q / f"{i:02d}-{n}.{ext}")
        (q / f"{i:02d}-{n}.txt").write_text(json.loads((dest / f"{n}.json").read_text(encoding="utf-8"))["legenda"] + "\n", encoding="utf-8")
    print(f"{prontos} de {len(ordem)} Reels na fila {q}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    sys.stdout.reconfigure(encoding="utf-8")
    {"montar": montar, "gerar": gerar, "cortar": cortar, "folha": folha, "render": render, "fila": fila}[sys.argv[1]](sys.argv[2])
