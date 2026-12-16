import styles from './Stars.module.css'

export function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className={styles.stars}>
      <span className="visually-hidden">{`${label}: ${value}/3`}</span>
      {[1, 2, 3].map((star) => (
        <span key={star} className={star <= value ? styles.on : styles.off} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  )
}
