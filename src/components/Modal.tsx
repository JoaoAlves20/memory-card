import { useEffect, useRef, type ReactNode } from 'react'
import { useI18n } from '../i18n/useI18n'
import styles from './Modal.module.css'

interface ModalProps {
  label: string
  onClose: () => void
  children: ReactNode
}

/** Janela modal nativa (<dialog>): Esc e clique fora fecham, e o foco fica preso dentro dela. */
export function Modal({ label, onClose, children }: ModalProps) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => dialog?.close()
  }, [])

  return (
    // Clique no fundo escuro fecha; pelo teclado, o Esc e o botão de fechar fazem o mesmo.
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={label}
      // Só avisa se o diálogo estiver mesmo fechado: no StrictMode o efeito monta, desmonta e monta de
      // novo, e o evento "close" da primeira desmontagem chega quando o diálogo já reabriu.
      onClose={() => {
        if (!ref.current?.open) onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <button type="button" className={styles.close} aria-label={t.details.close} onClick={onClose}>
        ×
      </button>
      {children}
    </dialog>
  )
}
