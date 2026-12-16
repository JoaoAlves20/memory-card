import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readJson, writeJson } from '../game/storage'
import { I18nContext } from './context'
import { LANGUAGES, MESSAGES, type Language } from './messages'

const LANGUAGE_KEY = 'memory-card:language'

function initialLanguage(): Language {
  const saved = readJson<string>(LANGUAGE_KEY, '')
  if ((LANGUAGES as string[]).includes(saved)) return saved as Language
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    writeJson(LANGUAGE_KEY, next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = MESSAGES[language].meta.locale
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, t: MESSAGES[language] }),
    [language, setLanguage],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
