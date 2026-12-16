import { describe, expect, it } from 'vitest'
import { groupBySeason } from './episodes'
import { formatTime, parseEpisodeCode } from './format'
import { makeEpisode } from '../test/render'

describe('formatTime', () => {
  it.each([
    [0, '0:00'],
    [7, '0:07'],
    [75, '1:15'],
    [3725, '1:02:05'],
  ])('%i s = %s', (seconds, text) => {
    expect(formatTime(seconds)).toBe(text)
  })
})

describe('parseEpisodeCode', () => {
  it('lê temporada e número', () => {
    expect(parseEpisodeCode('S03E07')).toEqual({ season: 3, number: 7 })
  })
})

describe('groupBySeason', () => {
  it('agrupa em ordem de temporada', () => {
    const groups = groupBySeason([
      makeEpisode(12, 'S02E01'),
      makeEpisode(1, 'S01E01'),
      makeEpisode(2, 'S01E02'),
    ])
    expect(groups.map(([season, list]) => [season, list.map((episode) => episode.id)])).toEqual([
      [1, [1, 2]],
      [2, [12]],
    ])
  })
})
