<div align="center">

<img src="docs/logo_completo.jpg" alt="Quizzble" width="260">

# Quizzble

**Duelos de conhecimento num tabuleiro: role o dado, caia num tema e responda antes do tempo acabar.**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?logo=socketdotio&logoColor=white)](https://socket.io)
[![PWA](https://img.shields.io/badge/PWA-instal%C3%A1vel-5A0FC8?logo=pwa&logoColor=white)](#-recursos)
[![Demo ao vivo](https://img.shields.io/badge/demo-quizzble.onrender.com-FF6A00?logo=render&logoColor=white)](https://quizzble.onrender.com)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)

### 🎮 [Jogar agora → quizzble.onrender.com](https://quizzble.onrender.com)

<sub>Hospedado no plano gratuito do Render: se estiver dormindo, a primeira abertura pode levar uns 40 segundos.</sub>

</div>

---

<p align="center">
  <img src="docs/screenshots/tabuleiro_desktop.jpg" alt="Tabuleiro multiplayer do Quizzble" width="820">
</p>

## ✨ Sobre

O **Quizzble** é um jogo de perguntas e respostas em tabuleiro, feito para o navegador (computador ou celular). Até **4 jogadores** entram numa sala, rolam o dado, escolhem andar para frente ou para trás e respondem perguntas do tema da casa onde caíram. Quem erra perde vidas; o último que sobrar vence.

São **2.692 perguntas** em português, divididas em 6 temas e 3 níveis de dificuldade, todas guardadas em arquivos de texto simples dentro do projeto.

## 🕹️ Modos de jogo

| Modo | Como funciona |
| --- | --- |
| **Multiplayer (tabuleiro)** | 2 a 4 jogadores em tempo real. Lista de salas abertas, sala de espera e tabuleiro **padrão** (casas de cada tema sorteadas a cada partida) ou **customizado** (o anfitrião escolhe quantas casas de cada tema, 30 no total). |
| **Modo solo** | O mesmo tabuleiro, numa sala privada só para você (sem as casas de Sorte e Desafio). O jogo acaba quando você é reprovado e mostra seus acertos. |
| **Modo Bandeira** | Rodadas rápidas: aparece a bandeira de um dos 196 países e você tem 7 segundos para escolher entre 4 opções. Vale sequência e recorde. |
| **Modo Artes Visuais** | Uma obra de arte famosa na tela: acerte o artista, o nome da obra ou o movimento artístico em 15 segundos. |

Os modos rápidos podem ser jogados sozinho ou em grupo, com **código da sala** para compartilhar. Em grupo, todos respondem juntos, e um erro ou o tempo esgotado zera a sequência de todo mundo.

### Regras do tabuleiro

- Cada jogador começa com **3 vidas** (máximo de 4) e escolhe um dos 4 personagens: Tito, Lia, Bip ou Momo.
- Responda em até 15 segundos, escolhendo entre as alternativas ou, em algumas perguntas, **digitando** a resposta (com tolerância a pequenos erros de digitação).
- **Casas especiais**, em posições sorteadas a cada partida:
  - ❤️ **Bônus**: acertou, ganhou uma vida.
  - ⚔️ **Desafio**: todos respondem; quem acertar primeiro escolhe entre ganhar 1 vida ou tirar 1 vida de um adversário.
  - ❓ **Sorte**: escolha 1 de 5 cartas viradas: ❤️ Vida, 🧠 Cérebro (pergunta difícil na hora), 2x Dose dupla, 🚫 Bloqueio (perde a vez) ou 💀 Caveira (a próxima resposta tem que ser digitada).
- **Última vida?** Ainda dá para se salvar: escolha uma de 3 cartas e encontre a **Dama** para escapar.

## 📚 Temas

| Tema | Perguntas | O que cai |
| --- | ---: | --- |
| 🧪 Química | 347 | os 118 elementos: símbolo, nome e classe |
| 👑 História | 509 | governantes de vários países e épocas, datas, guerras, revoltas e períodos |
| 🌍 Geografia | 558 | capitais, moedas, línguas, fronteiras, clima, vegetação, oceanos, blocos econômicos e pontos turísticos |
| 🔬 Ciências | 251 | astronomia, física, células, moléculas, ecologia, clima e histologia |
| 💡 Gerais | 388 | inglês, espanhol, gramática, livros e autores, futebol, NBA, UFC, música, economia, direito e política |
| 📷 Visuals | 639 | perguntas com imagem: bandeiras, obras de arte, personalidades, cartões-postais, animais, plantas, raças de cães e gatos, logotipos e games (LoL, Mobile Legends, Minecraft, Counter-Strike, Free Fire, Call of Duty) |

Dificuldades: **Fácil**, **Médio** e **Difícil**. As alternativas erradas são escolhidas para confundir de verdade: mesma região, mesma época ou nomes parecidos.

## 📸 Telas

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/inicio_desktop.jpg" alt="Tela inicial"></td>
    <td width="50%"><img src="docs/screenshots/pergunta_desktop.jpg" alt="Pergunta com imagem"></td>
  </tr>
  <tr>
    <td align="center"><sub>Tela inicial e escolha de personagem</sub></td>
    <td align="center"><sub>Pergunta do tema Visuals</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/sala_espera_desktop.jpg" alt="Sala de espera"></td>
    <td width="50%" align="center">
      <img src="docs/screenshots/inicio_celular.jpg" alt="Tela inicial no celular" width="170">
      <img src="docs/screenshots/modo_bandeira_celular.jpg" alt="Modo Bandeira no celular" width="170">
    </td>
  </tr>
  <tr>
    <td align="center"><sub>Sala de espera: tabuleiro padrão ou customizado</sub></td>
    <td align="center"><sub>No celular: início e Modo Bandeira</sub></td>
  </tr>
</table>

## 🚀 Recursos

- **Multiplayer em tempo real** com Socket.IO, para até 4 jogadores por sala.
- **Servidor autoritativo**: o estado da partida fica no servidor, e a resposta certa só é enviada depois que a pergunta fecha.
- **Reconexão**: quem cair volta para a mesma partida.
- **PWA**: dá para instalar na tela inicial do celular (manifesto e ícones próprios).
- **Responsivo**: pensado para celular e computador.
- **Sons gerados no navegador** com a Web Audio API, sem nenhum arquivo de áudio, e botão para desligar.
- **Sem banco de dados**: as perguntas ficam em arquivos `.js` de texto, fáceis de editar.

## 🧰 Stack

- **Back-end:** Node.js, Express 4 e Socket.IO 4
- **Front-end:** HTML, CSS e JavaScript puro (sem framework e sem build)
- **Testes:** scripts com `socket.io-client` (bots jogando partidas) e `playwright-core` (navegador)
- **Ferramentas de dados:** scripts Python em `tools/` que montaram o banco de imagens

## 💻 Como rodar localmente

Requisitos: **Node.js 18 ou mais novo**.

```bash
git clone https://github.com/judasbaddragon-dot/quizzble.git
cd quizzble
npm install
npm start          # ou: node server.js
```

Abra **http://localhost:3000**. Para testar o multiplayer, abra o endereço em duas abas ou em dois aparelhos na mesma rede.

| Variável | Padrão | Para que serve |
| --- | --- | --- |
| `PORT` | `3000` | porta do servidor |
| `CORS_ORIGIN` | (vazio) | só se o front-end ficar em outro domínio; aceita uma lista separada por vírgulas |
| `TIME_SCALE` | `1` | acelera os cronômetros nos testes automáticos (ex.: `0.1`) |
| `LAB_TEST` | (vazio) | `1` liga os ganchos usados pelos testes |

### Testes

Os testes sobem contra um servidor já rodando:

```bash
# bots jogando uma partida completa de 4 jogadores
PORT=3112 LAB_TEST=1 TIME_SCALE=0.1 node server.js &
npm run test:multi

# modos rápidos com 4 bots
PORT=3121 LAB_TEST=1 TIME_SCALE=0.1 node server.js &
npm run test:rapido
```

O `test/browser.js` usa o `playwright-core` com o Google Chrome instalado em `/usr/bin/google-chrome`.

## 🗂️ Estrutura

```
quizzble/
├── server.js              # servidor Express + Socket.IO (salas, tabuleiro, regras, modos rápidos)
├── img_fontes.json        # origem de cada imagem do tema Visuals
├── public/                # tudo que vai para o navegador
│   ├── index.html         # telas do jogo
│   ├── app.js             # lógica do cliente
│   ├── style.css
│   ├── personagens.js     # os 4 personagens em SVG
│   ├── config.js          # endereço do servidor (vazio = mesmo domínio)
│   ├── manifest.webmanifest
│   ├── img/               # ícones do Quizzble
│   ├── vendor/            # cliente do Socket.IO
│   └── shared/            # código usado no navegador e no servidor
│       ├── bank.js        # monta o banco, confere respostas e gera alternativas
│       ├── modos_rapidos.js
│       └── q_*.js         # perguntas de cada tema
├── test/                  # testes com bots e com navegador
├── tools/                 # scripts que montaram o banco de imagens e o deploy
└── docs/                  # logo e capturas de tela deste README
```

### Imagens do tema Visuals

As imagens não ficam no repositório. O `img_fontes.json` diz de onde vem cada uma (Wikimedia Commons, flagcdn e wikis de games). O servidor baixa cada imagem na primeira vez que ela é pedida, guarda uma cópia na pasta temporária e serve tudo pelo mesmo domínio, em `/v/<arquivo>`.

## ☁️ Deploy

É um único processo Node, então roda em qualquer serviço que aceite Node com WebSocket (Render, Railway, Fly.io, uma VPS...). Comando de início: `npm start`. O serviço só precisa definir `PORT`, o que a maioria faz sozinha.

A versão ao vivo roda no **Render**. O script `tools/deploy_render.py` empacota o projeto e publica pela API do Render. Ele lê tudo de variáveis de ambiente e não guarda nenhuma chave no código:

```bash
export RENDER_API_KEY=...        # chave de API da sua conta no Render
export RENDER_SERVICE_ID=srv-... # id do seu serviço
python3 tools/deploy_render.py
```

Se preferir, conecte este repositório direto a um Web Service do Render com build `npm install` e start `npm start`.

## 👤 Créditos

Criado por **Tōryū (橙竜)** · GitHub [@judasbaddragon-dot](https://github.com/judasbaddragon-dot)

As imagens do tema Visuals pertencem aos seus autores e são carregadas das fontes originais (Wikimedia Commons, flagcdn e wikis de games). Marcas, logotipos e personagens de jogos pertencem aos seus donos e aparecem só para fins educativos.

## 📄 Licença

Código sob a licença [MIT](LICENSE).

---

## 🇬🇧 English summary

**Quizzble** is a Brazilian Portuguese trivia board game for the browser. Up to **4 players** join a room, roll the die, move around the board and answer questions from the theme of the tile they land on. Wrong answers cost lives, and the last player standing wins. Special tiles (Bonus, Challenge, Luck cards) and a last-chance card pick keep every match different.

- **Modes:** real-time multiplayer board, solo board, and two quick streak modes (Flags with 196 countries, Visual Arts).
- **Content:** 2,692 questions in 6 themes (Chemistry, History, Geography, Science, General knowledge, Visuals with images) and 3 difficulty levels.
- **Tech:** Node.js, Express and Socket.IO with an authoritative server, plain HTML/CSS/JS front-end, installable PWA.
- **Run it:** `npm install && npm start`, then open http://localhost:3000.
- **Live demo:** https://quizzble.onrender.com

Made by **Tōryū (橙竜)**, GitHub [@judasbaddragon-dot](https://github.com/judasbaddragon-dot). MIT licensed.
