import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getCharactersByIds, idFromUrl } from '../api/rickAndMorty'
import type { Episode } from '../api/types'
import { useI18n } from '../i18n/useI18n'
import { Modal } from './Modal'
import styles from './Details.module.css'
import { CharacterImage } from './CharacterImage'

/** Um episódio e o elenco dele (cada personagem leva à página de personagens). */
export function EpisodeDetails({ episode, onClose }: { episode: Episode; onClose: () => void }) {
  const { t, date } = useI18n()
  const ids = episode.characters.map(idFromUrl)
  const cast = useQuery({
    queryKey: ['characters', 'byIds', ids],
    queryFn: ({ signal }) => getCharactersByIds(ids, signal),
  })

  return (
    <Modal label={episode.name} onClose={onClose}>
      <article className={styles.episode}>
        <p className={styles.code}>{episode.episode}</p>
        <h2 className={styles.title}>{episode.name}</h2>
        <p className={styles.muted}>
          {t.episodes.aired} {date(episode.air_date)} · {t.episodes.characters(ids.length)}
        </p>
        <h3>{t.episodes.cast}</h3>
        {cast.isPending ? (
          <p className={styles.muted}>{cast.failureCount > 0 ? t.api.retrying : t.api.loading}</p>
        ) : cast.isError ? (
          <p className={styles.muted}>{t.api.error}</p>
        ) : (
          <ul className={styles.cast}>
            {cast.data.map((character) => (
              <li key={character.id}>
                <Link to={`/characters?id=${character.id}`}>
                  <CharacterImage
                    className={styles.avatar}
                    src={character.image}
                    name={character.name}
                    loading="lazy"
                    width={72}
                    height={72}
                  />
                  <span>{character.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </article>
    </Modal>
  )
}
