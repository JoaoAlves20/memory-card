import { NavLink, Outlet } from 'react-router-dom'
import brain from '../assets/images/brain.png'
import { LANGUAGES, MESSAGES } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'
import styles from './Layout.module.css'

export function Layout() {
  const { t, language, setLanguage } = useI18n()
  const link = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.bar}>
          <NavLink to="/" className={styles.brand}>
            <img src={brain} alt="" width={36} height={36} />
            <span className="display">Memory Card</span>
          </NavLink>
          <nav className={styles.nav} aria-label="Principal">
            <NavLink to="/" end className={link}>
              {t.nav.play}
            </NavLink>
            <NavLink to="/characters" className={link}>
              {t.nav.characters}
            </NavLink>
            <NavLink to="/episodes" className={link}>
              {t.nav.episodes}
            </NavLink>
          </nav>
          <fieldset className={styles.languages}>
            <legend className="visually-hidden">{t.nav.language}</legend>
            {LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                className={code === language ? styles.languageActive : styles.language}
                aria-pressed={code === language}
                title={MESSAGES[code].meta.label}
                onClick={() => setLanguage(code)}
              >
                {MESSAGES[code].meta.short}
              </button>
            ))}
          </fieldset>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <a href="https://rickandmortyapi.com" target="_blank" rel="noreferrer">
          {t.footer.data}
        </a>
        <span aria-hidden="true">·</span>
        <a href="https://github.com/JoaoAlves20/memory-card" target="_blank" rel="noreferrer">
          {t.footer.madeBy}
        </a>
      </footer>
    </div>
  )
}
