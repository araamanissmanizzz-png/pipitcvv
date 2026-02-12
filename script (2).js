/* Sakura anime premium */

const sakuraSymbols = ["🌸","🌺","💮"];

function createSakura() {
const sakura = document.createElement("div");
sakura.className = "sakura";
sakura.innerHTML = sakuraSymbols[Math.floor(Math.random()*sakuraSymbols.length)];

sakura.style.left = Math.random() * 100 + "vw";
sakura.style.fontSize = (Math.random()*12 + 12) + "px";
sakura.style.animationDuration = (Math.random()*4 + 4) + "s";

document.body.appendChild(sakura);

/* sparkle effect */

const sparkle = document.createElement("div");
sparkle.className = "sparkle";
sparkle.innerHTML = "✨";
sparkle.style.left = sakura.style.left;
sparkle.style.top = Math.random() * 100 + "vh";

document.body.appendChild(sparkle);

setTimeout(() => {
sakura.remove();
sparkle.remove();
}, 8000);
}

setInterval(createSakura, 250);
