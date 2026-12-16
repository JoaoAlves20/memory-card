import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  API_URL,
  ApiError,
  getAllEpisodes,
  getCharactersByIds,
  idFromUrl,
  searchCharacters,
} from './rickAndMorty'
import { makeCharacter, makeEpisode } from '../test/render'

function mockFetch(handler: (url: string) => Response) {
  const fn = vi.fn<(url: string) => Promise<Response>>(async (url) => handler(url))
  vi.stubGlobal('fetch', fn)
  return fn
}

afterEach(() => vi.unstubAllGlobals())

describe('rickAndMorty api', () => {
  it('extrai o ID da URL', () => {
    expect(idFromUrl(`${API_URL}/character/42`)).toBe(42)
  })

  it('transforma a resposta de um ID só em lista', async () => {
    mockFetch(() => Response.json(makeCharacter(1)))
    expect(await getCharactersByIds([1])).toHaveLength(1)
  })

  it('monta a busca só com os filtros preenchidos', async () => {
    const fetchMock = mockFetch(() =>
      Response.json({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [makeCharacter(1)],
      }),
    )
    await searchCharacters({ name: 'rick', status: 'Dead', gender: '', page: 2 })
    expect(fetchMock.mock.calls[0]?.[0]).toBe(`${API_URL}/character/?name=rick&status=Dead&page=2`)
  })

  it('trata busca sem resultado (404) como lista vazia', async () => {
    mockFetch(() => new Response('{"error":"There is nothing here"}', { status: 404 }))
    const page = await searchCharacters({ name: 'zzzz' })
    expect(page.results).toEqual([])
    expect(page.info.count).toBe(0)
  })

  it('lança ApiError com o status quando a API falha', async () => {
    mockFetch(() => new Response('', { status: 429 }))
    await expect(getCharactersByIds([1, 2])).rejects.toMatchObject({ status: 429 })
    await expect(getCharactersByIds([1, 2])).rejects.toBeInstanceOf(ApiError)
  })

  it('junta todas as páginas de episódios', async () => {
    mockFetch((url) => {
      const page = Number(new URL(url).searchParams.get('page') ?? 1)
      return Response.json({
        info: { count: 3, pages: 3, next: null, prev: null },
        results: [makeEpisode(page, `S01E0${page}`)],
      })
    })
    expect((await getAllEpisodes()).map((episode) => episode.id)).toEqual([1, 2, 3])
  })
})
