// Sorteio dos personagens: diferentes entre si e fora dos usados nas últimas partidas.

import { getCharacterCount, getCharactersByIds } from '../api/rickAndMorty'
import type { GameCharacter } from './engine'
import { readJson, writeJson } from './storage'

const RECENT_KEY = 'memory-card:recent'
/** Personagens das últimas partidas que ficam fora do sorteio (3 partidas no nível difícil). */
export const RECENT_LIMIT = 45

/**
 * Sorteia `amount` IDs diferentes entre 1 e `total`, sem os de `exclude`. Se sobrarem poucos IDs fora de
 * `exclude`, a exclusão é ignorada para o sorteio nunca travar.
 */
export function pickRandomIds(
  total: number,
  amount: number,
  exclude: readonly number[] = [],
  random: () => number = Math.random,
): number[] {
  if (amount > total) throw new RangeError(`Não há ${amount} personagens para sortear.`)
  const blocked = new Set(total - exclude.length >= amount ? exclude : [])
  const ids = new Set<number>()
  while (ids.size < amount) {
    const id = Math.floor(random() * total) + 1
    if (!blocked.has(id)) ids.add(id)
  }
  return [...ids]
}

export const loadRecentIds = (): number[] => readJson<number[]>(RECENT_KEY, [])

export function rememberIds(ids: readonly number[]): void {
  writeJson(RECENT_KEY, [...ids, ...loadRecentIds()].slice(0, RECENT_LIMIT))
}

/** Personagens aleatórios da API para uma partida. */
export async function getRandomCharacters(
  amount: number,
  signal?: AbortSignal,
): Promise<GameCharacter[]> {
  const total = await getCharacterCount(signal)
  const ids = pickRandomIds(total, amount, loadRecentIds())
  const characters = await getCharactersByIds(ids, signal)
  rememberIds(characters.map((character) => character.id))
  return characters.map((character) => ({
    id: String(character.id),
    apiId: character.id,
    name: character.name,
    image: character.image,
  }))
}
