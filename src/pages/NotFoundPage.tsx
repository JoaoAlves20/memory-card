import { Link } from 'react-router-dom'
import brain from '../assets/images/brain.png'
import { useI18n } from '../i18n/useI18n'

export function NotFoundPage() {
  const { t } = useI18n()
  return (
    <div
      className="page"
      style={{ display: 'grid', justifyItems: 'center', gap: 20, textAlign: 'center' }}
    >
      <img src={brain} alt="" width={120} height={120} />
      <p className="display" style={{ fontSize: '2.4rem', color: 'var(--portal)' }}>
        404
      </p>
      <h1 className="page-title display">{t.notFound.title}</h1>
      <Link to="/" className="btn btn-primary">
        {t.notFound.back}
      </Link>
    </div>
  )
}
