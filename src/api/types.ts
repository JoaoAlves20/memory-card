// Formato das respostas da Rick and Morty API (https://rickandmortyapi.com/documentation).

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown'
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown'

export interface LocationRef {
  name: string
  url: string
}

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  type: string
  gender: CharacterGender
  origin: LocationRef
  location: LocationRef
  image: string
  episode: string[]
  url: string
  created: string
}

export interface Episode {
  id: number
  name: string
  air_date: string
  episode: string
  characters: string[]
  url: string
  created: string
}

export interface PageInfo {
  count: number
  pages: number
  next: string | null
  prev: string | null
}

export interface Page<T> {
  info: PageInfo
  results: T[]
}

export interface CharacterFilters {
  page?: number
  name?: string
  status?: string
  gender?: string
  species?: string
}
