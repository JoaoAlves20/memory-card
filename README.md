# Memory Card with Rick and Morty

![logo](images/logo.png)

## Sobre o projeto

Jogo da memória com personagens de Rick and Morty, feito com HTML, CSS e JavaScript puros. Os personagens vêm
direto da [Rick and Morty API](https://rickandmortyapi.com): cada partida sorteia 10 personagens diferentes entre
os mais de 800 da série, e eles não se repetem nas partidas seguintes. Além do jogo, uma página mostra todos os
personagens, com busca, filtros e detalhes.

## Como este projeto é construído

O projeto é desenvolvido por **João Alves, atuando como dono do projeto e orquestrador de IA**, com o **Claude**
(Anthropic, via Claude Code) como implementador: o Claude escreve o código, os testes e a documentação, e o João
decide o que fazer, valida cada entrega e aprova cada merge.

- [AI_WORKFLOW.md](AI_WORKFLOW.md): papéis, regras e o ciclo de cada entrega
- [DECISIONS.md](DECISIONS.md): registro das decisões

## Telas

### Login

<img src="docs/screenshots/login.png" alt="Tela de login" width="260" />

Basta colocar o seu nome (mínimo de 3 caracteres) e apertar o play. O link "Ver personagens" abre a página de
personagens sem precisar jogar.

### Jogo

![Tela do jogo](docs/screenshots/jogo.png)

A cada partida são sorteados 10 personagens da API, sem repetir entre si nem com as últimas partidas. Ao virar uma
carta aparecem a foto e o nome do personagem; os pares encontrados ficam acinzentados. O topo mostra os pares
encontrados e o tempo. Se a API estiver fora do ar, dá para tentar de novo ou jogar com os 10 personagens clássicos
que ficam no projeto.

### Vitória

![Tela de vitória](docs/screenshots/vitoria.png)

Mostra o tempo e os 10 personagens da partida; clicar em um deles abre os detalhes na página de personagens.

### Personagens

![Página de personagens](docs/screenshots/personagens.png)

Todos os personagens da API, 20 por página, com busca pelo nome, filtros de status, gênero e espécie e um botão de
personagem aleatório. Clicar num personagem abre os detalhes: status, espécie, tipo, gênero, origem, última
localização, número de episódios e a primeira aparição.

![Detalhes de um personagem](docs/screenshots/detalhe.png)

## Tecnologias

- HTML, CSS e JavaScript (sem framework e sem build)
- [Rick and Morty API](https://rickandmortyapi.com) (REST)

## Como rodar o código

```bash
# Clone o repositório
$ git clone https://github.com/JoaoAlves20/memory-card.git

# Entre na pasta
$ cd memory-card
```

Depois é só abrir o `index.html` no navegador (direto ou pelo Live Server). É preciso internet para buscar os
personagens na API.

> A API limita pedidos seguidos: se muitas fotos forem carregadas de uma vez, ela pede uma pausa de alguns
> segundos. O projeto espera e tenta de novo sozinho, mostrando o aviso "A API pediu uma pausa".
