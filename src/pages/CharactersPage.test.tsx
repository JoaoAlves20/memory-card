import { screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest'
import { makeCharacter, makeEpisode, renderApp } from '../test/render'

const page = (results: unknown[], pages = 1) =>
  Response.json({ info: { count: results.length, pages, next: null, prev: null }, results })

let fetchMock: Mock<(input: string) => Promise<Response>>

beforeEach(() => {
  fetchMock = vi.fn<(input: string) => Promise<Response>>(async (input) => {
    const url = new URL(input)
    if (url.pathname === '/api/character/') {
      const name = url.searchParams.get('name')
      if (name === 'zzz') return new Response('', { status: 404 })
      if (name) return page([makeCharacter(1, { name: 'Rick Sanchez' })])
      return page(
        [makeCharacter(1, { name: 'Rick Sanchez' }), makeCharacter(2, { name: 'Morty Smith' })],
        3,
      )
    }
    if (url.pathname === '/api/character') return page([], 42)
    if (url.pathname === '/api/character/2') {
      return Response.json(
        makeCharacter(2, { name: 'Morty Smith', status: 'Dead', species: 'Alien' }),
      )
    }
    if (url.pathname.startsWith('/api/episode/'))
      return Response.json(makeEpisode(1, 'S01E01', { name: 'Pilot' }))
    return new Response('', { status: 500 })
  })
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => vi.unstubAllGlobals())

const requested = () => fetchMock.mock.calls.map(([url]) => String(url))

describe('CharactersPage', () => {
  it('lista os personagens com paginação', async () => {
    const { user } = renderApp('/characters')
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument()
    expect(screen.getByText('Página 1 de 3')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Próxima/ }))
    await waitFor(() =>
      expect(requested()).toContain('https://rickandmortyapi.com/api/character/?page=2'),
    )
  })

  it('busca pelo nome depois que a pessoa para de digitar', async () => {
    const { user } = renderApp('/characters')
    await screen.findByText('Morty Smith')
    await user.type(screen.getByRole('searchbox', { name: 'Buscar pelo nome' }), 'rick')
    await waitFor(() => expect(screen.queryByText('Morty Smith')).not.toBeInTheDocument())
    expect(requested().filter((url) => url.includes('name='))).toEqual([
      'https://rickandmortyapi.com/api/character/?name=rick&page=1',
    ])
  })

  it('avisa quando nenhum personagem combina com os filtros', async () => {
    const { user } = renderApp('/characters?name=zzz')
    expect(
      await screen.findByText('Nenhum personagem encontrado com esses filtros.'),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Limpar filtros' }))
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument()
  })

  it('abre a ficha do personagem com os episódios', async () => {
    const { user } = renderApp('/characters')
    await user.click(await screen.findByRole('button', { name: /Morty Smith/ }))
    const dialog = await screen.findByRole('dialog', { name: 'Morty Smith' })
    expect(within(dialog).getByText('Morto')).toBeInTheDocument()
    expect(within(dialog).getByText('Alienígena')).toBeInTheDocument()
    expect(await within(dialog).findByRole('link', { name: /S01E01 Pilot/ })).toHaveAttribute(
      'href',
      '/episodes?id=1',
    )
    await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })
})
