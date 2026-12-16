/** Segundos como "m:ss" (ou "h:mm:ss" a partir de uma hora). */
export function formatTime(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = String(seconds % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

/** "S01E07" → { season: 1, number: 7 }. */
export function parseEpisodeCode(code: string): { season: number; number: number } {
  const match = /^S(\d+)E(\d+)$/i.exec(code)
  return { season: Number(match?.[1] ?? 0), number: Number(match?.[2] ?? 0) }
}
