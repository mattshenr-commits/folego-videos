# Estúdio Contexto Entrelinhas — como produzir

Canal sem rosto **Contexto Entrelinhas**: economia, política e notícias, explicados sem economês.
Contas: Instagram `@contextoentrelinhas` (Windsor `17841446573137571`), YouTube (Windsor `242080`), TikTok "Contexto Entrelinhas" (o dono posta à mão).
Planilha do plano (Calendário, Rotina, Metas, Ações): https://claude.ai/artifact/6Tw6aN4pzxYq3s9PU87iF3
Planilha de ideias: https://claude.ai/artifact/2oYYcryTKp8zFAK7J851pz · Série Mentes da Economia: https://claude.ai/artifact/A2BM7kKpxa6wcS52BkNxqA

## Identidade (não mude)
- Logo "contexto//entrelinhas"; cores amarelo #FFD60A, azul #1F3FE0, preto #0A0A0A, branco #FFFFFF; fontes Archivo Black (títulos) e Inter Tight (texto).
- Fundos: vídeos normais **branco**; série Mentes da Economia **azul**; stories Contexto do Dia **preto**; Vila Entrelinhas **branco com desenhos**.
- O cabeçalho "contexto//entrelinhas" fica SEMPRE no topo, na mesma posição, desde o 1º quadro (já está nos templates; não mexa).
- Vertical 540×960 renderizado em 2x (1080×1920), 30 fps.
- Voz: **pt-BR-AntonioNeural a +7%** (vídeos) e +8% (série e stories). A Thalita saiu do serviço. Escreva siglas e nomes estrangeiros como se pronunciam: "Féd", "Trâmpi", "Envídia", "Násdac", "pêirol", "ésse-é-cê", "Dau Djôns", "Óracol", "Kêinz", "Ráiek", "Chúmpeter", "Alfred Marxal". Evite frases muito curtas e soltas (podem sair com sotaque espanhol).

## Regras de crescimento (todo vídeo)
- Gancho nos 2 primeiros segundos, com texto grande visível JÁ no 1º quadro (`data-d="-1"` nos elementos do gancho).
- O gancho fala do espectador ou de alguém famoso, nunca de um conceito ("12 pessoas vão decidir o preço do seu celular", não "Fed decide juros").
- Uma mudança visual a cada 2–3 s; termine com pergunta binária fácil (SIM/NÃO, 16 ou 18) + "salva" ou "manda pra quem…".
- Duração: **curto 30–45 s (6–8 falas)**; Vila Entrelinhas até 60 s; versão longa (até 1min45) só para a série no YouTube.
- Neutralidade: os dois lados com o mesmo espaço; fatos com fonte; boato rotulado como boato; nada de opinião sobre candidatos.
- Todo número vem de fonte conferida na web (abrir a página, não só o snippet). Se fontes divergem, use a mais conservadora ou não use o número. Nunca invente.
- Rótulo de IA: sempre `is_ai_generated: true` no Instagram.

## Formatos
| Tipo | Base para copiar (`studio/templates/`) | Observação |
|---|---|---|
| Vila Entrelinhas (fábula: 🐦 Tucano = governo, 🐜 Formigas = povo, 🦊 Raposa azul = mercado, fichas amarelas com "//" = dinheiro) | `vila_divida1.html` | Melhor retenção e salvamentos. Personagens em `<symbol>`; traço tremido (filtro `wob`); legenda em tarja amarela 2–3 palavras. Dívida pública é ferramenta, não vilã. |
| Polêmico "dois lados" | `branco_maioridade.html` | Cena A FAVOR × CONTRA com o mesmo espaço; fecho com botões (ex.: 16 × 18). |
| Notícia quente / Seu bolso | `branco_salario.html`, `branco_dolar.html` | Números do dia conferidos. |
| Mentes da Economia (série, azul) | `serie_ep05_marshall.html` | Formato fixo: pergunta-gancho → quem foi → ideia em 1 frase → como funciona (exemplo brasileiro) → onde se vê hoje → nas entrelinhas (crítica) → próximo episódio (sem dia da semana). Retrato: `python3 studio/retratos/retrato.py foto.jpg nome --face x,y,w,h` (o dono manda a foto; sem foto, não gere o episódio). Capa (cena 2) no layout compacto, que cabe no recorte 3:4 do perfil. |
| Recorte | o template do vídeo original (`branco_bb`, `branco_ouro_bitcoin`, `branco_ajuste_fiscal`, `branco_fed`, `serie_ep03_malthus`, `serie_ep04_marx`, …) | Versão curta (30–45 s) de um vídeo já postado: reescreva 6–7 falas mais diretas, reaproveite as cenas mais fortes (gancho, número principal, pergunta). Confira se os números ainda valem. |
| Stories Contexto do Dia (preto) | `studio/stories/stories.py` + `data_exemplo.py` | 10 notícias de ONTEM (4 Brasil, 3 mundo/mercados, 3 cripto) em 3 vídeos, sem legenda, data de HOJE no topo. Segunda-feira: notícias do fim de semana e mercados do fechamento de sexta. Cada story precisa ter **no máximo 58 s** (limite do Instagram): se passar, encurte as falas. |

## Como montar um vídeo
1. Pauta: `pautas.md` (a linha com a data de hoje e o horário). Pesquise e confira os números.
2. Roteiro: `trabalho/<slug>/roteiro.json` = lista de falas (uma por cena).
3. Narração: `python3 studio/gen_tts.py trabalho/<slug>/roteiro.json trabalho/<slug>/aud +7%` (imprime as palavras de cada fala: use-as nas marcas `{{cena:palavra}}`).
4. Template: copie a base para `trabalho/<slug>/tpl.html` e troque só os blocos `<div class="scene" id="sN">`; ajuste a etiqueta do topo (ECONOMIA, POLÍTICA, MUNDO, CRIPTO) e a linha de fontes do rodapé. Imagens com caminho relativo ao template.
5. Prévia: `python3 studio/render.py trabalho/<slug>/tpl.html trabalho/<slug>/aud --preview trabalho/<slug>/prev.png` e OLHE a imagem: texto cortado, sobreposição, gancho visível no quadro 0, cabeçalho no lugar.
6. Final: `python3 studio/render.py trabalho/<slug>/tpl.html trabalho/<slug>/aud trabalho/<slug>/<arquivo>.mp4` (rodar com nohup em segundo plano e esperar; ~5–10 min). Conferir `ok_end: True`.
7. Conferir 3 quadros do mp4 final (ffmpeg -ss … -frames:v 1) antes de mandar.
8. Capa: `ffmpeg -ss <segundo do gancho> -i video.mp4 -frames:v 1 -q:v 2 capa.jpg` (o gancho já é a capa).

## Legenda (padrão)
Instagram: gancho em 1 linha + emoji → contexto em 2–3 linhas → bullets com os números → "💡 Nas entrelinhas: …" → pergunta binária "👇 … Comenta SIM ou NÃO" → "📌 Salva" ou "📤 Manda pra quem…" → Fontes → 5–8 hashtags (#contextoentrelinhas + tema). Legenda curta no TikTok (1–2 linhas + 4–6 hashtags + #fy). YouTube: título com a palavra de busca no começo (máx. 100 caracteres, com #shorts) + descrição de 2–3 linhas.
Comentário fixado (o dono fixa): a mesma pergunta binária.

## Publicação (só depois do OK do dono)
1. Copiar o mp4 para `contexto/reels/AAAA-MM-DD_HHh_<slug>.mp4` e a capa para `contexto/capas/AAAA-MM-DD_HHh_<slug>.jpg`; stories para `contexto/stories/AAAA-MM-DD_<n>.mp4`. Commit e push na main de `mattshenr-commits/folego-videos`.
2. URL pública: `https://raw.githubusercontent.com/mattshenr-commits/folego-videos/main/contexto/<pasta>/<arquivo>` (conferir HTTP 200 com curl -I).
3. Instagram (Windsor `instagram_create_video_post`): conta `17841446573137571`, legenda completa, `share_to_feed: true`, `is_ai_generated: true`, `cover_url` = URL raw da capa. Stories: `instagram_create_story` com `video_url`, um por vez, na ordem 1-2-3.
4. YouTube (Windsor `youtube_upload_video`): conta `242080`, `privacy_status: public`, `made_for_kids: false`, `category_id: "25"` (Notícias e política), título com #shorts, descrição + #shorts.
5. TikTok: o dono posta à mão — mandar mp4, capa e legenda curta prontos.
6. Marcar a pauta como `postado` em `pautas.md` (data e ids) e mudar o Status para "Postado" na aba Calendário da planilha do plano. Commit.
7. Depois de cada publicação, mandar de novo ao dono (sempre, mesmo sem falha): o mp4 e a capa (SendUserFile) e, num bloco pronto para copiar, título e descrição do YouTube, legenda curta do TikTok e comentário fixado, com os ids/links publicados e o que falhou.
