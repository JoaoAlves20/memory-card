// Os 10 personagens que vinham no projeto original: usados só se a API estiver fora do ar.

import { shuffle, type GameCharacter } from './engine'

const images = import.meta.glob<string>('../assets/classic/*.png', {
  eager: true,
  import: 'default',
})

const CLASSIC: [file: string, name: string][] = [
  ['beth', 'Beth Smith'],
  ['jerry', 'Jerry Smith'],
  ['jessica', 'Jessica'],
  ['morty', 'Morty Smith'],
  ['pessoa-passaro', 'Birdperson'],
  ['pickle-rick', 'Pickle Rick'],
  ['rick', 'Rick Sanchez'],
  ['summer', 'Summer Smith'],
  ['meeseeks', 'Mr. Meeseeks'],
  ['scroopy', 'Scroopy Noopers'],
]

export const CLASSIC_CHARACTERS: GameCharacter[] = CLASSIC.map(([file, name]) => ({
  id: `classic-${file}`,
  name,
  image: images[`../assets/classic/${file}.png`] ?? '',
}))

/** Sorteia `amount` clássicos (no máximo 10). */
export const pickClassic = (amount: number, random: () => number = Math.random): GameCharacter[] =>
  shuffle(CLASSIC_CHARACTERS, random).slice(0, amount)
