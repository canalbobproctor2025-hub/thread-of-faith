# Thread of Faith

Instagram **Thread of Faith** **@threadoffaith_79** (ligada à Página do Facebook "Thread Of Faith"; a @threadoffaith9 também existe, mas NÃO é a usada, decisão do usuário em 2026-12-15): página de conteúdo bíblico em **inglês**,
no estilo da página @tracodefe9 (https://www.instagram.com/tracodefe9/). Versões em espanhol e francês virão depois, em pastas próprias.

## Regras fixas
- **5 Reels por dia, todos os dias, postados automaticamente** (sem depender do PC: mesmo esquema de nuvem do Airfryer Todo Dia, skill `instagram-nuvem`).
- Todo conteúdo (narração, texto na tela, legenda, hashtags) em inglês.
- Versículos da King James Version (KJV), que é de domínio público.
- Os Reels devem ser bem parecidos com os da @tracodefe9 (formato, ritmo, estilo visual).
- Narração pelo Dark Planner (cota de 50/dia dividida com os outros canais). Nunca gerar áudio só de teste.

## Conteúdo
- Roteiros: `posts/semana01.md` (7 primeiros).

## Formato dos Reels (igual à @tracodefe9) — APROVADO pelo usuário em 2026-12-15 (modelo: historias/001-david-goliath.json)
- História bíblica animada, ~70–75 s: título grande no início (frase da história, 2ª linha em dourado), referência KJV
  pequena no topo de cada cena, legenda palavra por palavra (Barlow Condensed, palavra falada em dourado),
  desenho 2D chapado (Remotion + SVG), céu em degradê com raios de luz, ícones em bolhas de luz, final com aplicação e "Comment: ...".
- Cada Reel = `historias/NNN-nome.json` (cenas: fala, ref, fundo noite|dia|tarde|aurora, atores, ícones).
- `python scripts/narrar.py historias/<x>.json` → 1 áudio no Dark Planner (voz Adam - Deep English Story Voice
  `08ae497d-de82-4fc8-a154-9d99773fda14`), grava tempos de palavras/cenas no JSON.
- `python scripts/render.py historias/<x>.json` → `out/<x>.mp4`. Trilha: `python scripts/musica.py <semente>` (original).
- Código: `src/Historia.tsx` (vídeo, legenda), `src/Personagens.tsx` (davi, golias, saul, pessoa, soldado, multidão), `src/Fundo.tsx`.

## Postagem automática (skill instagram-nuvem)
- `scripts/postar_ig.py` + `scripts/relogio.py`, workflows em `.github/workflows/` (relogio.yml e postar.yml).
- Horários (Brasília): 10:00, 14:00, 17:00, 21:00, 23:00 = 8h, 12h, 15h, 19h, 21h em Nova York (público dos EUA).
- App da Meta reutilizado do Airfryer ("Airfryer Todo Dia Publicador"); FB_APP_ID/FB_APP_SECRET no `.env`.
- Tokens só no `.env` (o usuário cola). Nunca imprimir nem pedir token no chat.
- Repo público: canalbobproctor2025-hub/thread-of-faith. Conta configurada: @threadoffaith_79 (token de Página, não expira, no .env).
- Envio na nuvem é por `video_url` (link público do Release): nesta conta o upload direto (rupload) recusou arquivos ≥ ~9 MB
  com ProcessingFailedError (3 MB passou). O repo precisa continuar público e o nome do arquivo no Release = NN-nome.mp4.
