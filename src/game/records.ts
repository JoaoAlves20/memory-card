// Melhores resultados de cada nível, guardados no navegador.

import type { Level } from './engine'
import { readJson, writeJson } from './storage'

const RECORDS_KEY = 'memory-card:records'
export const RECORDS_PER_LEVEL = 5

export interface GameRecord {
  player: string
  level: Level
  seconds: number
  moves: number
  stars: number
  date: string
}

type RecordsByLevel = Partial<Record<Level, GameRecord[]>>

/** Menos tempo primeiro; no empate, menos jogadas. */
const byBest = (a: GameRecord, b: GameRecord) => a.seconds - b.seconds || a.moves - b.moves

export const loadRecords = (level: Level): GameRecord[] =>
  readJson<RecordsByLevel>(RECORDS_KEY, {})[level] ?? []

/** Guarda o resultado se ele entrar entre os melhores. Devolve a posição (1 = melhor) ou null. */
export function addRecord(record: GameRecord): number | null {
  const all = readJson<RecordsByLevel>(RECORDS_KEY, {})
  const ranked = [...(all[record.level] ?? []), record].sort(byBest).slice(0, RECORDS_PER_LEVEL)
  const position = ranked.indexOf(record)
  if (position === -1) return null
  writeJson(RECORDS_KEY, { ...all, [record.level]: ranked })
  return position + 1
}
