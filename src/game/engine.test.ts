import { describe, expect, it } from 'vitest'
import {
  computeStars,
  createGame,
  gameReducer,
  isComplete,
  isLevel,
  LEVELS,
  shuffle,
  type GameCharacter,
  type GameState,
} from './engine'

const characters: GameCharacter[] = [
  { id: 'a', name: 'A', image: 'a.png' },
  { id: 'b', name: 'B', image: 'b.png' },
]

/** Baralho fixo, sem sorteio: a, b, a, b. */
function fixedGame(): GameState {
  const game = createGame(characters)
  const order = ['a-0', 'b-0', 'a-1', 'b-1']
  return { ...game, cards: order.map((key) => game.cards.find((card) => card.key === key)!) }
}

describe('shuffle', () => {
  it('mantém os mesmos itens sem mudar a lista original', () => {
    const items = [1, 2, 3, 4, 5]
    const result = shuffle(items)
    expect(result).toHaveLength(5)
    expect([...result].sort()).toEqual(items)
    expect(items).toEqual([1, 2, 3, 4, 5])
  })

  it('usa o gerador informado (resultado previsível)', () => {
    expect(shuffle([1, 2, 3], () => 0)).toEqual([2, 3, 1])
  })
})

describe('createGame', () => {
  it('cria duas cartas por personagem, todas viradas para baixo', () => {
    const game = createGame(characters)
    expect(game.cards).toHaveLength(4)
    expect(game.cards.filter((card) => card.characterId === 'a')).toHaveLength(2)
    expect(game.cards.every((card) => !card.flipped && !card.matched)).toBe(true)
    expect(game).toMatchObject({ moves: 0, matches: 0, locked: false, selected: [] })
  })
})

describe('gameReducer', () => {
  it('marca o par quando as duas cartas são iguais', () => {
    let state = gameReducer(fixedGame(), { type: 'flip', index: 0 })
    state = gameReducer(state, { type: 'flip', index: 2 })
    expect(state.matches).toBe(1)
    expect(state.moves).toBe(1)
    expect(state.cards[0]?.matched).toBe(true)
    expect(state.cards[2]?.matched).toBe(true)
    expect(state.locked).toBe(false)
  })

  it('trava o tabuleiro em um erro e desvira as cartas no "hide"', () => {
    let state = gameReducer(fixedGame(), { type: 'flip', index: 0 })
    state = gameReducer(state, { type: 'flip', index: 1 })
    expect(state.locked).toBe(true)
    expect(state.moves).toBe(1)

    const blocked = gameReducer(state, { type: 'flip', index: 2 })
    expect(blocked).toBe(state)

    state = gameReducer(state, { type: 'hide' })
    expect(state.locked).toBe(false)
    expect(state.cards.every((card) => !card.flipped)).toBe(true)
  })

  it('ignora clique na mesma carta, em carta já encontrada e em índice inválido', () => {
    const once = gameReducer(fixedGame(), { type: 'flip', index: 0 })
    expect(gameReducer(once, { type: 'flip', index: 0 })).toBe(once)
    expect(gameReducer(once, { type: 'flip', index: 99 })).toBe(once)
    expect(gameReducer(fixedGame(), { type: 'hide' })).toEqual(fixedGame())
  })

  it('termina o jogo quando todos os pares são encontrados', () => {
    let state = fixedGame()
    for (const index of [0, 2, 1, 3]) state = gameReducer(state, { type: 'flip', index })
    expect(isComplete(state)).toBe(true)
    expect(state.moves).toBe(2)
  })
})

describe('computeStars', () => {
  it.each([
    [9, 6, 3],
    [10, 6, 2],
    [14, 6, 2],
    [15, 6, 1],
  ])('%i jogadas com %i pares = %i estrelas', (moves, pairs, stars) => {
    expect(computeStars(moves, pairs)).toBe(stars)
  })
})

describe('isLevel', () => {
  it('aceita só os níveis existentes', () => {
    expect(Object.keys(LEVELS).every(isLevel)).toBe(true)
    expect(isLevel('impossible')).toBe(false)
    expect(isLevel(null)).toBe(false)
  })
})
