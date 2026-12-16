import type { CharacterStatus } from '../api/types'
import { useI18n } from '../i18n/useI18n'

export function StatusBadge({ status }: { status: CharacterStatus }) {
  const { status: label } = useI18n()
  return <span className={`badge badge-${status.toLowerCase()}`}>{label(status)}</span>
}
