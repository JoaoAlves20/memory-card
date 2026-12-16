# Changelog

## 2.0.0 (2026-12-16)

Projeto reescrito em React + TypeScript + Vite.

### Novidades

- Três dificuldades: fácil (6 pares), médio (10) e difícil (15).
- Placar com jogadas, pares e tempo; de 1 a 3 estrelas no fim de cada partida.
- Recordes: os 5 melhores tempos de cada dificuldade, guardados no navegador.
- Tela de resultado com os personagens da partida, cada um com link para a ficha.
- Página de episódios agrupados por temporada, com o elenco de cada um.
- Ficha do personagem com a lista de episódios em que ele aparece.
- Interface em português e inglês.
- Filtros, página, personagem e episódio aberto ficam no endereço, que pode ser compartilhado.
- Página 404.

### Melhorias

- Visual novo: tokens de design, animação de virar carta e layout pensado para o celular.
- Acessibilidade:
  - navegação pelo teclado;
  - nomes das cartas para leitores de tela;
  - `<dialog>` nativo;
  - respeito a "reduzir movimento".
- Imagens da partida baixadas antes de ela começar.
- Foto que não carrega:
  - mostra um esqueleto animado enquanto é pedida de novo, até 3 vezes em 17 s;
  - se não vier, mostra as iniciais do personagem, nunca o ícone de imagem quebrada.
- Imagem de fundo comprimida de 3,5 MB para 313 KB.

### Qualidade

- 61 testes automatizados (Vitest + Testing Library), com cobertura de 90% das linhas.
- Lint com oxlint, formatação com Prettier e TypeScript em modo estrito.
- CI no GitHub Actions em cada push e PR.

## 1.0.0 (2026-12-16)

- Personagens aleatórios da Rick and Morty API, sem repetir entre partidas seguidas.
- Página de personagens com busca, filtros, detalhes e personagem aleatório.
- Personagens clássicos se a API estiver fora do ar.
- Trabalho com IA explícito no repositório ([AI_WORKFLOW.md](AI_WORKFLOW.md)).
