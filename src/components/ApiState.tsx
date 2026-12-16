import { useI18n } from '../i18n/useI18n'
import styles from './ApiState.module.css'

interface ApiStateProps {
  /** A consulta já falhou pelo menos uma vez e está tentando de novo. */
  retrying?: boolean
  error?: boolean
  onRetry?: () => void
  children?: React.ReactNode
}

/** Carregando, esperando a API liberar ou com erro (e o botão de tentar de novo). */
export function ApiState({ retrying, error, onRetry, children }: ApiStateProps) {
  const { t } = useI18n()
  if (error) {
    return (
      <div className={`${styles.box} ${styles.error}`} role="alert">
        <p>{t.api.error}</p>
        <div className={styles.actions}>
          {onRetry && (
            <button type="button" className="btn btn-primary" onClick={onRetry}>
              {t.api.retry}
            </button>
          )}
          {children}
        </div>
      </div>
    )
  }
  return (
    <div className={styles.box} aria-live="polite">
      <span className={styles.portal} aria-hidden="true" />
      <p>{retrying ? t.api.retrying : t.api.loading}</p>
    </div>
  )
}
