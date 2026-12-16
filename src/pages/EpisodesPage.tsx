import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getAllEpisodes } from '../api/rickAndMorty'
import { groupBySeason } from '../lib/episodes'
import { ApiState } from '../components/ApiState'
import { EpisodeDetails } from '../components/EpisodeDetails'
import { useI18n } from '../i18n/useI18n'
import styles from './EpisodesPage.module.css'

export function EpisodesPage() {
  const { t, date } = useI18n()
  const [params, setParams] = useSearchParams()
  const episodes = useQuery({
    queryKey: ['episodes', 'all'],
    queryFn: ({ signal }) => getAllEpisodes(signal),
    staleTime: Infinity,
  })
  const seasons = useMemo(() => groupBySeason(episodes.data ?? []), [episodes.data])
  const selectedId = Number(params.get('id')) || null
  const selected = episodes.data?.find((episode) => episode.id === selectedId)

  const open = (id: number | null) =>
    setParams((previous) => {
      const next = new URLSearchParams(previous)
      if (id) next.set('id', String(id))
      else next.delete('id')
      return next
    })

  return (
    <div className="page">
      <header className={styles.header}>
        <h1 className="display page-title">{t.episodes.title}</h1>
        {episodes.data && (
          <p className="page-subtitle">{t.episodes.subtitle(episodes.data.length)}</p>
        )}
        {seasons.length > 0 && (
          <nav className={styles.jump} aria-label={t.episodes.title}>
            {seasons.map(([season]) => (
              <a key={season} href={`#season-${season}`}>
                {t.episodes.season(season)}
              </a>
            ))}
          </nav>
        )}
      </header>

      {episodes.isPending || episodes.isError ? (
        <ApiState
          retrying={episodes.failureCount > 0}
          error={episodes.isError}
          onRetry={() => void episodes.refetch()}
        />
      ) : (
        seasons.map(([season, list]) => (
          <section key={season} id={`season-${season}`} className={styles.season}>
            <h2 className={styles.seasonTitle}>{t.episodes.season(season)}</h2>
            <ul className={styles.list}>
              {list.map((episode) => (
                <li key={episode.id}>
                  <button type="button" className={styles.episode} onClick={() => open(episode.id)}>
                    <span className={styles.code}>{episode.episode}</span>
                    <span className={styles.name}>{episode.name}</span>
                    <span className={styles.meta}>
                      {date(episode.air_date)} · {t.episodes.characters(episode.characters.length)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      {episodes.data && selectedId !== null && !selected && (
        <p className={styles.meta} role="alert">
          {t.episodes.notFound}
        </p>
      )}
      {selected && (
        <EpisodeDetails key={selected.id} episode={selected} onClose={() => open(null)} />
      )}
    </div>
  )
}
