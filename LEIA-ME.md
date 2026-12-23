# Folguedo: A Praça (versão 22, 23/12/2026)

## Jogar
Abra `folguedo-praca.html` no Chrome, Edge ou Firefox. Não precisa de internet nem de instalar nada.
Funciona com teclado e mouse, controle ou toque no celular.

## Mudar o jogo
1. Edite os arquivos em `src/`.
2. Rode `python build.py` (só precisa do Python 3).
3. Abra de novo o `folguedo-praca.html`.

Os arquivos de `src/` são juntados em ordem alfabética. O que vem depois pode trocar o que veio antes, por isso o número no nome importa.
Nome repetido de `const` entre dois arquivos quebra o jogo inteiro. Para conferir: junte tudo num arquivo só e rode `node --check`.

| Arquivo | O que tem |
|---|---|
| `26_luta.js`, `26b_dureza.js` | Golpes, vida, inimigos, dificuldade |
| `28_armas.js`, `28e_forja.js`, `28g_porte.js` | As seis armas, o desenho delas e como vão na mão durante a corrida |
| `38_magia.js` | Magias |
| `22_corpo.js`, `22d_pes.js`, `20_movimentos.js` | Esqueleto, pés no chão e animações |
| `23_lugar.js`, `27_mundo.js`, `27b_natureza.js` | Lugares, clima e natureza |
| `34_fase1.js`, `36_cenas.js`, `37_treino.js` | Primeira fase, cenas e treino com o avô |
| `32_telas.js`, `39_opcoes.js`, `43_mapa.js` | Rede, armas, opções, mapa e minimapa |
| `33_mouse.js`, `44_controle.js`, `45_toque.js` | Mouse, controle, celular e desempenho |
| `21_motor.js` | Motor gráfico (WebGL 2) |
| `02*.js`, `25_som.js`, `40_som.js` | Som e música |

## Outras pastas
- `jogo-de-lado/`: a versão anterior, vista de lado, guardada como estava. Jogue em `folguedo.html`.
- `testes/`: testes automáticos. Precisam de Python, Playwright com Chromium, ffmpeg e ImageMagick, num Linux, Mac ou WSL. Rode de dentro da pasta, por exemplo `python p6.py` (primeira fase inteira), `python pad1.py` (controle), `python cel1.py 844 390` (celular).
- `ferramentas/`: programas que prepararam modelos, ícones, sons e o trailer. São para consulta: os caminhos apontam para o computador onde foram feitos, e os pacotes originais não vão aqui. O jogo não depende deles, porque tudo já está dentro de `src/`.

O que ainda não foi testado: celular e controle de verdade (só simulados).
