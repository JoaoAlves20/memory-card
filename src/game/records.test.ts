import { describe, expect, it } from 'vitest'
import { addRecord, loadRecords, RECORDS_PER_LEVEL, type GameRecord } from './records'

const record = (seconds: number, moves = 10, player = 'Rick'): GameRecord => ({
  player,
  level: 'easy',
  seconds,
  moves,
  stars: 3,
  date: '2026-12-16T12:00:00.000Z',
})

describe('records', () => {
  it('começa vazio', () => {
    expect(loadRecords('easy')).toEqual([])
  })

  it('ordena por tempo e desempata por jogadas', () => {
    addRecord(record(40))
    addRecord(record(30, 12, 'Morty'))
    expect(addRecord(record(30, 9, 'Summer'))).toBe(1)
    expect(loadRecords('easy').map((item) => item.player)).toEqual(['Summer', 'Morty', 'Rick'])
  })

  it(`guarda só os ${RECORDS_PER_LEVEL} melhores e devolve null para quem não entrou`, () => {
    for (let seconds = 10; seconds < 10 + RECORDS_PER_LEVEL; seconds += 1)
      addRecord(record(seconds))
    expect(addRecord(record(999))).toBeNull()
    expect(addRecord(record(5))).toBe(1)
    expect(loadRecords('easy')).toHaveLength(RECORDS_PER_LEVEL)
  })

  it('separa os recordes por nível', () => {
    addRecord(record(20))
    expect(loadRecords('hard')).toEqual([])
  })

  it('aguenta dado corrompido no navegador', () => {
    localStorage.setItem('memory-card:records', '{quebrado')
    expect(loadRecords('easy')).toEqual([])
  })
})
