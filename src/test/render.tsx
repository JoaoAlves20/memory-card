import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../AppRoutes'
import { I18nProvider } from '../i18n/I18nProvider'
import type { Character, Episode } from '../api/types'

/** Renderiza o app inteiro numa rota, sem novas tentativas de rede (os testes não esperam 15 s). */
export function renderApp(route = '/') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return {
    user: userEvent.setup(),
    ...render(
      <QueryClientProvider client={client}>
        <I18nProvider>
          <MemoryRouter initialEntries={[route]}>
            <AppRoutes />
          </MemoryRouter>
        </I18nProvider>
      </QueryClientProvider>,
    ),
  }
}

export function makeCharacter(id: number, overrides: Partial<Character> = {}): Character {
  return {
    id,
    name: `Personagem ${id}`,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: '' },
    location: { name: 'Citadel of Ricks', url: '' },
    image: `https://example.test/${id}.jpeg`,
    episode: ['https://rickandmortyapi.com/api/episode/1'],
    url: `https://rickandmortyapi.com/api/character/${id}`,
    created: '2017-11-04T18:48:46.250Z',
    ...overrides,
  }
}

export function makeEpisode(id: number, code: string, overrides: Partial<Episode> = {}): Episode {
  return {
    id,
    name: `Episódio ${id}`,
    air_date: 'December 2, 2013',
    episode: code,
    characters: ['https://rickandmortyapi.com/api/character/1'],
    url: `https://rickandmortyapi.com/api/episode/${id}`,
    created: '2017-11-10T12:56:33.798Z',
    ...overrides,
  }
}
