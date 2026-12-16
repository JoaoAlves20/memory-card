import back from '../assets/images/back.png'
import type { Card, GameCharacter } from '../game/engine'
import { useI18n } from '../i18n/useI18n'
import styles from './MemoryCard.module.css'

interface MemoryCardProps {
  card: Card
  character: GameCharacter
  position: number
  onFlip: () => void
}

export function MemoryCard({ card, character, position, onFlip }: MemoryCardProps) {
  const { t } = useI18n()
  const faceUp = card.flipped || card.matched
  const label = card.matched
    ? t.game.found(character.name)
    : faceUp
      ? character.name
      : `${t.game.hidden} ${position}`

  return (
    <button
      type="button"
      className={`${styles.card} ${faceUp ? styles.faceUp : ''} ${card.matched ? styles.matched : ''}`}
      aria-label={label}
      aria-pressed={faceUp}
      disabled={card.matched}
      onClick={onFlip}
    >
      <span className={styles.inner}>
        <span className={`${styles.face} ${styles.back}`}>
          <img src={back} alt="" draggable={false} />
        </span>
        <span className={`${styles.face} ${styles.front}`}>
          <img src={character.image} alt="" draggable={false} />
          <span className={styles.name}>{character.name}</span>
        </span>
      </span>
    </button>
  )
}
