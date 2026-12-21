# Estúdio Fôlego — como produzir um vídeo

Canal sem rosto **Fôlego** (@ofolego.lab no Instagram, "Fôlego Lab" no YouTube, TikTok postado à mão pelo dono).
Tema: treino, nutrição e hábitos explicados com ciência. Público: 54% mulheres, 25–54 anos, saúde e corpo.

## Regras fixas
- Vertical 1080×1920, 30 fps. Duração **62–85 s** (sempre > 61 s, por causa do TikTok). O final nunca pode ser cortado: a narração termina antes do fade (o `pipeline.py` confere e imprime `ok_end`).
- Voz: **pt-BR-AntonioNeural a +10%** (a Thalita saiu do serviço da Microsoft). Não use outra voz sem o dono pedir.
- Identidade: paleta bg #F3E9DA, ink #2B2118, coral #C8553D, teal #2F5D50, amarelo #E0A93B, papel #FBF6EE; fonte Fraunces nos títulos; o casal (ela de top coral, ele de camiseta mostarda) do `casal.js`; chips no topo, legenda palavra por palavra embaixo, faixa de capítulo no canto.
- Animações detalhadas e gancho forte: o personagem já está em movimento no 1º quadro; promessa de resultado no corpo nos 2 primeiros segundos; uma virada (número, carimbo, troca de fundo) a cada 6–8 s; "no fim eu mostro quem ganhou"; CTA de seguir com motivo no meio ("segue que amanhã sai o próximo teste").
- Fatos: todo número vem de um estudo conferido na web (abrir a página, não só o snippet). Citar a fonte no rodapé do vídeo e na legenda. Não inventar números.

## Formatos (rodízio da estratégia)
| Formato | Quando | Base para copiar |
|---|---|---|
| Série verde "O que acontece com seu corpo" (desafio de 30 dias, exercício em casa, casal treinando, fundo verde) | 07:30 todos os dias | `template_corpo04.html` + `scenes_corpo04.js` (prancha) |
| Por dentro do treino (um estudo, uma perna/grupo de cada jeito, ressonância; fundo creme ou verde; blocos "laudo" em café escuro com `dark:1`) | 19:00 seg, qua, qui, sáb, dom | `template_pd03.html` (creme) ou `template_pd04.html` (verde) + `pd0X_scenes.js` |
| Erros comuns ("você faz X errado"), gancho de dor direto | 19:00 ter e sex | qualquer um dos dois acima |

## Como montar um vídeo novo
1. Escolher a pauta em `../pautas.md` (a primeira com status "fila"). Pesquisar o estudo e conferir os números.
2. Escrever o roteiro: 16–21 falas curtas (uma por cena) em `lines_<slug>.json` (lista JSON de strings). Fala total ~65–80 s.
3. Criar o template: copiar o HTML-base e trocar só o bloco das cenas (`const S=[ ... ]`) e as funções de desenho novas. Contrato de cada cena: `{ch:'CAPÍTULO', src:'Autor et al. ano · Revista', hl:['palavras','em','destaque'], chips:[[ancora,'TEXTO',cor,corTexto?,'big'|'sm'], ...], max:2?, dark:1?, ev:[['thud','palavra']]?, draw:(t,w)=>svg }`. `w.at('palavra')` dá o segundo em que a palavra é dita na fala daquela cena.
4. Conferir antes de renderizar: `python3 chk.py template_<slug>.html` (zero erros) e stills: `TPL=... LENS=tts_<slug>/lens.json WORDS=tts_<slug>/words.json LEAD=.3 TAIL=.8 LASTTAIL=1.6 python3 render.py stills 0:1.0 5:2.0 ...` e olhar as imagens (chips sobrepostos, textos cortados, personagem fora do quadro).
   (Gere a narração antes com `VOICE=pt-BR-AntonioNeural python3 gen_tts.py lines_<slug>.json tts_<slug> +10%` — roda em segundo plano com nohup, leva 2–3 min.)
5. Render final: `python3 pipeline.py <slug> template_<slug>.html lines_<slug>.json entrega/folego_<slug>.mp4` (refaz a narração; ~5–8 min; rodar com nohup em segundo plano e esperar). Conferir `ok_end: true`.
6. Olhar uma grade de quadros do vídeo final (ffmpeg fps=1/6, tile) antes de mandar para aprovação.
7. **Capa (obrigatória em todo vídeo):** `python3 cover.py entrega/folego_<slug>.mp4 <segundo com os personagens bem visíveis> "LINHA 1|LINHA 2|*DESTAQUE*" "SÉRIE #NN" entrega/capa_<slug>.jpg`. 1080×1920 JPEG; todo o conteúdo fica na faixa central 3:4 (y 240–1680), que é o recorte do grid do Instagram e do TikTok. Título em 2 linhas curtas + destaque na caixa coral (ex.: "PANTURRILHA|EM PÉ OU SENTADO?|*QUEM CRESCE?*"). Olhar a imagem antes de mandar.

## Legenda (padrão)
Gancho em 1 linha + emoji → o estudo em 2–3 linhas → resultado em bullets → ressalva → "✅ Na prática" → pergunta para comentar → "📲 Manda pra quem…" → Fontes → 8–9 hashtags (#pordentrodotreino ou #desafio30dias, + tema, #treino #ciencia #fôlego). Série verde: CTA "💬 Comenta <PALAVRA> se você topa".
Título YouTube: gancho com a palavra de busca no começo + emoji + `#shorts` (máx. 100 caracteres).

## Publicação (só depois de o dono aprovar)
1. Copiar o mp4 para `../reels/AAAA-MM-DD_<slug>.mp4`, commit e push na branch main do repositório `mattshenr-commits/folego-videos`.
2. URL pública: `https://raw.githubusercontent.com/mattshenr-commits/folego-videos/main/reels/<arquivo>` (conferir HTTP 200).
3. Instagram (Windsor `instagram_create_video_post`): conta `17841446796653210`, legenda completa, `share_to_feed: true`, `cover_url` = URL raw da capa (copiar a capa para `../capas/AAAA-MM-DD_<slug>.jpg` no mesmo commit do vídeo).
4. YouTube (Windsor `youtube_upload_video`): conta `213241`, `privacy_status: public`, `made_for_kids: false`, `category_id: "26"`, título com #shorts, descrição = legenda + #shorts, tags do tema.
5. TikTok: o dono posta à mão — mandar o mp4, a capa e a legenda prontos. YouTube Shorts não aceita capa pela API: lembrar o dono de escolher a capa no app do YouTube, se quiser.
6. Marcar a pauta como "postado" em `../pautas.md` com a data e os links, e fazer commit.
