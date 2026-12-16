import { screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { makeCharacter, makeEpisode, renderApp } from '../test/render'

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn<(input: string) => Promise<Response>>(async (input) => {
      const url = new URL(input)
      if (url.pathname === '/api/episode') {
        return Response.json({
          info: { count: 3, pages: 1, next: null, prev: null },
          results: [
            makeEpisode(1, 'S01E01', { name: 'Pilot' }),
            makeEpisode(2, 'S01E02', { name: 'Lawnmower Dog' }),
            makeEpisode(12, 'S02E01', { name: 'A Rickle in Time' }),
          ],
        })
      }
      if (url.pathname.startsWith('/api/character/')) {
        return Response.json([makeCharacter(1, { name: 'Rick Sanchez' })])
      }
      return new Response('', { status: 500 })
    }),
  )
})

afterEach(() => vi.unstubAllGlobals())

describe('EpisodesPage', () => {
  it('agrupa os episódios por temporada', async () => {
    renderApp('/episodes')
    expect(await screen.findByRole('heading', { name: 'Temporada 1' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Temporada 2' })).toBeInTheDocument()
    expect(screen.getByText('3 episódios, organizados por temporada.')).toBeInTheDocument()
  })

  it('abre o episódio com o elenco ligado à página de personagens', async () => {
    const { user } = renderApp('/episodes')
    await user.click(await screen.findByRole('button', { name: /Lawnmower Dog/ }))
    const dialog = await screen.findByRole('dialog', { name: 'Lawnmower Dog' })
    expect(await within(dialog).findByRole('link', { name: 'Rick Sanchez' })).toHaveAttribute(
      'href',
      '/characters?id=1',
    )
  })

  it('abre direto pelo endereço (?id=)', async () => {
    renderApp('/episodes?id=12')
    expect(await screen.findByRole('dialog', { name: 'A Rickle in Time' })).toBeInTheDocument()
  })
})
