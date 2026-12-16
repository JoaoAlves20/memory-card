import type { GameRecord } from '../game/records'
import { useI18n } from '../i18n/useI18n'
import { formatTime } from '../lib/format'
import { Stars } from './Stars'
import styles from './RecordsTable.module.css'

export function RecordsTable({ records, caption }: { records: GameRecord[]; caption: string }) {
  const { t, date } = useI18n()
  if (!records.length) return <p className={styles.empty}>{t.home.noRecords}</p>
  return (
    <table className={styles.table}>
      <caption className="visually-hidden">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">{t.records.player}</th>
          <th scope="col">{t.records.time}</th>
          <th scope="col">{t.records.moves}</th>
          <th scope="col">{t.records.stars}</th>
          <th scope="col" className={styles.date}>
            {t.records.date}
          </th>
        </tr>
      </thead>
      <tbody>
        {records.map((record, index) => (
          <tr key={`${record.date}-${index}`}>
            <td>{index + 1}</td>
            <td className={styles.player}>{record.player}</td>
            <td>{formatTime(record.seconds)}</td>
            <td>{record.moves}</td>
            <td>
              <Stars value={record.stars} label={t.records.stars} />
            </td>
            <td className={styles.date}>{date(record.date)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
