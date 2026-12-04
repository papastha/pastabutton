intro.onclick = () => intro.classList.add("hide");

const PRICE = 10;
let coins = Number(localStorage.getItem("coins") ?? 30);

const coinsEl = document.getElementById("coins");
const wallet = document.getElementById("wallet");
const button = document.getElementById("button");
const toast = document.getElementById("toast");

const prizes = [
    { name: "naruto", rarity: "common" }
];

function render() {
    coinsEl.textContent = coins;
    localStorage.setItem("coins", coins);
}