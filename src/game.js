const grid = document.querySelector(".grid");
const spanPlayer = document.querySelector(".player");
const timer = document.querySelector(".timer");
const pairsLabel = document.querySelector(".pairs");
const statusBox = document.querySelector(".status");
const statusText = document.querySelector(".status_text");
const retryButton = document.querySelector(".status_retry");
const classicButton = document.querySelector(".status_classic");

const PAIRS = 10;

// Usados só se a API estiver fora do ar (o jogador escolhe).
const CLASSIC_CHARACTERS = [
    ["beth", "Beth Smith"], ["jerry", "Jerry Smith"], ["jessica", "Jessica"], ["morty", "Morty Smith"],
    ["pessoa-passaro", "Birdperson"], ["pickle-rick", "Pickle Rick"], ["rick", "Rick Sanchez"],
    ["summer", "Summer Smith"], ["meeseeks", "Mr. Meeseeks"], ["scroopy", "Scroopy Noopers"],
].map(([file, name]) => ({ id: file, name, image: `../images/${file}.png` }));

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let foundPairs = 0;
let characters = [];
let loop = null;

function createElement(tag, className) {
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

function showStatus(text, { error = false } = {}) {
    statusBox.hidden = false;
    statusBox.classList.toggle("status--error", error);
    statusText.textContent = text;
    retryButton.hidden = !error;
    classicButton.hidden = !error;
}

function finishGame() {
    clearInterval(loop);
    localStorage.setItem("timer", timer.textContent);
    localStorage.setItem(
        "lastGame",
        JSON.stringify(characters.map(({ id, name, image }) => ({ id, name, image })))
    );
    setTimeout(() => {
        window.location = "winner.html";
    }, 700);
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function checkCards() {
    const isPair = firstCard.dataset.character === secondCard.dataset.character;

    if (isPair) {
        firstCard.classList.add("found");
        secondCard.classList.add("found");
        foundPairs += 1;
        pairsLabel.textContent = `${foundPairs}/${PAIRS}`;
        resetTurn();
        if (foundPairs === PAIRS) finishGame();
        return;
    }

    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove("revel-card");
        secondCard.classList.remove("revel-card");
        resetTurn();
    }, 800);
}

function revelCard(event) {
    const card = event.currentTarget;
    if (lockBoard || card === firstCard || card.classList.contains("revel-card")) return;

    card.classList.add("revel-card");
    if (!firstCard) {
        firstCard = card;
        return;
    }
    secondCard = card;
    checkCards();
}

function createCard(character) {
    const card = createElement("button", "card");
    card.type = "button";
    card.dataset.character = character.id;
    card.setAttribute("aria-label", "Carta virada");

    const front = createElement("div", "face front");
    front.style.backgroundImage = `url("${character.image}")`;
    const name = createElement("span", "card_name");
    name.textContent = character.name;
    front.appendChild(name);

    const back = createElement("div", "face back");

    card.append(front, back);
    card.addEventListener("click", revelCard);
    return card;
}

function shuffle(items) {
    const list = [...items];
    for (let i = list.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
}

function startGame(selected) {
    characters = selected;
    foundPairs = 0;
    pairsLabel.textContent = `0/${PAIRS}`;
    grid.replaceChildren(...shuffle([...selected, ...selected]).map(createCard));
    statusBox.hidden = true;
    timer.textContent = "0";
    clearInterval(loop);
    loop = setInterval(() => {
        timer.textContent = Number(timer.textContent) + 1;
    }, 1000);
}

async function loadGame() {
    showStatus("Abrindo o portal e sorteando personagens...");
    try {
        const selected = await getRandomCharacters(PAIRS, () =>
            showStatus("A API pediu uma pausa. Tentando de novo em instantes...")
        );
        await preloadImages(selected.map((character) => character.image));
        startGame(selected);
    } catch (error) {
        console.error(error);
        showStatus("Não consegui falar com a API do Rick and Morty. Confira a internet ou espere alguns segundos e tente de novo.", {
            error: true,
        });
    }
}

retryButton.addEventListener("click", loadGame);
classicButton.addEventListener("click", () => startGame(CLASSIC_CHARACTERS));

window.addEventListener("load", () => {
    const player = localStorage.getItem("player");
    if (!player) {
        window.location = "../index.html";
        return;
    }
    spanPlayer.textContent = player;
    loadGame();
});
