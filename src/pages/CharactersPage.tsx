import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getCharacterCount, searchCharacters } from '../api/rickAndMorty'
import type { CharacterFilters } from '../api/types'
import { ApiState } from '../components/ApiState'
import { CharacterCard } from '../components/CharacterCard'
import { CharacterDetails } from '../components/CharacterDetails'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { MESSAGES } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'
import styles from './CharactersPage.module.css'

const STATUSES = ['Alive', 'Dead', 'unknown'] as const
const GENDERS = ['Female', 'Male', 'Genderless', 'unknown'] as const
const SPECIES = Object.keys(MESSAGES.pt.species)

type Changes = Partial<
  Record<'name' | 'status' | 'gender' | 'species' | 'page' | 'id', string | null>
>

export function CharactersPage() {
  const { t, status: statusLabel, gender: genderLabel, species: speciesLabel } = useI18n()
  const [params, setParams] = useSearchParams()
  const filters: CharacterFilters = {
    name: params.get('name') ?? '',
    status: params.get('status') ?? '',
    gender: params.get('gender') ?? '',
    species: params.get('species') ?? '',
    page: Math.max(1, Number(params.get('page')) || 1),
  }
  const detailsId = Number(params.get('id')) || null

  /** Muda só os filtros informados e mantém o resto do endereço (null apaga o filtro). */
  const update = (changes: Changes, replace = false) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value)
          else next.delete(key)
        }
        return next
      },
      { replace },
    )

  // A busca por nome vai para o endereço só quando a pessoa para de digitar.
  const [search, setSearch] = useState(filters.name ?? '')
  const debounced = useDebouncedValue(search.trim())
  const lastDebounced = useRef(debounced)
  useEffect(() => {
    if (debounced === lastDebounced.current) return
    lastDebounced.current = debounced
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (debounced) next.set('name', debounced)
        else next.delete('name')
        next.delete('page')
        return next
      },
      { replace: true },
    )
  }, [debounced, setParams])

  const results = useQuery({
    queryKey: ['characters', 'search', filters],
    queryFn: ({ signal }) => searchCharacters(filters, signal),
    placeholderData: keepPreviousData,
  })
  const count = useQuery({
    queryKey: ['characters', 'count'],
    queryFn: ({ signal }) => getCharacterCount(signal),
    staleTime: Infinity,
  })

  const hasFilters = Boolean(filters.name || filters.status || filters.gender || filters.species)
  const pages = results.data?.info.pages ?? 0
  const goToPage = (page: number) => {
    update({ page: page > 1 ? String(page) : null })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page">
      <header className={styles.header}>
        <div>
          <h1 className="display page-title">{t.characters.title}</h1>
          {results.data && (
            <p className="page-subtitle" aria-live="polite">
              {t.characters.count(results.data.info.count)}
            </p>
          )}
        </div>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!count.data}
          onClick={() =>
            count.data && update({ id: String(Math.floor(Math.random() * count.data) + 1) })
          }
        >
          🎲 {t.characters.random}
        </button>
      </header>

      <search className={`panel ${styles.filters}`}>
        <label className={`field ${styles.search}`}>
          <span className="field-label">{t.characters.search}</span>
          <input
            className="input"
            type="search"
            value={search}
            placeholder="Rick, Morty, Squanchy..."
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="field">
          <span className="field-label">{t.details.status}</span>
          <select
            className="select"
            value={filters.status}
            onChange={(event) => update({ status: event.target.value, page: null })}
          >
            <option value="">{t.characters.allStatus}</option>
            {STATUSES.map((value) => (
              <option key={value} value={value}>
                {statusLabel(value)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">{t.details.gender}</span>
          <select
            className="select"
            value={filters.gender}
            onChange={(event) => update({ gender: event.target.value, page: null })}
          >
            <option value="">{t.characters.allGenders}</option>
            {GENDERS.map((value) => (
              <option key={value} value={value}>
                {genderLabel(value)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">{t.details.species}</span>
          <select
            className="select"
            value={filters.species}
            onChange={(event) => update({ species: event.target.value, page: null })}
          >
            <option value="">{t.characters.allSpecies}</option>
            {SPECIES.map((value) => (
              <option key={value} value={value}>
                {speciesLabel(value)}
              </option>
            ))}
          </select>
        </label>
        {hasFilters && (
          <button
            type="button"
            className={`btn btn-ghost ${styles.clear}`}
            onClick={() => {
              setSearch('')
              lastDebounced.current = ''
              update({ name: null, status: null, gender: null, species: null, page: null })
            }}
          >
            {t.characters.clear}
          </button>
        )}
      </search>

      {results.isPending || (results.isError && !results.data) ? (
        <ApiState
          retrying={results.failureCount > 0}
          error={results.isError}
          onRetry={() => void results.refetch()}
        />
      ) : results.isError || (results.isFetching && results.failureCount > 0) ? (
        <ApiState
          retrying={results.failureCount > 0}
          error={results.isError}
          onRetry={() => void results.refetch()}
        />
      ) : results.data.results.length === 0 ? (
        <p className={styles.empty}>{t.characters.empty}</p>
      ) : (
        <>
          <ul className={styles.grid} aria-busy={results.isFetching}>
            {results.data.results.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onOpen={() => update({ id: String(character.id) })}
              />
            ))}
          </ul>
          {pages > 1 && (
            <nav
              className={styles.pagination}
              aria-label={t.characters.page(filters.page ?? 1, pages)}
            >
              <button
                type="button"
                className="btn"
                disabled={(filters.page ?? 1) <= 1}
                onClick={() => goToPage((filters.page ?? 1) - 1)}
              >
                ← {t.characters.previous}
              </button>
              <span>{t.characters.page(filters.page ?? 1, pages)}</span>
              <button
                type="button"
                className="btn"
                disabled={(filters.page ?? 1) >= pages}
                onClick={() => goToPage((filters.page ?? 1) + 1)}
              >
                {t.characters.next} →
              </button>
            </nav>
          )}
        </>
      )}

      {detailsId && (
        <CharacterDetails key={detailsId} id={detailsId} onClose={() => update({ id: null })} />
      )}
    </div>
  )
}
