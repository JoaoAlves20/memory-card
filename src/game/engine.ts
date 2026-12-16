// Regras do jogo da memória, sem React: montar o baralho, virar cartas, contar jogadas e estrelas.

export type Level = 'easy' | 'medium' | 'hard'

export const LEVELS: Record<Level, { pairs: number; columns: number }> = {
  easy: { pairs: 6, columns: 4 },
  medium: { pairs: 10, columns: 5 },
  hard: { pairs: 15, columns: 6 },
}

export const isLevel = (value: unknown): value is Level =>
  typeof value === 'string' && value in LEVELS

export interface GameCharacter {
  id: string
  name: string
  image: string
  /** ID na API (os personagens clássicos, que não vêm da API, não têm). */
  apiId?: number
}

export interface Card {
  key: string
  characterId: string
  flipped: boolean
  matched: boolean
}

export interface GameState {
  cards: Card[]
  /** Índices das cartas viradas na jogada atual (0, 1 ou 2). */
  selected: number[]
  moves: number
  matches: number
  /** Duas cartas diferentes à mostra: nada vira até elas voltarem. */
  locked: boolean
}

export type GameAction = { type: 'flip'; index: number } | { type: 'hide' }

/** Embaralhamento de Fisher–Yates (sem o viés do `sort(() => Math.random() - 0.5)`). */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    const a = list[i] as T
    list[i] = list[j] as T
    list[j] = a
  }
  return list
}

export function createGame(
  characters: readonly GameCharacter[],
  random: () => number = Math.random,
): GameState {
  const cards = shuffle(
    characters.flatMap((character) =>
      [0, 1].map((copy) => ({
        key: `${character.id}-${copy}`,
        characterId: character.id,
        flipped: false,
        matched: false,
      })),
    ),
    random,
  )
  return { cards, selected: [], moves: 0, matches: 0, locked: false }
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  if (action.type === 'hide') {
    if (!state.locked) return state
    return {
      ...state,
      cards: state.cards.map((card, index) =>
        state.selected.includes(index) ? { ...card, flipped: false } : card,
      ),
      selected: [],
      locked: false,
    }
  }

  const card = state.cards[action.index]
  if (!card || state.locked || card.flipped || card.matched) return state

  const cards = state.cards.map((item, index) =>
    index === action.index ? { ...item, flipped: true } : item,
  )
  const selected = [...state.selected, action.index]
  if (selected.length < 2) return { ...state, cards, selected }

  const [first, second] = selected.map((index) => cards[index] as Card)
  const moves = state.moves + 1
  if (first?.characterId === second?.characterId) {
    return {
      cards: cards.map((item, index) =>
        selected.includes(index) ? { ...item, matched: true } : item,
      ),
      selected: [],
      moves,
      matches: state.matches + 1,
      locked: false,
    }
  }
  return { ...state, cards, selected, moves, locked: true }
}

export const isComplete = (state: GameState): boolean =>
  state.cards.length > 0 && state.matches === state.cards.length / 2

/** 3 estrelas com até 1,5 jogada por par, 2 até 2,25 e 1 acima disso. */
export function computeStars(moves: number, pairs: number): 1 | 2 | 3 {
  if (moves <= Math.ceil(pairs * 1.5)) return 3
  if (moves <= Math.ceil(pairs * 2.25)) return 2
  return 1
}
