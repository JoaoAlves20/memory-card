import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderApp } from '../test/render'

vi.mock('../game/random', () => ({ getRandomCharacters: () => new Promise(() => {}) }))

describe('HomePage', () => {
  it('pede um nome com pelo menos 3 letras antes de jogar', async () => {
    const { user } = renderApp('/')
    const name = screen.getByRole('textbox', { name: 'Seu nome' })
    await user.type(name, 'Jo')
    await user.click(screen.getByRole('button', { name: 'Jogar' }))
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('heading', { name: 'Jogo da memória' })).toBeInTheDocument()
  })

  it('guarda o nome e abre o jogo no nível escolhido', async () => {
    const { user } = renderApp('/')
    await user.type(screen.getByRole('textbox', { name: 'Seu nome' }), 'João')
    await user.click(screen.getByRole('radio', { name: /Difícil/ }))
    await user.click(screen.getByRole('button', { name: 'Jogar' }))
    expect(await screen.findByText('Abrindo o portal...')).toBeInTheDocument()
    expect(localStorage.getItem('memory-card:player')).toBe('"João"')
  })

  it('mostra os recordes do nível selecionado', async () => {
    localStorage.setItem(
      'memory-card:records',
      JSON.stringify({
        medium: [
          {
            player: 'Summer',
            level: 'medium',
            seconds: 42,
            moves: 14,
            stars: 3,
            date: '2026-12-01',
          },
        ],
      }),
    )
    const { user } = renderApp('/')
    expect(screen.getByText('Nenhum recorde ainda. Que tal ser o primeiro?')).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: /Médio/ }))
    expect(screen.getByRole('cell', { name: 'Summer' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: '0:42' })).toBeInTheDocument()
  })

  it('troca o idioma para inglês e lembra a escolha', async () => {
    const { user } = renderApp('/')
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('heading', { name: 'Memory game' })).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toHaveTextContent('Characters')
    expect(document.documentElement.lang).toBe('en-US')
    expect(localStorage.getItem('memory-card:language')).toBe('"en"')
  })
})
