// localStorage com tolerância a dado corrompido ou navegador sem armazenamento (modo privado etc.).

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Sem armazenamento, o jogo continua; só não guarda recordes e preferências.
  }
}

const PLAYER_KEY = 'memory-card:player'

export const loadPlayer = (): string => readJson<string>(PLAYER_KEY, '')
export const savePlayer = (name: string): void => writeJson(PLAYER_KEY, name.trim())
