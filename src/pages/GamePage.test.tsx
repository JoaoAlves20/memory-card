import { screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GameCharacter } from '../game/engine'
import { getRandomCharacters } from '../game/random'
import { renderApp } from '../test/render'

vi.mock('../game/random', () => ({ getRandomCharacters: vi.fn<typeof getRandomCharacters>() }))
vi.mock('../game/preloadImages', () => ({ preloadImages: () => Promise.resolve() }))

const characters: GameCharacter[] = Array.from({ length: 6 }, (_, index) => ({
  id: String(index + 1),
  apiId: index + 1,
  name: `Personagem ${index + 1}`,
  image: `https://example.test/${index + 1}.jpeg`,
}))

/** As cartas viradas para baixo, agrupadas pelo personagem (o nome fica no HTML da face da frente). */
function cardsByCharacter() {
  const groups = new Map<string, HTMLElement[]>()
  for (const card of screen.getAllByRole('button', { name: /Carta virada|par encontrado/ })) {
    const name = card.textContent ?? ''
    groups.set(name, [...(groups.get(name) ?? []), card])
  }
  return [...groups.values()]
}

beforeEach(() => {
  localStorage.setItem('memory-card:player', JSON.stringify('Rick'))
  vi.mocked(getRandomCharacters).mockResolvedValue(characters)
})

describe('GamePage', () => {
  it('volta ao início se ninguém informou o nome', () => {
    localStorage.removeItem('memory-card:player')
    renderApp('/game?level=easy')
    expect(screen.getByRole('heading', { name: 'Jogo da memória' })).toBeInTheDocument()
  })

  it('desvira as cartas depois de um erro', async () => {
    const { user } = renderApp('/game?level=easy')
    await screen.findAllByRole('button', { name: /Carta virada/ })
    const [first, second] = cardsByCharacter()
    await user.click(first![0]!)
    await user.click(second![0]!)
    expect(first![0]).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('1', { selector: 'dd' })).toBeInTheDocument()
    await waitFor(() => expect(first![0]).toHaveAttribute('aria-pressed', 'false'))
  })

  it('joga uma partida inteira, guarda o recorde e mostra o resultado', async () => {
    const { user } = renderApp('/game?level=easy')
    await screen.findAllByRole('button', { name: /Carta virada/ })
    expect(getRandomCharacters).toHaveBeenCalledWith(6, expect.any(AbortSignal))

    for (const [a, b] of cardsByCharacter()) {
      await user.click(a!)
      await user.click(b!)
    }
    expect(screen.getAllByRole('button', { name: /par encontrado/ })).toHaveLength(12)

    expect(await screen.findByRole('heading', { name: 'Parabéns, Rick!' })).toBeInTheDocument()
    expect(screen.getByText(/com 6 jogadas/)).toBeInTheDocument()
    expect(screen.getByText('Novo recorde! Melhor tempo do nível.')).toBeInTheDocument()
    expect(screen.getByText('Estrelas: 3/3')).toBeInTheDocument()
    const list = screen.getByRole('list')
    expect(within(list).getAllByRole('link')).toHaveLength(6)
    expect(JSON.parse(localStorage.getItem('memory-card:records')!).easy).toHaveLength(1)
  })

  it('oferece os personagens clássicos quando a API falha', async () => {
    vi.mocked(getRandomCharacters).mockRejectedValue(new Error('offline'))
    const { user } = renderApp('/game?level=medium')
    await user.click(
      await screen.findByRole('button', { name: 'Jogar com os personagens clássicos' }),
    )
    expect(screen.getAllByRole('button', { name: /Carta virada/ })).toHaveLength(20)
  })

  it('no difícil, sem a API, explica por que não há clássicos', async () => {
    vi.mocked(getRandomCharacters).mockRejectedValue(new Error('offline'))
    renderApp('/game?level=hard')
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(screen.getByText(/só dá para jogar nos níveis fácil e médio/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /clássicos/ })).not.toBeInTheDocument()
  })
})
