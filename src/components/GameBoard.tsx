import { useEffect, useMemo, useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  computeStars,
  createGame,
  gameReducer,
  isComplete,
  LEVELS,
  type GameCharacter,
  type Level,
} from '../game/engine'
import { addRecord } from '../game/records'
import { useI18n } from '../i18n/useI18n'
import { formatTime } from '../lib/format'
import type { ResultState } from '../pages/ResultPage'
import { MemoryCard } from './MemoryCard'
import styles from './GameBoard.module.css'

/** Tempo com as duas cartas erradas à mostra antes de virarem de novo. */
export const MISMATCH_DELAY_MS = 800
/** Pausa depois do último par, para dar tempo de ver a carta virar. */
export const FINISH_DELAY_MS = 700

interface GameBoardProps {
  player: string
  level: Level
  characters: GameCharacter[]
  onRestart: () => void
}

export function GameBoard({ player, level, characters, onRestart }: GameBoardProps) {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(gameReducer, characters, createGame)
  const [seconds, setSeconds] = useState(0)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const complete = isComplete(state)
  const byId = useMemo(
    () => new Map(characters.map((character) => [character.id, character])),
    [characters],
  )

  // O relógio começa na primeira carta virada e para no último par.
  useEffect(() => {
    if (startedAt === null || complete) return
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 250)
    return () => clearInterval(timer)
  }, [startedAt, complete])

  useEffect(() => {
    if (!state.locked) return
    const timer = setTimeout(() => dispatch({ type: 'hide' }), MISMATCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [state.locked])

  useEffect(() => {
    if (!complete) return
    const total = Math.max(1, Math.round((Date.now() - (startedAt ?? Date.now())) / 1000))
    const stars = computeStars(state.moves, LEVELS[level].pairs)
    const timer = setTimeout(() => {
      const position = addRecord({
        player,
        level,
        seconds: total,
        moves: state.moves,
        stars,
        date: new Date().toISOString(),
      })
      const result: ResultState = {
        player,
        level,
        seconds: total,
        moves: state.moves,
        stars,
        position,
        characters,
      }
      navigate('/result', { state: result })
    }, FINISH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [complete, startedAt, state.moves, player, level, characters, navigate])

  function flip(index: number) {
    if (startedAt === null) setStartedAt(Date.now())
    dispatch({ type: 'flip', index })
  }

  const { pairs, columns } = LEVELS[level]
  return (
    <div className={`page ${styles.game}`}>
      <header className={`panel ${styles.hud}`}>
        <dl className={styles.stats}>
          <div>
            <dt>{t.game.player}</dt>
            <dd className={styles.player}>{player}</dd>
          </div>
          <div>
            <dt>{t.home.level}</dt>
            <dd>{t.levels[level]}</dd>
          </div>
          <div>
            <dt>{t.game.moves}</dt>
            <dd>{state.moves}</dd>
          </div>
          <div>
            <dt>{t.game.pairs}</dt>
            <dd>
              {state.matches}/{pairs}
            </dd>
          </div>
          <div>
            <dt>{t.game.time}</dt>
            <dd>
              <time>{formatTime(seconds)}</time>
            </dd>
          </div>
        </dl>
        <div className={styles.actions}>
          <button type="button" className="btn" onClick={onRestart}>
            {t.game.restart}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/')}>
            {t.game.quit}
          </button>
        </div>
      </header>

      <p className="visually-hidden" aria-live="polite">
        {t.game.pairs}: {state.matches}/{pairs}
      </p>

      <div
        className={styles.board}
        style={{ '--columns': columns, '--rows': (pairs * 2) / columns } as React.CSSProperties}
        data-columns={columns}
      >
        {state.cards.map((card, index) => {
          const character = byId.get(card.characterId)
          if (!character) return null
          return (
            <MemoryCard
              key={card.key}
              card={card}
              character={character}
              position={index + 1}
              onFlip={() => flip(index)}
            />
          )
        })}
      </div>
    </div>
  )
}
