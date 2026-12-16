const grid = document.querySelector(".characters_grid");
const message = document.querySelector(".characters_message");
const total = document.querySelector(".characters_total");
const form = document.querySelector(".filters");
const nameInput = document.querySelector(".filter_name");
const statusSelect = document.querySelector(".filter_status");
const genderSelect = document.querySelector(".filter_gender");
const speciesSelect = document.querySelector(".filter_species");
const randomButton = document.querySelector(".filter_random");
const prevButton = document.querySelector(".page_prev");
const nextButton = document.querySelector(".page_next");
const pageInfo = document.querySelector(".page_info");
const dialog = document.querySelector(".details");
const dialogBody = document.querySelector(".details_body");

const state = { page: 1, pages: 1 };
let request = 0;
let debounce = null;

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

// A API usa "unknown" quando não sabe o lugar.
const place = (name) => (name === "unknown" ? "Desconhecido" : name);

function statusBadge(status) {
    const badge = element("span", `badge badge--${status.toLowerCase()}`, translate(STATUS_PT, status));
    return badge;
}

function filters() {
    return {
        name: nameInput.value.trim(),
        status: statusSelect.value,
        gender: genderSelect.value,
        species: speciesSelect.value,
    };
}

function showMessage(text) {
    message.hidden = !text;
    message.textContent = text || "";
}

function characterCard(character) {
    const item = element("li");
    const button = element("button", "character");
    button.type = "button";
    button.addEventListener("click", () => openDetails(character.id));

    const image = element("img");
    image.src = character.image;
    image.alt = character.name;
    image.loading = "lazy";

    const info = element("div", "character_info");
    info.append(
        element("h2", "character_name", character.name),
        statusBadge(character.status),
        element("p", "character_meta", `${translate(SPECIES_PT, character.species)} · ${translate(GENDER_PT, character.gender)}`),
        element("p", "character_place", `📍 ${place(character.location.name)}`)
    );

    button.append(image, info);
    item.appendChild(button);
    return item;
}

async function loadPage() {
    const current = ++request;
    showMessage("Carregando personagens...");
    grid.setAttribute("aria-busy", "true");
    try {
        const data = await searchCharacters(state.page, filters(), () => {
            if (current === request) showMessage("A API pediu uma pausa. Tentando de novo em instantes...");
        });
        if (current !== request) return; // chegou depois de uma busca mais nova
        state.pages = data.info.pages || 1;
        grid.replaceChildren(...data.results.map(characterCard));
        total.textContent = data.info.count
            ? `${data.info.count} personagens encontrados, direto da Rick and Morty API.`
            : "Direto da Rick and Morty API.";
        showMessage(data.results.length ? "" : "Nenhum personagem encontrado com esses filtros.");
    } catch (error) {
        console.error(error);
        if (current !== request) return;
        grid.replaceChildren();
        showMessage("Não consegui falar com a API do Rick and Morty. Ela limita pedidos seguidos: espere alguns segundos e tente de novo.");
    } finally {
        if (current === request) {
            grid.removeAttribute("aria-busy");
            pageInfo.textContent = `Página ${state.page} de ${state.pages}`;
            prevButton.disabled = state.page <= 1;
            nextButton.disabled = state.page >= state.pages;
        }
    }
}

function detailRow(label, value) {
    const row = element("div", "details_row");
    row.append(element("dt", "", label), element("dd", "", value || "—"));
    return row;
}

async function openDetails(id) {
    dialogBody.replaceChildren(element("p", "details_loading", "Abrindo o portal..."));
    dialog.showModal();
    try {
        const character = await getCharacter(id, () =>
            dialogBody.replaceChildren(element("p", "details_loading", "A API pediu uma pausa. Tentando de novo..."))
        );
        const firstEpisode = character.episode.length ? await getEpisode(character.episode[0]) : null;

        const image = element("img", "details_image");
        image.src = character.image;
        image.alt = character.name;

        const list = element("dl", "details_list");
        list.append(
            detailRow("Status", translate(STATUS_PT, character.status)),
            detailRow("Espécie", translate(SPECIES_PT, character.species)),
            detailRow("Tipo", character.type),
            detailRow("Gênero", translate(GENDER_PT, character.gender)),
            detailRow("Origem", place(character.origin.name)),
            detailRow("Última localização", place(character.location.name)),
            detailRow("Episódios", String(character.episode.length)),
            detailRow("Primeira aparição", firstEpisode ? `${firstEpisode.episode} · ${firstEpisode.name}` : "")
        );

        const header = element("div", "details_header");
        header.append(element("h2", "", character.name), statusBadge(character.status));

        const text = element("div", "details_text");
        text.append(header, list);
        dialogBody.replaceChildren(image, text);
    } catch (error) {
        console.error(error);
        dialogBody.replaceChildren(element("p", "details_loading", "Não consegui carregar esse personagem."));
    }
}

function search() {
    state.page = 1;
    loadPage();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    search();
});
nameInput.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(search, 350);
});
[statusSelect, genderSelect, speciesSelect].forEach((select) => select.addEventListener("change", search));

prevButton.addEventListener("click", () => {
    state.page -= 1;
    loadPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
});
nextButton.addEventListener("click", () => {
    state.page += 1;
    loadPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

randomButton.addEventListener("click", async () => {
    try {
        const count = await getCharacterCount();
        openDetails(Math.floor(Math.random() * count) + 1);
    } catch (error) {
        console.error(error);
        showMessage("Não consegui falar com a API do Rick and Morty. Ela limita pedidos seguidos: espere alguns segundos e tente de novo.");
    }
});

document.querySelector(".details_close").addEventListener("click", () => dialog.close());
// Clicar fora do conteúdo fecha o detalhe.
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});

// Vindo da tela de vitória: abre direto o personagem (?id=123).
const linkedId = Number(new URLSearchParams(window.location.search).get("id"));
if (linkedId > 0) openDetails(linkedId);

loadPage();
