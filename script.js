// ======================================
// Snake Game Pro
// Part 3A.1
// ======================================

// Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Score
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const livesDisplay = document.getElementById("lives");
const timerDisplay = document.getElementById("timer");
const levelDisplay = document.getElementById("level");

// Buttons
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgain");

// Screens
const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

// Grid Size
const grid = 20;
const tileCount = canvas.width / grid;

// Snake
let snake = [
    { x: 10, y: 10 }
];

// Food
let food = {
    x: 15,
    y: 15
};

// Poison Food
let poison = {
    x: 5,
    y: 5
};

// Golden Apple
let golden = {
    x: 20,
    y: 20
};

// Direction
let dx = 1;
let dy = 0;

// Game Variables
let score = 0;
let lives = 3;
let level = 1;

let gameRunning = false;
let gamePaused = false;

// Speed
let speed = 150;
let gameLoop;

// Timer
let seconds = 0;
let timer;

// High Score
let highScore =
localStorage.getItem("snakeHighScore") || 0;

highScoreDisplay.innerText = highScore;

// ============================
// Draw Snake
// ============================

function drawSnake(){

    ctx.fillStyle="#00ff99";

    snake.forEach((part,index)=>{

        ctx.fillRect(
            part.x*grid,
            part.y*grid,
            grid-2,
            grid-2
        );

    });

}

// ============================
// Draw Food
// ============================

function drawFood(){

    ctx.fillStyle="red";

    ctx.beginPath();

    ctx.arc(
        food.x*grid+10,
        food.y*grid+10,
        8,
        0,
        Math.PI*2
    );

    ctx.fill();

}

// ============================
// Draw Golden Apple
// ============================

function drawGolden(){

    ctx.fillStyle="gold";

    ctx.beginPath();

    ctx.arc(
        golden.x*grid+10,
        golden.y*grid+10,
        8,
        0,
        Math.PI*2
    );

    ctx.fill();

}

// ============================
// Draw Poison
// ============================

function drawPoison(){

    ctx.fillStyle="purple";

    ctx.fillRect(
        poison.x*grid+3,
        poison.y*grid+3,
        14,
        14
    );

}

// ============================
// Clear Screen
// ============================

function clearCanvas(){

    ctx.fillStyle="#111";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}
// ============================
// Controls (Arrow Keys)
// ============================

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowUp" && dy !== 1) {
        dx = 0;
        dy = -1;
    }

    if (e.key === "ArrowDown" && dy !== -1) {
        dx = 0;
        dy = 1;
    }

    if (e.key === "ArrowLeft" && dx !== 1) {
        dx = -1;
        dy = 0;
    }

    if (e.key === "ArrowRight" && dx !== -1) {
        dx = 1;
        dy = 0;
    }

});

// ============================
// Move Snake
// ============================

function moveSnake() {

    let head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    snake.unshift(head);

    // Remove last part (movement effect)
    snake.pop();
}

// ============================
// Check Collision with Wall
// ============================

function checkWallCollision() {

    let head = snake[0];

    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= tileCount ||
        head.y >= tileCount
    ) {
        loseLife();
    }
}

// ============================
// Main Game Loop
// ============================

function gameUpdate() {

    if (!gameRunning || gamePaused) return;

    clearCanvas();

    moveSnake();

    checkWallCollision();

    drawSnake();
    drawFood();
    drawGolden();
    drawPoison();
}

// Start Loop (will be used later)
function startGameLoop() {

    clearInterval(gameLoop);

    gameLoop = setInterval(gameUpdate, speed);
}
// ============================
// Generate Random Position
// ============================

function randomPosition() {
    return {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
}

// ============================
// Check Food Collision
// ============================

function checkFoodCollision() {

    let head = snake[0];

    // 🍎 Normal food
    if (head.x === food.x && head.y === food.y) {

        score += 10;
        scoreDisplay.innerText = score;

        food = randomPosition();

        growSnake();
    }

    // 🟡 Golden food
    if (head.x === golden.x && head.y === golden.y) {

        score += 25;
        scoreDisplay.innerText = score;

        golden = randomPosition();

        growSnake();
        growSnake(); // extra growth
    }

    // ☠️ Poison food
    if (head.x === poison.x && head.y === poison.y) {

        score -= 10;
        if (score < 0) score = 0;

        scoreDisplay.innerText = score;

        poison = randomPosition();

        shrinkSnake();
    }
}

// ============================
// Grow Snake
// ============================

function growSnake() {

    let tail = snake[snake.length - 1];

    snake.push({ x: tail.x, y: tail.y });
}

// ============================
// Shrink Snake
// ============================

function shrinkSnake() {

    if (snake.length > 1) {
        snake.pop();
    }
}

// ============================
// Self Collision
// ============================

function checkSelfCollision() {

    let head = snake[0];

    for (let i = 1; i < snake.length; i++) {

        if (head.x === snake[i].x && head.y === snake[i].y) {
            loseLife();
        }
    }
}// ============================
// Lose Life
// ============================

function loseLife() {

    lives--;

    updateLives();

    resetSnake();

    if (lives <= 0) {
        gameOver();
    }
}

// ============================
// Update Lives UI
// ============================

function updateLives() {

    if (lives === 3) livesDisplay.innerText = "❤️❤️❤️";
    if (lives === 2) livesDisplay.innerText = "❤️❤️🤍";
    if (lives === 1) livesDisplay.innerText = "❤️🤍🤍";
    if (lives <= 0) livesDisplay.innerText = "🤍🤍🤍";
}

// ============================
// Reset Snake Position
// ============================

function resetSnake() {

    snake = [{ x: 10, y: 10 }];

    dx = 1;
    dy = 0;
}

// ============================
// Game Over
// ============================

function gameOver() {

    gameRunning = false;

    clearInterval(gameLoop);

    finalScore.innerText = score;

    gameOverScreen.style.display = "block";

    // Save High Score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("snakeHighScore", highScore);
        highScoreDisplay.innerText = highScore;
    }
}

// ============================
// Start Game
// ============================

startBtn.addEventListener("click", () => {

    startScreen.style.display = "none";

    gameRunning = true;

    gameOverScreen.style.display = "none";

    startGameLoop();

    startTimer();
});

// ============================
// Restart Game
// ============================

restartBtn.addEventListener("click", () => {

    location.reload();
});

// ============================
// Play Again Button
// ============================

playAgainBtn.addEventListener("click", () => {

    location.reload();
});

// ============================
// Timer
// ============================

function startTimer() {

    timer = setInterval(() => {

        seconds++;

        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;

        timerDisplay.innerText =
            `${mins.toString().padStart(2,"0")}:${secs.toString().padStart(2,"0")}`;

    }, 1000);
}// ============================
// Pause / Resume (Space Key)
// ============================

document.addEventListener("keydown", (e) => {

    if (e.code === "Space") {
        gamePaused = !gamePaused;
    }

    if (e.key === "Enter" && !gameRunning) {
        location.reload();
    }
});// ============================
// Increase Level Based on Score
// ============================

function updateLevel() {

    if (score >= 200) {
        level = 3;
        speed = 70;
        levelDisplay.innerText = "Hard";
    }
    else if (score >= 100) {
        level = 2;
        speed = 100;
        levelDisplay.innerText = "Medium";
    }
    else {
        level = 1;
        speed = 150;
        levelDisplay.innerText = "Easy";
    }

    startGameLoop();
}// ============================
// Achievements
// ============================

function checkAchievements() {

    // Score 100
    if (score >= 100) {
        document.getElementById("a1").innerText = "✅ Score 100";
    }

    // Level 5 (high difficulty reached)
    if (score >= 200) {
        document.getElementById("a2").innerText = "✅ Reach Hard Level";
    }

    // Survival (time based)
    if (seconds >= 120) {
        document.getElementById("a3").innerText = "✅ Survived 2 Minutes";
    }
}function gameUpdate() {

    if (!gameRunning || gamePaused) return;

    clearCanvas();

    moveSnake();

    checkWallCollision();

    checkSelfCollision();

    checkFoodCollision();

    updateLevel();

    checkAchievements();

    drawSnake();
    drawFood();
    drawGolden();
    drawPoison();
}// ============================
// GAME LOOP (FINAL)
// ============================

function gameUpdate() {

    if (!gameRunning || gamePaused) return;

    clearCanvas();

    moveSnake();

    checkWallCollision();
    checkSelfCollision();
    checkFoodCollision();

    updateLevel();
    checkAchievements();

    drawSnake();
    drawFood();
    drawGolden();
    drawPoison();
}

// ============================
// START GAME LOOP
// ============================

function startGameLoop() {

    clearInterval(gameLoop);

    gameLoop = setInterval(gameUpdate, speed);
}