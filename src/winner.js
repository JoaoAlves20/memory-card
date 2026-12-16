const message = document.querySelector(".message");
const seconds = document.querySelector(".seconds");
const foundSection = document.querySelector(".found");
const foundList = document.querySelector(".found_list");

const namePlayer = localStorage.getItem("player");
const timer = localStorage.getItem("timer");

message.textContent = `Parabéns, ${namePlayer}!`;
seconds.textContent = `Você concluiu em ${timer} segundos!`;

// Os 10 personagens da partida; os que vieram da API abrem na página de personagens.
try {
    const characters = JSON.parse(localStorage.getItem("lastGame")) || [];
    characters.forEach((character) => {
        const item = document.createElement("li");
        const link = document.createElement(Number.isInteger(character.id) ? "a" : "span");
        if (link.tagName === "A") link.href = `characters.html?id=${character.id}`;
        link.title = character.name;
        const image = document.createElement("img");
        image.src = character.image;
        image.alt = character.name;
        link.appendChild(image);
        item.appendChild(link);
        foundList.appendChild(item);
    });
    foundSection.hidden = characters.length === 0;
} catch {
    foundSection.hidden = true;
}

document.querySelector(".again").addEventListener("click", () => {
    window.location = "game.html";
});

document.querySelector(".index").addEventListener("click", () => {
    window.location = "../index.html";
});
