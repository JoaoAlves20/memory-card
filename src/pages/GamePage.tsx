import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { ApiState } from '../components/ApiState'
import { GameBoard } from '../components/GameBoard'
import { pickClassic } from '../game/classic'
import { isLevel, LEVELS, type GameCharacter } from '../game/engine'
import { preloadImages } from '../game/preloadImages'
import { getRandomCharacters } from '../game/random'
import { loadPlayer } from '../game/storage'
import { useI18n } from '../i18n/useI18n'

/** Quantos personagens clássicos existem (sem a API, só dá para jogar até esse número de pares). */
const CLASSIC_PAIRS = 10

export function GamePage() {
  const { t } = useI18n()
  const [params] = useSearchParams()
  const levelParam = params.get('level')
  const level = isLevel(levelParam) ? levelParam : 'easy'
  const { pairs } = LEVELS[level]
  const [player] = useState(loadPlayer)
  // Cada rodada tem a sua consulta: "Recomeçar" sorteia personagens novos.
  const [round, setRound] = useState(0)
  const [classic, setClassic] = useState<GameCharacter[] | null>(null)

  const query = useQuery({
    queryKey: ['game', level, round],
    queryFn: async ({ signal }) => {
      const characters = await getRandomCharacters(pairs, signal)
      await preloadImages(characters.map((character) => character.image))
      return characters
    },
    enabled: player.length > 0 && classic === null,
    staleTime: Infinity,
    gcTime: 0,
  })

  if (!player) return <Navigate to="/" replace />

  const restart = () => {
    if (classic) setClassic(pickClassic(pairs))
    setRound((value) => value + 1)
  }
  const characters = classic ?? query.data

  if (!characters) {
    return (
      <div className="page">
        <ApiState
          retrying={query.failureCount > 0}
          error={query.isError}
          onRetry={() => void query.refetch()}
        >
          {pairs <= CLASSIC_PAIRS ? (
            <button type="button" className="btn" onClick={() => setClassic(pickClassic(pairs))}>
              {t.game.classic}
            </button>
          ) : (
            <Link to="/" className="btn">
              {t.result.changeLevel}
            </Link>
          )}
        </ApiState>
        {query.isError && pairs > CLASSIC_PAIRS && (
          <p className="page-subtitle" style={{ textAlign: 'center' }}>
            {t.game.classicNote}
          </p>
        )}
      </div>
    )
  }

  return (
    <GameBoard
      key={`${level}-${round}`}
      player={player}
      level={level}
      characters={characters}
      onRestart={restart}
    />
  )
}
