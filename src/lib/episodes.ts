import type { Episode } from '../api/types'
import { parseEpisodeCode } from './format'

/** Agrupa os episódios por temporada ("S03E07" → temporada 3), em ordem. */
export function groupBySeason(episodes: readonly Episode[]): [season: number, Episode[]][] {
  const seasons = new Map<number, Episode[]>()
  for (const episode of episodes) {
    const { season } = parseEpisodeCode(episode.episode)
    seasons.set(season, [...(seasons.get(season) ?? []), episode])
  }
  return [...seasons.entries()].sort(([a], [b]) => a - b)
}
