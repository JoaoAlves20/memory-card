import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import { IMAGE_RETRY_DELAYS_MS, initials, retryUrl } from '../lib/images'
import styles from './CharacterImage.module.css'

interface CharacterImageProps {
  src: string
  /** Nome do personagem: vira as iniciais quando a foto não carrega. */
  name: string
  /** Texto alternativo; vazio quando o nome já aparece ao lado. */
  alt?: string
  className?: string
  loading?: 'lazy' | 'eager'
  width?: number
  height?: number
}

type Status = 'loading' | 'loaded' | 'retrying' | 'failed'

/** Foto de personagem com esqueleto enquanto carrega, novas tentativas e iniciais se ela não vier. */
export function CharacterImage({
  src,
  name,
  alt = '',
  className = '',
  loading,
  width,
  height,
}: CharacterImageProps) {
  const { t } = useI18n()
  const [state, setState] = useState({ src, attempt: 0, status: 'loading' as Status })
  // Outra foto (ex.: outro personagem no mesmo lugar): começa do zero.
  if (state.src !== src) setState({ src, attempt: 0, status: 'loading' })

  const { attempt, status } = state
  useEffect(() => {
    if (status !== 'retrying') return
    const timer = setTimeout(
      () =>
        setState((current) => ({ ...current, attempt: current.attempt + 1, status: 'loading' })),
      IMAGE_RETRY_DELAYS_MS[attempt],
    )
    return () => clearTimeout(timer)
  }, [status, attempt])

  const onError = () =>
    setState((current) => ({
      ...current,
      status: current.attempt < IMAGE_RETRY_DELAYS_MS.length ? 'retrying' : 'failed',
    }))

  const url = retryUrl(src, attempt)
  const failed = status === 'failed'

  return (
    <span className={`${styles.frame} ${className}`} data-status={status}>
      {status !== 'loaded' && (
        <span
          className={`${styles.placeholder} ${failed ? styles.failed : styles.pulse}`}
          title={failed ? t.api.imageUnavailable : undefined}
          aria-hidden="true"
        >
          {failed && <span className={styles.initials}>{initials(name)}</span>}
        </span>
      )}
      {failed
        ? alt && <span className="visually-hidden">{alt}</span>
        : status !== 'retrying' && (
            <img
              key={attempt}
              className={styles.image}
              src={url}
              alt={alt}
              loading={loading}
              width={width}
              height={height}
              draggable={false}
              onLoad={() => setState((current) => ({ ...current, status: 'loaded' }))}
              onError={onError}
            />
          )}
    </span>
  )
}
