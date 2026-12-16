<div align="center">

<img src="src/assets/images/brain.png" alt="" width="88" />

# Memory Card · Rick and Morty

Jogo da memória com personagens sorteados da [Rick and Morty API](https://rickandmortyapi.com), com recordes por
dificuldade, catálogo de personagens e episódios, em português e inglês.

[![CI](https://github.com/JoaoAlves20/memory-card/actions/workflows/ci.yml/badge.svg)](https://github.com/JoaoAlves20/memory-card/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/testes-Vitest-6e9f18?logo=vitest&logoColor=white)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-97ce4c)](LICENSE)

<img src="docs/screenshots/jogo.png" alt="Partida no nível médio, com duas cartas viradas" width="820" />

</div>

## Funcionalidades

- **Personagens novos a cada partida:** são sorteados entre os mais de 800 da API, sem repetir dentro da partida.
  Também ficam fora do sorteio os personagens das últimas partidas.
- **Três dificuldades:** fácil (6 pares), médio (10) e difícil (15).
- **Placar da partida:** jogadas, pares, tempo e de 1 a 3 estrelas pela eficiência.
- **Recordes por dificuldade:** os 5 melhores tempos de cada nível ficam guardados no navegador.
- **Catálogo de personagens:**
  - busca pelo nome e filtros de status, gênero e espécie;
  - paginação e personagem aleatório;
  - ficha com os episódios em que o personagem aparece.
- **Episódios por temporada:** cada episódio abre com o elenco, e cada personagem do elenco leva à ficha dele.
- **Português e inglês:** a troca é instantânea e o idioma escolhido fica salvo.
- **Endereços compartilháveis:** filtros, página, personagem e episódio aberto ficam no endereço
  (ex.: `/characters?name=rick&status=Dead`).
- **Resistente a falhas da API:**
  - novas tentativas espaçadas, com aviso na tela, quando a API limita os pedidos;
  - cache das respostas;
  - foto que não carrega não vira ícone quebrado: aparece um esqueleto animado, a foto é pedida de novo algumas
    vezes e, se mesmo assim não vier, aparecem as iniciais do personagem;
  - partida com os personagens clássicos do projeto se a API estiver fora do ar.
- **Acessível e responsivo:**
  - funciona pelo teclado;
  - cartas com nomes para leitores de tela;
  - janelas com `<dialog>` nativo;
  - respeita "reduzir movimento";
  - layout pensado para o celular.

## Telas

| Início e recordes                                | Resultado                                                                 |
| ------------------------------------------------ | ------------------------------------------------------------------------- |
| ![Início](docs/screenshots/home.png)             | ![Resultado](docs/screenshots/resultado.png)                              |
| **Personagens**                                  | **Ficha do personagem**                                                   |
| ![Personagens](docs/screenshots/personagens.png) | ![Ficha](docs/screenshots/detalhe.png)                                    |
| **Episódio e elenco**                            | **Celular, nível difícil**                                                |
| ![Episódio](docs/screenshots/episodio.png)       | <img src="docs/screenshots/celular-jogo.png" alt="Celular" width="260" /> |

## Como rodar

Requisitos: **Node.js 22 ou mais novo** (o `.nvmrc` indica a versão usada no desenvolvimento).

```bash
git clone https://github.com/JoaoAlves20/memory-card.git
cd memory-card
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (normalmente http://localhost:5173).

### Scripts

| Comando             | O que faz                                                           |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento com recarga automática                  |
| `npm run build`     | Checa os tipos e gera a versão de produção em `dist/`               |
| `npm run preview`   | Serve a versão de produção localmente                               |
| `npm test`          | Roda os testes uma vez (`npm run test:watch` para ficar observando) |
| `npm run coverage`  | Testes com relatório de cobertura em `coverage/`                    |
| `npm run lint`      | Lint com oxlint (inclui regras de acessibilidade)                   |
| `npm run format`    | Formata o código com Prettier                                       |
| `npm run typecheck` | Checagem de tipos do TypeScript                                     |
| `npm run check`     | Lint, formatação, tipos e testes de uma vez                         |

O CI ([GitHub Actions](.github/workflows/ci.yml)) roda lint, formatação, tipos, testes com cobertura e build em cada
push na `main` e em cada PR.

## Stack

| Área         | Escolha                                                                        |
| ------------ | ------------------------------------------------------------------------------ |
| Interface    | React 19 + TypeScript (modo `strict` e `noUncheckedIndexedAccess`)             |
| Build        | Vite 8                                                                         |
| Rotas        | React Router 7                                                                 |
| Dados da API | TanStack Query 5 (cache, novas tentativas, cancelamento de pedidos)            |
| Estilos      | CSS Modules + tokens de design em variáveis CSS, sem biblioteca de componentes |
| Idiomas      | Dicionário próprio e tipado: o TypeScript acusa se faltar um texto em inglês   |
| Testes       | Vitest + Testing Library + jsdom                                               |
| Qualidade    | oxlint, Prettier e GitHub Actions                                              |

## Arquitetura

```
src/
├── api/          Cliente da Rick and Morty API (fetch tipado) e a política de novas tentativas
├── game/         Regras do jogo sem React: baralho, jogadas, estrelas, sorteio, recordes
├── i18n/         Textos em português e inglês, provider e hook useI18n
├── components/   Peças da interface (carta, tabuleiro, janela, ficha, tabela de recordes...)
├── pages/        Uma página por rota: início, jogo, resultado, personagens, episódios, 404
├── hooks/        Hooks reutilizáveis (debounce da busca)
├── lib/          Funções puras de formatação e agrupamento
├── styles/       Tokens de design e estilos base
└── test/         Configuração e utilitários dos testes
```

Algumas escolhas que valem destacar:

- **A lógica do jogo é pura.** `game/engine.ts` é um reducer sem React nem navegador, então as regras (pares, jogadas
  travadas, estrelas) são testadas isoladamente. O componente só dispara ações e mostra o estado.
- **O endereço é a fonte da verdade dos filtros.** A página de personagens lê a busca, os filtros, a página e o
  personagem aberto do endereço. Assim, recarregar, voltar e compartilhar o link funcionam como se espera.
- **O sorteio não repete.**
  - Os IDs são sorteados sem repetição.
  - Os personagens das últimas partidas (até 45) ficam de fora.
  - Todos os personagens da partida vêm num único pedido à API.
  - As imagens são baixadas antes de a partida começar.
- **O limite de pedidos da API é tratado.**
  - Depois de muitas imagens seguidas, a API bloqueia pedidos por cerca de 10 s. O navegador mostra isso como erro de
    CORS.
  - Cada consulta tenta de novo até 4 vezes, com espera crescente (cerca de 15 s no total), e a tela avisa
    "a API pediu uma pausa".

## Testes

São 61 testes, com cobertura de 90% das linhas:

- **Unitários:**
  - regras do jogo;
  - sorteio sem repetição;
  - recordes, incluindo dado corrompido no navegador;
  - formatação;
  - foto com novas tentativas e iniciais quando não carrega;
  - cliente da API (com `fetch` simulado).
- **De página, com a interface montada de verdade:**
  - validação do nome e troca de idioma;
  - uma partida inteira até o resultado e o recorde;
  - erro e desvirada das cartas;
  - personagens clássicos quando a API falha;
  - busca com debounce, paginação, filtros vazios e ficha do personagem;
  - episódios agrupados e elenco;
  - rotas 404 e de resultado sem partida.

Antes de cada PR, o projeto também é testado num navegador de verdade (Chromium via Playwright) contra a API real,
no computador e no celular.

## Como este projeto é feito

Este repositório é construído em parceria declarada entre uma pessoa e uma IA: **o Claude (Anthropic) codifica e
o João Alves decide e valida.** Cada mudança nasce de um pedido do João. O Claude apresenta as opções e implementa
numa branch. O merge só acontece depois do "aprovado" do João no PR.

- [AI_WORKFLOW.md](AI_WORKFLOW.md): papéis, regras e o ciclo de cada entrega
- [DECISIONS.md](DECISIONS.md): todas as decisões, com quem decidiu e por quê
- [CHANGELOG.md](CHANGELOG.md): o que mudou em cada versão

## Créditos

- Dados e imagens dos personagens: [The Rick and Morty API](https://rickandmortyapi.com). Rick and Morty é uma marca
  da Adult Swim; este é um projeto de estudo, sem fins comerciais.
- Fontes: [Inter](https://rsms.me/inter/) e [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P).

## Licença

[MIT](LICENSE) © João Alves
