import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import { RecordsTable } from '../components/RecordsTable'
import { LEVELS, type Level } from '../game/engine'
import { loadRecords } from '../game/records'
import { loadPlayer, savePlayer } from '../game/storage'
import { useI18n } from '../i18n/useI18n'
import styles from './HomePage.module.css'

const MIN_NAME = 3
const LEVEL_KEYS = Object.keys(LEVELS) as Level[]

export function HomePage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [name, setName] = useState(loadPlayer)
  const [level, setLevel] = useState<Level>('easy')
  const [touched, setTouched] = useState(false)
  const valid = name.trim().length >= MIN_NAME

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setTouched(true)
    if (!valid) return
    savePlayer(name)
    navigate(`/game?level=${level}`)
  }

  return (
    <div className={`page ${styles.home}`}>
      <section className={styles.hero}>
        <img className={styles.logo} src={logo} alt="Rick and Morty" width={420} height={160} />
        <h1 className="display page-title">{t.home.title}</h1>
        <p className="page-subtitle">{t.home.subtitle}</p>
      </section>

      <div className={styles.columns}>
        <form className={`panel ${styles.form}`} onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="player-name">
              {t.home.name}
            </label>
            <input
              id="player-name"
              className="input"
              value={name}
              maxLength={20}
              autoComplete="name"
              placeholder={t.home.namePlaceholder}
              aria-invalid={touched && !valid}
              aria-describedby="name-hint"
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setTouched(true)}
            />
            <span id="name-hint" className={touched && !valid ? styles.hintError : styles.hint}>
              {t.home.nameHint}
            </span>
          </div>

          <fieldset className={styles.levels}>
            <legend className="field-label">{t.home.level}</legend>
            {LEVEL_KEYS.map((key) => (
              <label key={key} className={styles.level}>
                <input
                  type="radio"
                  name="level"
                  value={key}
                  checked={level === key}
                  onChange={() => setLevel(key)}
                />
                <span>
                  <strong>{t.levels[key]}</strong>
                  <small>{t.pairs(LEVELS[key].pairs)}</small>
                </span>
              </label>
            ))}
          </fieldset>

          <button type="submit" className="btn btn-primary">
            {t.home.play}
          </button>
        </form>

        <section className={`panel ${styles.records}`} aria-labelledby="records-title">
          <h2 id="records-title" className={styles.recordsTitle}>
            {t.home.records} · {t.levels[level]}
          </h2>
          <RecordsTable
            records={loadRecords(level)}
            caption={`${t.home.records} · ${t.levels[level]}`}
          />
          <p className={styles.explore}>
            {t.home.explore} <Link to="/characters">{t.nav.characters}</Link> ·{' '}
            <Link to="/episodes">{t.nav.episodes}</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
