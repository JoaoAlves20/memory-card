import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getCharacter, getEpisodesByIds, idFromUrl } from '../api/rickAndMorty'
import { useI18n } from '../i18n/useI18n'
import { ApiState } from './ApiState'
import { Modal } from './Modal'
import { StatusBadge } from './StatusBadge'
import styles from './Details.module.css'
import { CharacterImage } from './CharacterImage'

/** Ficha completa de um personagem, com a lista de episódios em que ele aparece. */
export function CharacterDetails({ id, onClose }: { id: number; onClose: () => void }) {
  const { t, gender, species, place } = useI18n()
  const character = useQuery({
    queryKey: ['character', id],
    queryFn: ({ signal }) => getCharacter(id, signal),
  })
  const episodeIds = character.data?.episode.map(idFromUrl) ?? []
  const episodes = useQuery({
    queryKey: ['episodes', 'byIds', episodeIds],
    queryFn: ({ signal }) => getEpisodesByIds(episodeIds, signal),
    enabled: episodeIds.length > 0,
  })

  const data = character.data
  return (
    <Modal label={data?.name ?? t.details.episodes} onClose={onClose}>
      {character.isPending || character.isError ? (
        <ApiState
          retrying={character.failureCount > 0}
          error={character.isError}
          onRetry={() => void character.refetch()}
        />
      ) : !data ? (
        <p className={styles.notFound}>{t.details.notFound}</p>
      ) : (
        <article className={styles.layout}>
          <CharacterImage
            className={styles.photo}
            src={data.image}
            name={data.name}
            alt={data.name}
            width={300}
            height={300}
          />
          <div className={styles.info}>
            <h2 className={styles.title}>{data.name}</h2>
            <StatusBadge status={data.status} />
            <dl className={styles.facts}>
              <div>
                <dt>{t.details.species}</dt>
                <dd>{species(data.species)}</dd>
              </div>
              {data.type && (
                <div>
                  <dt>{t.details.type}</dt>
                  <dd>{data.type}</dd>
                </div>
              )}
              <div>
                <dt>{t.details.gender}</dt>
                <dd>{gender(data.gender)}</dd>
              </div>
              <div>
                <dt>{t.details.origin}</dt>
                <dd>{place(data.origin.name)}</dd>
              </div>
              <div>
                <dt>{t.details.location}</dt>
                <dd>{place(data.location.name)}</dd>
              </div>
            </dl>
          </div>
          <section className={styles.related}>
            <h3>
              {t.details.episodes} <span className={styles.count}>{data.episode.length}</span>
            </h3>
            {episodes.isPending ? (
              <p className={styles.muted}>{t.api.loading}</p>
            ) : episodes.isError ? (
              <p className={styles.muted}>{t.api.error}</p>
            ) : (
              <ul className={styles.chips}>
                {episodes.data.map((episode) => (
                  <li key={episode.id}>
                    <Link to={`/episodes?id=${episode.id}`} title={episode.name}>
                      <strong>{episode.episode}</strong> {episode.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </article>
      )}
    </Modal>
  )
}
