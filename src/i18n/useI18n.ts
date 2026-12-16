import { useContext } from 'react'
import type { CharacterGender, CharacterStatus } from '../api/types'
import { I18nContext } from './context'

export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n precisa estar dentro do I18nProvider.')
  const { t } = value
  return {
    ...value,
    status: (status: CharacterStatus) => t.status[status] ?? status,
    gender: (gender: CharacterGender) => t.gender[gender] ?? gender,
    species: (species: string) => t.species[species] ?? species,
    place: (name: string) => (name === 'unknown' ? t.unknownPlace : name),
    date: (input: string | Date) =>
      new Date(input).toLocaleDateString(t.meta.locale, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
  }
}
