# Decisões

Registro das decisões do projeto. **Dono:** João Alves decide; **Claude** propõe e implementa
(veja [AI_WORKFLOW.md](AI_WORKFLOW.md)).

| ID | Data | Decisão | Quem decidiu | Por quê |
|----|------|---------|--------------|---------|
| D-001 | 2026-12-16 | Os personagens do jogo vêm da [Rick and Morty API](https://rickandmortyapi.com), não de imagens fixas | Dono | Variedade: são mais de 800 personagens |
| D-002 | 2026-12-16 | Cada partida sorteia 10 personagens diferentes entre si | Dono | O jogo precisa de pares únicos |
| D-003 | 2026-12-16 | Os personagens das últimas 3 partidas (30) ficam fora do sorteio | Dono pediu que não se repetissem; Claude propôs o limite | Partidas seguidas nunca repetem personagens, sem esgotar o sorteio |
| D-004 | 2026-12-16 | Nova página de personagens: lista paginada da API, busca pelo nome, filtros de status, gênero e espécie, detalhes e personagem aleatório | Dono pediu a página; Claude propôs o conteúdo | Ver os personagens além do jogo |
| D-005 | 2026-12-16 | Continua em HTML, CSS e JavaScript puros, abrindo direto no navegador (sem framework nem build) | Proposta do Claude, validada pelo dono no PR | Mantém o projeto simples e o jeito de rodar do README |
| D-006 | 2026-12-16 | Se a API cair, o jogador pode tentar de novo ou jogar com os 10 personagens clássicos do projeto | Proposta do Claude, validada pelo dono no PR | O jogo não fica inutilizável sem a API |
| D-007 | 2026-12-16 | Cada pedido à API é tentado até 5 vezes (~15 s), com aviso na tela, e as respostas ficam em cache na aba | Proposta do Claude, validada pelo dono no PR | A API bloqueia pedidos por ~10 s depois de muitas fotos carregadas de uma vez |
| D-008 | 2026-12-16 | Trabalho com IA explícito no repositório: o Claude codifica, o João decide e valida | Dono | Transparência sobre como o projeto é feito, igual ao DevLens |
