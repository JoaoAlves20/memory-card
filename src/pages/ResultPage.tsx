import { Link, Navigate, useLocation } from 'react-router-dom'
import { Stars } from '../components/Stars'
import type { GameCharacter, Level } from '../game/engine'
import { useI18n } from '../i18n/useI18n'
import { formatTime } from '../lib/format'
import styles from './ResultPage.module.css'
import { CharacterImage } from '../components/CharacterImage'

export interface ResultState {
  player: string
  level: Level
  seconds: number
  moves: number
  stars: number
  /** Posição nos recordes do nível (1 = melhor), ou null se não entrou. */
  position: number | null
  characters: GameCharacter[]
}

export function ResultPage() {
  const { t } = useI18n()
  const result = useLocation().state as ResultState | null
  if (!result) return <Navigate to="/" replace />

  return (
    <div className={`page ${styles.result}`}>
      <section className={`panel ${styles.card}`}>
        <h1 className="display page-title">{t.result.title(result.player)}</h1>
        <div className={styles.stars}>
          <Stars value={result.stars} label={t.records.stars} />
        </div>
        <p>{t.result.summary(formatTime(result.seconds), result.moves)}</p>
        <p className={styles.level}>
          {t.home.level}: {t.levels[result.level]}
        </p>
        {result.position !== null && (
          <p className={styles.record} aria-live="polite">
            {t.result.newRecord(result.position)}
          </p>
        )}
        <div className={styles.actions}>
          <Link to={`/game?level=${result.level}`} className="btn btn-primary">
            {t.result.again}
          </Link>
          <Link to="/" className="btn">
            {t.result.changeLevel}
          </Link>
        </div>
      </section>

      <section>
        <h2 className={styles.subtitle}>{t.result.characters}</h2>
        <ul className={styles.characters}>
          {result.characters.map((character) => {
            const content = (
              <>
                <CharacterImage
                  className={styles.avatar}
                  src={character.image}
                  name={character.name}
                  width={96}
                  height={96}
                />
                <span>{character.name}</span>
              </>
            )
            return (
              <li key={character.id}>
                {character.apiId ? (
                  <Link to={`/characters?id=${character.apiId}`}>{content}</Link>
                ) : (
                  <div>{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
