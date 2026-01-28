const arena = document.getElementById("arena");
const livesEl = document.getElementById("lives");
const scoreEl = document.getElementById("score");
const ruleEl = document.getElementById("rule");
const startBtn = document.getElementById("startBtn");

let lives = 3;
let score = 0;
let speed = 1200;
let gameInterval;
let ruleInterval;
let currentRule;

const rules = [
    {
        text: "CLICK RED ONLY",
        check: shape => shape.dataset.color === "red"
    },
    {
        text: "CLICK BLUE ONLY",
        check: shape => shape.dataset.color === "blue"
    },
    {
        text: "CLICK EVERYTHING EXCEPT GREEN",
        check: shape => shape.dataset.color !== "green"
    }
];

startBtn.onclick = startGame;

function startGame() {
    startBtn.style.display = "none";
    lives = 3;
    score = 0;
    speed = 1200;
    updateHUD();

    setRule();
    ruleInterval = setInterval(setRule, 4000);
    gameInterval = setInterval(spawnShape, speed);
}

function setRule() {
    currentRule = rules[Math.floor(Math.random() * rules.length)];
    ruleEl.textContent = "RULE: " + currentRule.text;
}

function spawnShape() {
    const shape = document.createElement("div");
    shape.classList.add("shape", "circle");

    const size = Math.random() * 40 + 30;
    const colors = ["red", "blue", "green"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    shape.style.width = size + "px";
    shape.style.height = size + "px";
    shape.style.background = color;
    shape.style.left = Math.random() * (window.innerWidth - size) + "px";
    shape.style.top = Math.random() * (window.innerHeight - size) + "px";

    shape.dataset.color = color;

    shape.onclick = () => handleClick(shape);
    arena.appendChild(shape);

    setTimeout(() => shape.remove(), speed);

    if (score % 10 === 0 && score !== 0) {
        speed = Math.max(400, speed - 100);
        clearInterval(gameInterval);
        gameInterval = setInterval(spawnShape, speed);
    }
}

function handleClick(shape) {
    if (currentRule.check(shape)) {
        score++;
    } else {
        lives--;
        flashScreen();
    }

    shape.remove();
    updateHUD();

    if (lives <= 0) endGame();
}

function updateHUD() {
    livesEl.textContent = lives;
    scoreEl.textContent = score;
}

function endGame() {
    clearInterval(gameInterval);
    clearInterval(ruleInterval);
    arena.innerHTML = "";
    ruleEl.textContent = "SYSTEM CRASH 💀 FINAL SCORE: " + score;
    startBtn.textContent = "RESTART";
    startBtn.style.display = "block";
}

function flashScreen() {
    document.body.style.background = "#300";
    setTimeout(() => document.body.style.background = "black", 100);
}
