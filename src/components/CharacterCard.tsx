import type { Character } from '../api/types'
import { useI18n } from '../i18n/useI18n'
import { StatusBadge } from './StatusBadge'
import styles from './CharacterCard.module.css'

export function CharacterCard({ character, onOpen }: { character: Character; onOpen: () => void }) {
  const { species, place } = useI18n()
  return (
    <li className={styles.card}>
      <button type="button" className={styles.button} onClick={onOpen}>
        <img src={character.image} alt="" loading="lazy" width={300} height={300} />
        <span className={styles.body}>
          <span className={styles.name}>{character.name}</span>
          <StatusBadge status={character.status} />
          <span className={styles.meta}>
            {species(character.species)} · {place(character.location.name)}
          </span>
        </span>
      </button>
    </li>
  )
}
