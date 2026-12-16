import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/render'

describe('rotas', () => {
  it('sem uma partida, o resultado volta para o início', () => {
    renderApp('/result')
    expect(screen.getByRole('heading', { name: 'Jogo da memória' })).toBeInTheDocument()
  })

  it('mostra a página 404 em endereço desconhecido', () => {
    renderApp('/portal-errado')
    expect(screen.getByRole('heading', { name: 'Essa dimensão não existe' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
  })
})
