
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const levelText = document.getElementById("level");
const phaseText = document.getElementById("phase");
const movesText = document.getElementById("moves");
const message = document.getElementById("message");
const progressText = document.getElementById("progress");
const statusText = document.getElementById("status");

const seedTypes = [
    { name: "Sunflower", emoji: "🌻", soil: "Rich" },
    { name: "Lavender", emoji: "💜", soil: "Dry" },
    { name: "Water Lily", emoji: "🪷", soil: "Wet" }
];

const soilTypes = [
    { name: "Rich", emoji: "🌱", color: "#80603d" },
    { name: "Dry", emoji: "🏜️", color: "#c4a16a" },
    { name: "Wet", emoji: "💧", color: "#557f91" }
];

const levelNames = [
    "Seed Room",
    "Root Garden",
    "Floating Nursery",
    "Shifting Fields",
    "Root Maze",
    "Crystal Greenhouse",
    "Forgotten Library",
    "Underground Garden",
    "Living Ecosystem",
    "Eternal Seed Vault"
];

let level = 1;
let phase = 1;
let moves = 12;
let score = 0;
let selectedSeed = 0;
let anchoredSeed = null;
let anchoredPosition = null;
let shifted = false;
let matched = [false, false, false];
let soilOrder = [0, 1, 2];
let seedOrder = [0, 1, 2];
let gameOver = false;
let completed = false;

function phaseMoves() {
    return Math.max(5, 13 - level + (phase === 1 ? 1 : 0));
}

function startPhase() {
    moves = phaseMoves();
    score = 0;
    selectedSeed = 0;
    anchoredSeed = null;
    anchoredPosition = null;
    shifted = false;
    matched = [false, false, false];
    soilOrder = [0, 1, 2];
    seedOrder = [0, 1, 2];
    gameOver = false;
    completed = false;

    updateHUD();
    message.textContent =
        "Match all three seeds with their correct soil conditions. Select a seed to begin!";
    drawGame();
}

function updateHUD() {
    levelText.textContent = `Level ${level}: ${levelNames[level - 1]}`;
    phaseText.textContent = `Phase ${phase} / 3`;
    movesText.textContent = `Moves: ${moves}`;
    progressText.textContent = `Collection: ${score} / 3`;
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Garden background
    ctx.fillStyle = "#b9c995";
    ctx.fillRect(0, 0, 700, 420);

    ctx.fillStyle = "#71925b";
    ctx.fillRect(0, 0, 700, 55);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 21px Arial";
    ctx.fillText("SEED LIBRARY", 255, 35);

    // Decorative garden ground
    ctx.fillStyle = "#8da96c";
    ctx.fillRect(0, 365, 700, 55);

    // Instructions
    ctx.fillStyle = "#263e28";
    ctx.font = "bold 16px Arial";
    ctx.fillText("SEEDS", 90, 90);
    ctx.fillText("SOIL COLLECTION", 410, 90);

    // Seed cards
    seedOrder.forEach((type, index) => {
        const x = 35 + index * 125;
        const y = 125;

        if (matched[index]) return;

        ctx.fillStyle =
            selectedSeed === index ? "#e3f6a8" : "#e8dfbb";

        if (anchoredSeed === index) {
            ctx.strokeStyle = "#f3a712";
            ctx.lineWidth = 5;
        } else {
            ctx.strokeStyle = "#657d4d";
            ctx.lineWidth = 2;
        }

        ctx.beginPath();
        ctx.roundRect(x, y, 100, 125, 12);
        ctx.fill();
        ctx.stroke();

        ctx.font = "32px Arial";
        ctx.fillStyle = "#263e28";
        ctx.fillText(seedTypes[type].emoji, x + 32, y + 47);

        ctx.font = "bold 12px Arial";
        ctx.fillText(seedTypes[type].name, x + 8, y + 78);

        ctx.font = "11px Arial";
        ctx.fillText("Seed " + (index + 1), x + 20, y + 101);

        if (anchoredSeed === index) {
            ctx.fillText("⚓ LOCKED", x + 12, y + 117);
        }
    });

    // Soil plots
    soilOrder.forEach((type, index) => {
        const x = 390 + index * 95;
        const y = 140;

        ctx.fillStyle = matched[index] ? "#b6e5a2" : soilTypes[type].color;
        ctx.strokeStyle = "#435a37";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(x, y, 78, 110, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = "27px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            matched[index] ? "✓" : soilTypes[type].emoji,
            x + 23, y + 43
        );

        ctx.font = "bold 12px Arial";
        ctx.fillText(
            matched[index] ? "DONE" : soilTypes[type].name,
            x + 8, y + 75
        );

        ctx.font = "11px Arial";
        ctx.fillText("Plot " + (index + 1), x + 10, y + 95);
    });

    // Anchor and shift instructions
    ctx.fillStyle = "#344b2c";
    ctx.font = "bold 15px Arial";
    ctx.fillText(
        anchoredSeed === null
            ? "Select a seed and press ANCHOR"
            : "Anchor active: selected seed is protected!",
        175, 325
    );

    if (shifted) {
        ctx.fillText("The garden has shifted!", 250, 350);
    }

    if (gameOver || completed) {
        ctx.fillStyle = "#18301f";
        ctx.fillRect(0, 0, 700, 420);

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = "bold 30px Arial";

        ctx.fillText(
            completed ? "COLLECTION RESTORED!" : "OUT OF MOVES!",
            350, 190
        );

        ctx.font = "18px Arial";
        ctx.fillText(
            completed ? "Continue to the next phase!" : "Restart and try again.",
            350, 230
        );

        ctx.textAlign = "left";
    }
}

function anchorSeed() {
    if (gameOver || completed) return;

    if (anchoredSeed === selectedSeed) {
        anchoredSeed = null;
        anchoredPosition = null;
        message.textContent = "Anchor released.";
    } else {
        anchoredSeed = selectedSeed;
        anchoredPosition = selectedSeed;
        message.textContent =
            "Seed anchored! It will stay in place when the scene shifts.";
    }

    drawGame();
}

function shiftScene() {
    if (gameOver || completed) return;

    // Shift the unanchored seed positions
    const nextOrder = [...seedOrder];

    if (anchoredSeed === null) {
        seedOrder = [
            seedOrder[2],
            seedOrder[0],
            seedOrder[1]
        ];
    } else {
        const fixedPosition = anchoredPosition;
        const movable = seedOrder.filter(
            (_, index) => index !== fixedPosition
        );

        movable.unshift(movable.pop());

        let j = 0;
        seedOrder = seedOrder.map((value, index) => {
            if (index === fixedPosition) return value;
            return movable[j++];
        });
    }

    // Shift soil conditions
    soilOrder = [
        soilOrder[2],
        soilOrder[0],
        soilOrder[1]
    ];

    shifted = true;
    moves--;

    message.textContent =
        "The scene shifted! Find the matching soil conditions.";

    checkMoves();
    updateHUD();
    drawGame();
}

function matchSeed(plot) {
    if (gameOver || completed) return;
    if (matched[plot]) return;

    const seedType = seedTypes[seedOrder[selectedSeed]];
    const soilType = soilTypes[soilOrder[plot]];

    moves--;

    if (seedType.soil === soilType.name) {
        matched[plot] = true;
        score++;

        message.textContent =
            `Correct! ${seedType.name} matched with ${soilType.name} soil.`;

        if (anchoredSeed === selectedSeed) {
            anchoredSeed = null;
            anchoredPosition = null;
        }

        if (score === 3) {
            completed = true;
            message.textContent = "Amazing! Phase completed!";
        }
    } else {
        message.textContent =
            `Not a match! ${seedType.name} needs ${seedType.soil} soil.`;
    }

    if (completed) {
        updateHUD();
        drawGame();
        return;
    }

    checkMoves();
    updateHUD();
    drawGame();
}

function checkMoves() {
    if (moves <= 0 && score < 3) {
        gameOver = true;
        message.textContent = "You ran out of moves. Restart this phase!";
    }
}

function nextPhase() {
    if (!completed) return;

    if (phase < 3) {
        phase++;
    } else if (level < 10) {
        level++;
        phase = 1;
    } else {
        message.textContent =
            "Congratulations! You restored all 10 seed libraries!";
        statusText.textContent = "ALL 30 PHASES COMPLETED!";
        return;
    }

    startPhase();
}

function restartGame() {
    level = 1;
    phase = 1;
    statusText.textContent = "Restore the collection!";
    startPhase();
}

function handleCanvasClick(event) {
    if (gameOver || completed) return;

    const rect = canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) *
        (canvas.width / rect.width);

    const y = (event.clientY - rect.top) *
        (canvas.height / rect.height);

    // Select seed
    if (y >= 125 && y <= 250 && x >= 35 && x < 410) {
        const index = Math.floor((x - 35) / 125);

        if (index >= 0 && index < 3 && !matched[index]) {
            selectedSeed = index;
            message.textContent =
                `${seedTypes[seedOrder[index]].name} selected.`;
            drawGame();
        }
    }

    // Select soil plot
    if (y >= 140 && y <= 250 && x >= 390 && x < 675) {
        const index = Math.floor((x - 390) / 95);

        if (index >= 0 && index < 3) {
            matchSeed(index);
        }
    }
}

document.getElementById("anchorBtn")
    .addEventListener("click", anchorSeed);

document.getElementById("shiftBtn")
    .addEventListener("click", shiftScene);

document.getElementById("restartBtn")
    .addEventListener("click", restartGame);

canvas.addEventListener("click", handleCanvasClick);

document.addEventListener("keydown", event => {
    if (event.key === "a" || event.key === "A") {
        anchorSeed();
    }

    if (event.code === "Space") {
        event.preventDefault();
        shiftScene();
    }

    if (event.key === "r" || event.key === "R") {
        restartGame();
    }

    if (event.key >= "1" && event.key <= "3") {
        selectedSeed = Number(event.key) - 1;
        drawGame();
    }

    if (event.key === "Enter" && completed) {
        nextPhase();
    }
});

startPhase();
document.getElementById("nextBtn")
    .addEventListener("click", nextPhase);