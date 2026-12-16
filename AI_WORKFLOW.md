# Fluxo de trabalho com IA

Este projeto é construído com uma divisão de trabalho explícita entre uma pessoa e uma IA:

| Papel                   | Quem                                | Responsabilidades                                                                                                                       |
| ----------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Dono / orquestrador** | João Alves                          | Visão do produto, escopo, todas as decisões, validação de cada entrega e aprovação de cada merge                                        |
| **Implementador**       | Claude (Anthropic), via Claude Code | Escrever o código, os testes e a documentação; apresentar opções e trade-offs; rodar as ferramentas; fazer commits, push e abrir os PRs |

Em resumo: **o Claude codifica, o João decide e valida.**

## Regras

1. **A IA não decide sozinha.** Toda escolha que muda o produto é apresentada com opções, trade-offs e uma
   recomendação, e espera o dono decidir.
2. **Toda decisão fica registrada** em [DECISIONS.md](DECISIONS.md).
3. **Nada entra na `main` sem aprovação.** O trabalho acontece numa branch; a IA só faz o merge depois que o dono
   valida e diz "aprovado".
4. **Toda mudança vem com testes automatizados.** Lint, formatação, tipos, testes e build precisam passar
   (`npm run check` e `npm run build`). O CI roda tudo de novo em cada PR.
5. **Tudo é testado num navegador de verdade antes do PR**, com a API real: partidas completas, página de
   personagens, episódios, filtros, detalhes, troca de idioma e a tela de celular.

## Ciclo de cada entrega

```
 dono pede uma mudança
        │
        ▼
 IA analisa e apresenta as decisões (opções · trade-offs · recomendação)
        │
        ▼
 dono decide  ──►  registrado em DECISIONS.md
        │
        ▼
 IA implementa, escreve os testes e testa no navegador
        │
        ▼
 IA envia uma branch e abre um PR
        │
        ▼
 dono valida e diz "aprovado"  ──►  IA faz o merge
```

## O que o dono valida

- O comportamento é o que foi pedido?
- O jogo e as páginas funcionam e estão bonitos no computador e no celular?
- O CI do PR está verde?
- Tem algo no PR fora do que foi combinado?
