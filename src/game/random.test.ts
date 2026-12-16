import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  getRandomCharacters,
  loadRecentIds,
  pickRandomIds,
  RECENT_LIMIT,
  rememberIds,
} from './random'
import { makeCharacter } from '../test/render'

describe('pickRandomIds', () => {
  it('sorteia IDs diferentes dentro do intervalo', () => {
    const ids = pickRandomIds(826, 15)
    expect(new Set(ids).size).toBe(15)
    expect(ids.every((id) => id >= 1 && id <= 826)).toBe(true)
  })

  it('não repete os IDs das últimas partidas', () => {
    const exclude = [1, 2, 3, 4, 5, 6, 7]
    const ids = pickRandomIds(10, 3, exclude)
    expect(ids.sort((a, b) => a - b)).toEqual([8, 9, 10])
  })

  it('ignora a exclusão se ela deixar personagens de menos', () => {
    const ids = pickRandomIds(4, 4, [1, 2])
    expect(ids.sort()).toEqual([1, 2, 3, 4])
  })

  it('recusa pedir mais personagens do que existem', () => {
    expect(() => pickRandomIds(3, 4)).toThrow(RangeError)
  })
})

describe('personagens recentes', () => {
  it('guarda os mais novos primeiro, até o limite', () => {
    rememberIds(Array.from({ length: 40 }, (_, index) => index + 1))
    rememberIds([100, 101, 102, 103, 104, 105, 106, 107, 108, 109])
    const recent = loadRecentIds()
    expect(recent).toHaveLength(RECENT_LIMIT)
    expect(recent.slice(0, 2)).toEqual([100, 101])
  })
})

describe('getRandomCharacters', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('busca o total, sorteia e devolve personagens do jogo', async () => {
    const fetchMock = vi.fn<(url: string) => Promise<Response>>(async (url) => {
      if (url.endsWith('/character')) {
        return Response.json({ info: { count: 826, pages: 42 }, results: [] })
      }
      const ids = url
        .slice(url.lastIndexOf('/') + 1)
        .split(',')
        .map(Number)
      return Response.json(ids.map((id) => makeCharacter(id)))
    })
    vi.stubGlobal('fetch', fetchMock)

    const characters = await getRandomCharacters(6)
    expect(characters).toHaveLength(6)
    expect(characters[0]).toMatchObject({ id: String(characters[0]?.apiId) })
    expect(loadRecentIds()).toHaveLength(6)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
