// Textos da interface. O inglês tem o mesmo formato do português (o TypeScript acusa se faltar algum texto).

import type { CharacterGender, CharacterStatus } from '../api/types'
import type { Level } from '../game/engine'

const pt = {
  meta: { locale: 'pt-BR', label: 'Português', short: 'PT' },
  nav: { play: 'Jogar', characters: 'Personagens', episodes: 'Episódios', language: 'Idioma' },
  footer: {
    data: 'Dados da Rick and Morty API',
    madeBy: 'Feito por João Alves com o Claude',
  },
  levels: { easy: 'Fácil', medium: 'Médio', hard: 'Difícil' } satisfies Record<Level, string>,
  pairs: (n: number) => `${n} pares`,
  status: { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' } satisfies Record<
    CharacterStatus,
    string
  >,
  gender: {
    Male: 'Masculino',
    Female: 'Feminino',
    Genderless: 'Sem gênero',
    unknown: 'Desconhecido',
  } satisfies Record<CharacterGender, string>,
  species: {
    Human: 'Humano',
    Alien: 'Alienígena',
    Humanoid: 'Humanoide',
    Robot: 'Robô',
    Animal: 'Animal',
    'Mythological Creature': 'Criatura mitológica',
    Poopybutthole: 'Poopybutthole',
    Cronenberg: 'Cronenberg',
    Disease: 'Doença',
    unknown: 'Desconhecida',
  } as Record<string, string>,
  unknownPlace: 'Desconhecido',
  api: {
    loading: 'Abrindo o portal...',
    retrying: 'A API pediu uma pausa. Tentando de novo em instantes...',
    error:
      'Não consegui falar com a Rick and Morty API. Confira a internet ou espere alguns segundos.',
    retry: 'Tentar de novo',
    imageUnavailable: 'Imagem indisponível no momento',
  },
  home: {
    title: 'Jogo da memória',
    subtitle:
      'Ache os pares de personagens de Rick and Morty. A cada partida, personagens novos sorteados da API.',
    name: 'Seu nome',
    namePlaceholder: 'Como você quer aparecer nos recordes',
    nameHint: 'Pelo menos 3 letras.',
    level: 'Dificuldade',
    play: 'Jogar',
    records: 'Recordes',
    noRecords: 'Nenhum recorde ainda. Que tal ser o primeiro?',
    explore: 'Enquanto isso, conheça os personagens e os episódios.',
  },
  records: { player: 'Jogador', time: 'Tempo', moves: 'Jogadas', stars: 'Estrelas', date: 'Data' },
  game: {
    player: 'Jogador',
    moves: 'Jogadas',
    pairs: 'Pares',
    time: 'Tempo',
    restart: 'Recomeçar',
    quit: 'Sair',
    hidden: 'Carta virada',
    found: (name: string) => `${name} (par encontrado)`,
    classic: 'Jogar com os personagens clássicos',
    classicNote: 'Sem a API, só dá para jogar nos níveis fácil e médio.',
  },
  result: {
    title: (name: string) => `Parabéns, ${name}!`,
    summary: (seconds: string, moves: number) =>
      `Você concluiu em ${seconds} com ${moves} jogadas.`,
    newRecord: (position: number) =>
      position === 1
        ? 'Novo recorde! Melhor tempo do nível.'
        : `Entrou nos recordes em ${position}º lugar!`,
    characters: 'Personagens desta partida',
    again: 'Jogar de novo',
    changeLevel: 'Trocar a dificuldade',
  },
  characters: {
    title: 'Personagens',
    count: (n: number) => `${n} personagens encontrados`,
    search: 'Buscar pelo nome',
    allStatus: 'Todos os status',
    allGenders: 'Todos os gêneros',
    allSpecies: 'Todas as espécies',
    random: 'Personagem aleatório',
    clear: 'Limpar filtros',
    empty: 'Nenhum personagem encontrado com esses filtros.',
    page: (page: number, pages: number) => `Página ${page} de ${pages}`,
    previous: 'Anterior',
    next: 'Próxima',
  },
  details: {
    status: 'Status',
    species: 'Espécie',
    type: 'Tipo',
    gender: 'Gênero',
    origin: 'Origem',
    location: 'Última localização',
    episodes: 'Episódios',
    firstSeen: 'Primeira aparição',
    close: 'Fechar',
    notFound: 'Personagem não encontrado.',
  },
  episodes: {
    title: 'Episódios',
    subtitle: (n: number) => `${n} episódios, organizados por temporada.`,
    season: (n: number) => `Temporada ${n}`,
    aired: 'Exibido em',
    characters: (n: number) => `${n} personagens`,
    cast: 'Personagens do episódio',
    notFound: 'Episódio não encontrado.',
  },
  notFound: { title: 'Essa dimensão não existe', back: 'Voltar ao início' },
}

export type Messages = typeof pt

const en: Messages = {
  meta: { locale: 'en-US', label: 'English', short: 'EN' },
  nav: { play: 'Play', characters: 'Characters', episodes: 'Episodes', language: 'Language' },
  footer: { data: 'Data from the Rick and Morty API', madeBy: 'Made by João Alves with Claude' },
  levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
  pairs: (n) => `${n} pairs`,
  status: { Alive: 'Alive', Dead: 'Dead', unknown: 'Unknown' },
  gender: { Male: 'Male', Female: 'Female', Genderless: 'Genderless', unknown: 'Unknown' },
  species: {},
  unknownPlace: 'Unknown',
  api: {
    loading: 'Opening the portal...',
    retrying: 'The API asked for a break. Trying again in a moment...',
    error: "Couldn't reach the Rick and Morty API. Check your connection or wait a few seconds.",
    retry: 'Try again',
    imageUnavailable: 'Image unavailable right now',
  },
  home: {
    title: 'Memory game',
    subtitle:
      'Find the pairs of Rick and Morty characters. Every game draws new characters from the API.',
    name: 'Your name',
    namePlaceholder: 'How you want to appear in the records',
    nameHint: 'At least 3 letters.',
    level: 'Difficulty',
    play: 'Play',
    records: 'Records',
    noRecords: 'No records yet. Be the first!',
    explore: 'Meanwhile, meet the characters and the episodes.',
  },
  records: { player: 'Player', time: 'Time', moves: 'Moves', stars: 'Stars', date: 'Date' },
  game: {
    player: 'Player',
    moves: 'Moves',
    pairs: 'Pairs',
    time: 'Time',
    restart: 'Restart',
    quit: 'Quit',
    hidden: 'Face-down card',
    found: (name) => `${name} (pair found)`,
    classic: 'Play with the classic characters',
    classicNote: 'Without the API, only the easy and medium levels are available.',
  },
  result: {
    title: (name) => `Congratulations, ${name}!`,
    summary: (seconds, moves) => `You finished in ${seconds} with ${moves} moves.`,
    newRecord: (position) =>
      position === 1
        ? 'New record! Best time for this level.'
        : `You made the records in #${position}!`,
    characters: 'Characters in this game',
    again: 'Play again',
    changeLevel: 'Change difficulty',
  },
  characters: {
    title: 'Characters',
    count: (n) => `${n} characters found`,
    search: 'Search by name',
    allStatus: 'All statuses',
    allGenders: 'All genders',
    allSpecies: 'All species',
    random: 'Random character',
    clear: 'Clear filters',
    empty: 'No characters match these filters.',
    page: (page, pages) => `Page ${page} of ${pages}`,
    previous: 'Previous',
    next: 'Next',
  },
  details: {
    status: 'Status',
    species: 'Species',
    type: 'Type',
    gender: 'Gender',
    origin: 'Origin',
    location: 'Last known location',
    episodes: 'Episodes',
    firstSeen: 'First seen in',
    close: 'Close',
    notFound: 'Character not found.',
  },
  episodes: {
    title: 'Episodes',
    subtitle: (n) => `${n} episodes, grouped by season.`,
    season: (n) => `Season ${n}`,
    aired: 'Aired on',
    characters: (n) => `${n} characters`,
    cast: 'Characters in this episode',
    notFound: 'Episode not found.',
  },
  notFound: { title: "This dimension doesn't exist", back: 'Back to the start' },
}

export const MESSAGES = { pt, en }
export type Language = keyof typeof MESSAGES
export const LANGUAGES = Object.keys(MESSAGES) as Language[]
