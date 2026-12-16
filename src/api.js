// Acesso à Rick and Morty API (https://rickandmortyapi.com), usado pelo jogo e pela página de personagens.
// Script comum (sem módulos) para o projeto continuar abrindo direto pelo navegador, sem servidor.

const API_URL = "https://rickandmortyapi.com/api";
const RECENT_KEY = "recentCharacters";
// Quantos personagens das últimas partidas ficam de fora do sorteio (3 partidas de 10).
const RECENT_LIMIT = 30;

const STATUS_PT = { Alive: "Vivo", Dead: "Morto", unknown: "Desconhecido" };
const GENDER_PT = { Male: "Masculino", Female: "Feminino", Genderless: "Sem gênero", unknown: "Desconhecido" };
const SPECIES_PT = {
    Human: "Humano",
    Alien: "Alienígena",
    Humanoid: "Humanoide",
    Robot: "Robô",
    Animal: "Animal",
    "Mythological Creature": "Criatura mitológica",
    Poopybutthole: "Poopybutthole",
    Cronenberg: "Cronenberg",
    Disease: "Doença",
    unknown: "Desconhecida",
};

const translate = (map, value) => map[value] || value || "Desconhecido";

// Respostas já recebidas nesta aba: voltar uma página ou reabrir um personagem não pede de novo à API.
const responseCache = new Map();
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A API limita pedidos seguidos: depois de muitas fotos carregadas de uma vez, ela recusa pedidos novos por uns
// 10 segundos (responde 429, que o navegador vê como erro de rede). Por isso cada pedido é tentado até 5 vezes,
// esperando um pouco mais a cada vez (~15 s no total). `onRetry` avisa a tela enquanto espera.
const RETRY_WAITS = [1500, 3000, 4500, 6000];

async function fetchJson(url, onRetry) {
    if (responseCache.has(url)) return responseCache.get(url);
    let lastError;
    for (let attempt = 0; attempt <= RETRY_WAITS.length; attempt += 1) {
        try {
            const response = await fetch(url);
            if (response.status === 404) return null; // a API responde 404 quando a busca não encontra nada
            if (!response.ok) throw new Error(`A API respondeu ${response.status}`);
            const data = await response.json();
            responseCache.set(url, data);
            return data;
        } catch (error) {
            lastError = error;
            if (attempt < RETRY_WAITS.length) {
                if (onRetry) onRetry();
                await wait(RETRY_WAITS[attempt]);
            }
        }
    }
    throw lastError;
}

async function getCharacterCount() {
    const cached = Number(sessionStorage.getItem("characterCount"));
    if (cached > 0) return cached;
    const data = await fetchJson(`${API_URL}/character`);
    sessionStorage.setItem("characterCount", data.info.count);
    return data.info.count;
}

function getRecentIds() {
    try {
        return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
    } catch {
        return [];
    }
}

function rememberIds(ids) {
    const recent = [...ids, ...getRecentIds()].slice(0, RECENT_LIMIT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}

// Sorteia `amount` IDs diferentes entre 1 e `total`, evitando os que estão em `exclude`.
function pickRandomIds(total, amount, exclude = []) {
    const blocked = new Set(exclude.length < total - amount ? exclude : []);
    const ids = new Set();
    while (ids.size < amount) {
        const id = Math.floor(Math.random() * total) + 1;
        if (!blocked.has(id)) ids.add(id);
    }
    return [...ids];
}

// Personagens aleatórios, sem repetir entre si nem com as últimas partidas.
async function getRandomCharacters(amount, onRetry) {
    const total = await getCharacterCount();
    const ids = pickRandomIds(total, amount, getRecentIds());
    const data = await fetchJson(`${API_URL}/character/${ids.join(",")}`, onRetry);
    const characters = Array.isArray(data) ? data : [data];
    rememberIds(characters.map((character) => character.id));
    return characters;
}

// Busca paginada com filtros (name, status, gender, species), como a API aceita.
async function searchCharacters(page, filters = {}, onRetry) {
    const params = new URLSearchParams({ page });
    Object.entries(filters).forEach(([key, value]) => {
        if (value) params.set(key, value);
    });
    const data = await fetchJson(`${API_URL}/character/?${params}`, onRetry);
    return data || { info: { count: 0, pages: 0 }, results: [] };
}

function getCharacter(id, onRetry) {
    return fetchJson(`${API_URL}/character/${id}`, onRetry);
}

function getEpisode(url) {
    return fetchJson(url);
}

// Baixa as imagens antes de mostrar as cartas, para nenhuma virar em branco.
function preloadImages(urls) {
    return Promise.all(
        urls.map(
            (url) =>
                new Promise((resolve) => {
                    const image = new Image();
                    image.onload = image.onerror = resolve;
                    image.src = url;
                })
        )
    );
}
