import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { I18nProvider } from '../i18n/I18nProvider'
import { IMAGE_RETRY_DELAYS_MS, initials } from '../lib/images'
import { CharacterImage } from './CharacterImage'

const SRC = 'https://rickandmortyapi.com/api/character/avatar/1.jpeg'

function renderImage() {
  const view = render(
    <I18nProvider>
      <CharacterImage src={SRC} name="Rick Sanchez" alt="Rick Sanchez" />
    </I18nProvider>,
  )
  const frame = () => view.container.firstElementChild as HTMLElement
  const image = () => view.container.querySelector('img')
  return { frame, image }
}

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('CharacterImage', () => {
  it('mostra o esqueleto até a foto carregar', () => {
    const { frame, image } = renderImage()
    expect(frame()).toHaveAttribute('data-status', 'loading')
    fireEvent.load(image()!)
    expect(frame()).toHaveAttribute('data-status', 'loaded')
  })

  it('tenta de novo depois de uma falha, pedindo a foto outra vez', () => {
    const { frame, image } = renderImage()
    fireEvent.error(image()!)
    expect(frame()).toHaveAttribute('data-status', 'retrying')
    expect(image()).toBeNull()

    act(() => vi.advanceTimersByTime(IMAGE_RETRY_DELAYS_MS[0]!))
    expect(image()).toHaveAttribute('src', `${SRC}?retry=1`)
    fireEvent.load(image()!)
    expect(frame()).toHaveAttribute('data-status', 'loaded')
  })

  it('mostra as iniciais quando todas as tentativas falham', () => {
    const { frame, image } = renderImage()
    for (const delay of IMAGE_RETRY_DELAYS_MS) {
      fireEvent.error(image()!)
      act(() => vi.advanceTimersByTime(delay))
    }
    fireEvent.error(image()!)
    expect(frame()).toHaveAttribute('data-status', 'failed')
    expect(image()).toBeNull()
    expect(screen.getByText('RS')).toBeInTheDocument()
    expect(screen.getByText('Rick Sanchez')).toHaveClass('visually-hidden')
  })
})

describe('initials', () => {
  it.each([
    ['Rick Sanchez', 'RS'],
    ['Mr. Poopybutthole', 'MP'],
    ['Squanchy', 'S'],
    ['"Little" Johnny', 'J'],
    ['', '?'],
  ])('%s → %s', (name, expected) => {
    expect(initials(name)).toBe(expected)
  })
})
