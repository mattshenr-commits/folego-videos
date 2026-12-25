# Classe 5 · manual de produção

Canal sem rosto de **engenharia de projetos** (FEL, disciplinas, entregáveis, sequenciamento, gestão). Dono: Mateus.
Público: engenheiros, técnicos e estudantes. Tom: didático, técnico, direto, sem gíria. Sempre português do Brasil.

## O que os dados mostraram (dez/2026)
- "Como ler / como funciona / o erro que destrói" rende 5 a 20× mais que temas abstratos (FEL, decisão, gestão).
- Melhores: Instrumentação (4-20 mA), Isométrico, Como ler P&ID. Retenção é o gargalo: pessoas veem 8–28 s.
- Por isso: gancho visual concreto nos 2 primeiros segundos e cortes curtos (45–58 s) todo dia às 12h.

## Pastas (neste repositório, `classe5/`)
- `studio/` ferramentas: `parts.json` (base do canvas e identidade), `helpers8.js`, `tts_pt.py`, `durs.py`, `build.py`, `stills.py`, `render.py`, `mix.py`, `corte.py`, `capa.py`.
- `studio/exemplos/` episódios completos para copiar o padrão: `ep14_mecanica.js` (+ `.txt` das falas), `ep13_capex.js`, `ep10_isometrico.js`, capas `capa_ep14.html`, `capa_ep13.html`.
- `cortes/epNN.json` duração de cada cena + falas de cada episódio (usado pelo `corte.py`). **Todo episódio novo grava o seu.**
- `reels/classe5_epNN.mp4` episódios; `reels/classe5_corte_epNN.mp4` cortes; `capas/` capas (jpg).
- `pautas.md` registro do que foi postado. A fonte do calendário é a planilha (aba Calendário).

## Preparar a pasta de trabalho
```
mkdir -p ~/c5 && cd ~/c5
npm i @fontsource/space-grotesk @fontsource/jetbrains-mono
pip install edge-tts playwright --break-system-packages -q; python3 -m playwright install chromium
```
Todos os scripts rodam de dentro de `~/c5` (as fontes vêm de `node_modules/`).

## Episódio novo (≤ 2:55, 1080×1920, 30 fps)
1. **Roteiro**: 16–18 falas, uma por linha em `falas.txt`. Estrutura: (1) gancho concreto e visual, (2) "para quem trabalha com projeto" + open loop "no final, eu te conto…", (3–13) explicação detalhada e prática, (14) "Agora, o que eu prometi…" (revelação), (15–16) resumo, (17) CTA comentar + salvar, (18) próximo episódio (usa o tema seguinte do Calendário).
2. **Pronúncia (obrigatório)**: FEL = "Féu"; siglas com letras separadas e maiúsculas ("C L P", "S D C D", "N P S H", "P I D"); números por extenso; evitar "X de Y" com letras e qualquer palavra que soe espanhol; nada de inglês quando houver termo em português ("desenho certificado", "testes na fábrica"). Siglas lidas como palavra (HAZOP, ISA): gere a fala, ouça e, se soar estranho, descreva ("o estudo de riscos") em vez de forçar grafia.
3. **Voz**: `VOICE=en-US-AvaMultilingualNeural RATE=-5%` (padrão do `tts_pt.py`). A Thalita saiu do serviço gratuito em dez/2026: não use.
   `SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 <studio>/tts_pt.py falas.txt audio 1 2 … 18` (pasta `audio/` criada antes).
   Depois `python3 <studio>/durs.py audio 18 D.json`. Se o total passar de 175 s, encurte falas e refaça só elas.
4. **Cenas**: escreva `ep.js` copiando a estrutura de `exemplos/ep14_mecanica.js`: `CAP` (legenda com grafia correta: FEL, NPSH, 4-20 mA, °C), `tagTop`, `badge` (open loop no canto, cenas 1 a 12/13), uma cena por fala, `loopP` na última cena voltando ao gancho. Identidade: fundo `BG` petróleo com grid, `INK`, `COTA`, `OR` laranja; fontes SG (títulos) e JB (mono). Conteúdo entre y 400 e 1300 (legenda fica em ~1400, carimbo no topo). Mudança visual a cada 2–3 s; texto grande desde o 1º quadro; sem logo no início.
5. **Montar**: `python3 <studio>/build.py ep.js D.json <SÉRIE> <NN> anim.html` (SÉRIE curta, ex.: DISCIPLINAS, ENTREGÁVEIS, SEQUÊNCIA, PLANEJAMENTO, CUSTOS, FEL). O comando imprime os tempos dos `stills`.
6. **Conferir**: `python3 <studio>/stills.py anim.html st <tempos>` e OLHE `st_grade.png`. Corrija sobreposições (badge × títulos, rótulos × caixas, texto fora da tela, legenda cobrindo conteúdo) e confira de novo.
7. **Render**: `nohup python3 <studio>/render.py anim.html sc > render.log 2>&1 &` e espere `RENDER_OK` (≈ 6–9 min). Depois `python3 <studio>/mix.py sc audio D.json epNN.mp4` → `ok_end: true`.
8. **Gravar o JSON do corte**: `{"ep":NN,"video":"reels/classe5_epNN.mp4","cenas":D,"falas":[…]}` em `classe5/cortes/epNN.json`.
9. **Capa**: copie `exemplos/capa_ep14.html`, troque só o trecho entre ` // tag` e ` // carimbo` (tag "SÉRIE X · EP. NN", título de 2–3 linhas, desenho simples do gancho, conteúdo entre y 300 e 1440), `python3 <studio>/capa.py capa.html capa.png`, olhe a imagem e converta para jpg (`ffmpeg -i capa.png -q:v 3 capa.jpg`).

## Corte do dia (12h)
`python3 <studio>/corte.py <repo>/classe5/cortes/epNN.json corte_epNN.mp4 --max 55` → corta no fim de uma cena e acrescenta o cartão "Continua · episódio completo no perfil". Confira 2 quadros (início e cartão).
**Capa do corte (obrigatória)**: todo corte sai com capa. `python3 <studio>/capa_corte.py <repo>/classe5/cortes/epNN.json capa_corte_epNN.jpg --titulo "linha 1|linha 2|*linha laranja" --rodape "DISCIPLINA · TERMO" [--t 1.0] [--crop x,y,w,h]` (tag "CORTE · EP. NN" automática, desenho = quadro do gancho). Título = gancho do corte em 2–3 linhas curtas. OLHE a capa (texto inteiro, desenho sem legenda nem carimbo do vídeo) antes de mandar. Vai para `classe5/capas/capa_corte_epNN.jpg` e é publicada com `cover_url`.
Legenda do corte: gancho do episódio em 1 linha + 2–3 bullets do que aparece + "Episódio completo no perfil (EP. NN)" + pergunta para comentar + 6–8 hashtags.

## Legendas (episódio)
- **Instagram**: gancho (1–2 linhas) + "Neste vídeo:" com 4 ✅ + "E no final: …" (open loop) + pergunta para comentar 👇 + "💾 Salva para consultar depois." + "EP. NN/40 · Série X" + 10–11 hashtags (#engenhariadeprojetos … #classe5).
- **TikTok**: 2 linhas + 5 hashtags.
- **YouTube**: título ≤ 70 caracteres com #shorts; descrição de 2–3 frases + "Classe 5 · EP.NN · engenharia de projetos explicada do conceito ao detalhamento." + hashtags; categoria 27 (Educação).
- **LinkedIn**: gancho + 2 parágrafos curtos com números + lista com → + pergunta + 5 hashtags. Sem emoji em excesso.
- Valores ilustrativos sempre avisados ("VALORES ILUSTRATIVOS" na tela e na legenda quando houver números de exemplo).

## Publicação
1. Copie o mp4 para `classe5/reels/` e a capa para `classe5/capas/`, commit e push na `main`; confira HTTP 200 em `https://raw.githubusercontent.com/mattshenr-commits/folego-videos/main/classe5/reels/<arquivo>`.
2. **Instagram** `instagram_create_video_post`: conta `17841448936807881`, `video_url` raw, `cover_url` raw da capa (episódio **e corte**: nunca publique sem capa), `share_to_feed: true`. Publica na hora.
3. **LinkedIn** (dias úteis, só o episódio das 19h) `linkedin_organic_create_video_post`: conta `145576532`, `video_url` raw, `title` e `commentary`. Se voltar `video_urn` (processando), chame de novo com o `video_urn` alguns minutos depois.
4. **YouTube**: o plano trial do Windsor permite 1 upload/dia para a conta inteira (Fôlego e Contexto também usam). Não tente; mande ao Mateus o título e a descrição para ele subir à mão. Se ele avisar que assinou o plano pago: `youtube_upload_video`, conta `254253`, público, `made_for_kids: false`, `category_id: "27"`.
5. **TikTok**: manual (o Mateus posta).
6. Marque "Postado" no Calendário e registre em `pautas.md` (data, ids). Commit.

## Contas
Instagram `17841448936807881` (@classe5.eng) · YouTube `254253` · LinkedIn `145576532` (página Classe 5 - Engenharia de Projetos).
