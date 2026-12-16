import type { Character, CharacterFilters, Episode, Page } from './types'

export const API_URL = 'https://rickandmortyapi.com/api'

/** Pedido que a API respondeu com erro (o 404 de busca vazia não conta: vira resultado vazio). */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`A Rick and Morty API respondeu ${status}`)
    this.name = 'ApiError'
    this.status = status
  }
}

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T | null> {
  const response = await fetch(`${API_URL}${path}`, { signal })
  if (response.status === 404) return null
  if (!response.ok) throw new ApiError(response.status)
  return (await response.json()) as T
}

/** ID do recurso a partir da URL que a API devolve (".../character/42" → 42). */
export function idFromUrl(url: string): number {
  return Number(url.slice(url.lastIndexOf('/') + 1))
}

const emptyPage = <T>(): Page<T> => ({
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
})

export async function getCharacterCount(signal?: AbortSignal): Promise<number> {
  const page = await getJson<Page<Character>>('/character', signal)
  return page?.info.count ?? 0
}

/** Vários personagens num pedido só. A API devolve um objeto (e não uma lista) quando é um ID. */
export async function getCharactersByIds(
  ids: number[],
  signal?: AbortSignal,
): Promise<Character[]> {
  if (!ids.length) return []
  const data = await getJson<Character | Character[]>(`/character/${ids.join(',')}`, signal)
  if (!data) return []
  return Array.isArray(data) ? data : [data]
}

export async function getCharacter(id: number, signal?: AbortSignal): Promise<Character | null> {
  return getJson<Character>(`/character/${id}`, signal)
}

export async function searchCharacters(
  filters: CharacterFilters,
  signal?: AbortSignal,
): Promise<Page<Character>> {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== '') params.set(key, String(value))
  }
  const page = await getJson<Page<Character>>(`/character/?${params}`, signal)
  return page ?? emptyPage<Character>()
}

/** Todos os episódios (a API pagina de 20 em 20). */
export async function getAllEpisodes(signal?: AbortSignal): Promise<Episode[]> {
  const first = await getJson<Page<Episode>>('/episode', signal)
  if (!first) return []
  const rest = await Promise.all(
    Array.from({ length: first.info.pages - 1 }, (_, index) =>
      getJson<Page<Episode>>(`/episode?page=${index + 2}`, signal),
    ),
  )
  return [first, ...rest].flatMap((page) => page?.results ?? [])
}

export async function getEpisodesByIds(ids: number[], signal?: AbortSignal): Promise<Episode[]> {
  if (!ids.length) return []
  const data = await getJson<Episode | Episode[]>(`/episode/${ids.join(',')}`, signal)
  if (!data) return []
  return Array.isArray(data) ? data : [data]
}
