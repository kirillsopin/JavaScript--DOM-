const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const levelText = document.getElementById("level");
const timeText = document.getElementById("time");
const restartBtn = document.getElementById("restartBtn");

let score = 0;
let lives = 3;
let level = 1;
let time = 0;

let gameOver = false;
let gameWon = false;

const paddle = {
    width: 150,
    height: 15,
    x: 375,
    y: 560,
    speed: 10
};

const ball = {
    x: 450,
    y: 500,
    radius: 10,
    dx: 5,
    dy: -5
};

let rightPressed = false;
let leftPressed = false;
let bricks = [];

document.addEventListener("keydown", e => {

    if (e.key === "ArrowRight")
        rightPressed = true;

    if (e.key === "ArrowLeft")
        leftPressed = true;

    if (e.key === "r" || e.key === "R")
        restartGame();

});

document.addEventListener("keyup", e => {

    if (e.key === "ArrowRight")
        rightPressed = false;

    if (e.key === "ArrowLeft")
        leftPressed = false;

});

setInterval(() => {

    if (!gameOver && !gameWon) {

        time++;
        timeText.textContent = "Час: " + time;

    }

}, 1000);

function createLevel(lvl) {

    bricks = [];

    let rows = lvl;
    let cols = 8;

    for (let r = 0; r < rows; r++) {

        for (let c = 0; c < cols; c++) {

            let strength = 1;

            if (lvl >= 4 && Math.random() < 0.35)
                strength = 2;

            if (lvl === 5 && Math.random() < 0.55)
                strength = 2;

            bricks.push({
                x: 30 + c * 105,
                y: 60 + r * 35,
                width: 95,
                height: 25,
                strength: strength,
                bonus: Math.random() < 0.1
            });

        }
    }

    ball.x = 450;
    ball.y = 500;

    ball.dx = 4 + lvl;
    ball.dy = -(4 + lvl);

    if (lvl === 5) {

        ball.dx *= 1.8;
        ball.dy *= 1.8;

    }

    paddle.width = Math.max(60, 150 - lvl * 20);

    levelText.textContent = "Рівень: " + lvl;
}

function restartGame() {

    score = 0;
    lives = 3;
    level = 1;
    time = 0;

    gameOver = false;
    gameWon = false;

    scoreText.textContent = "Бали: 0";
    livesText.textContent = "Життя: 3";
    levelText.textContent = "Рівень: 1";
    timeText.textContent = "Час: 0";

    paddle.x = 375;
    paddle.width = 150;

    createLevel(1);
    loop();
}

restartBtn.addEventListener("click", restartGame);

function speedUpBall() {

    const maxSpeed = 15;

    if (Math.abs(ball.dx) < maxSpeed)
        ball.dx *= 1.02;

    if (Math.abs(ball.dy) < maxSpeed)
        ball.dy *= 1.02;
}
function drawBall() {

    ctx.beginPath();

    ctx.arc(
        ball.x,
        ball.y,
        ball.radius,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "white";
    ctx.fill();
}

function drawPaddle() {

    ctx.fillStyle = "lime";

    ctx.fillRect(
        paddle.x,
        paddle.y,
        paddle.width,
        paddle.height
    );
}

function drawBricks() {

    for (const brick of bricks) {

        if (brick.bonus)
            ctx.fillStyle = "gold";
        else if (brick.strength === 2)
            ctx.fillStyle = "red";
        else
            ctx.fillStyle = "orange";

        ctx.fillRect(
            brick.x,
            brick.y,
            brick.width,
            brick.height
        );

        if (brick.strength === 2) {

            ctx.fillStyle = "white";

            ctx.fillText(
                "2",
                brick.x + 40,
                brick.y + 18
            );
        }
    }
}

function movePaddle() {

    if (
        rightPressed &&
        paddle.x < canvas.width - paddle.width
    ) {
        paddle.x += paddle.speed;
    }

    if (
        leftPressed &&
        paddle.x > 0
    ) {
        paddle.x -= paddle.speed;
    }
}

function moveBall() {

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (
        ball.x + ball.radius > canvas.width ||
        ball.x - ball.radius < 0
    ) {
        ball.dx *= -1;
    }

    if (ball.y - ball.radius < 0) {
        ball.dy *= -1;
    }

    if (
        ball.y + ball.radius >= paddle.y &&
        ball.x >= paddle.x &&
        ball.x <= paddle.x + paddle.width
    ) {

        let hitPoint =
            (ball.x - (paddle.x + paddle.width / 2))
            /
            (paddle.width / 2);

        ball.dx += hitPoint * 2;

        ball.dy = -Math.abs(ball.dy);

        speedUpBall();
    }

    if (ball.y > canvas.height) {

        lives--;

        livesText.textContent =
            "Життя: " + lives;

        if (lives <= 0) {

            gameOver = true;
            return;
        }

        ball.x = 450;
        ball.y = 500;

        ball.dx = 4 + level;
        ball.dy = -(4 + level);
    }
}
function collisionDetection() {

    for (
        let i = bricks.length - 1;
        i >= 0;
        i--
    ) {

        let b = bricks[i];

        if (

            ball.x > b.x &&
            ball.x < b.x + b.width &&
            ball.y > b.y &&
            ball.y < b.y + b.height

        ) {

            ball.dy *= -1;

            b.strength--;

            if (b.strength <= 0) {

                if (b.bonus)
                    score += 50;
                else
                    score += 10;

                scoreText.textContent =
                    "Бали: " + score;

                bricks.splice(i, 1);
            }
        }
    }

    if (bricks.length === 0) {

        score += level * 100;

        level++;

        if (level > 5) {

            let best =
                localStorage.getItem(
                    "bestScore"
                ) || 0;

            if (score > best) {

                localStorage.setItem(
                    "bestScore",
                    score
                );
            }

            gameWon = true;
        }
        else {

            createLevel(level);
        }
    }
}

function drawEnd(text,color){

    ctx.fillStyle=color;
    ctx.font="60px Arial";

    ctx.fillText(
        text,
        150,
        300
    );

    ctx.font="30px Arial";

    const best =
        localStorage.getItem("bestScore") || 0;

    ctx.fillText(
        "Рекорд: " + best,
        330,
        360
    );

    ctx.fillText(
        "Натисніть кнопку нижче",
        250,
        420
    );
}

function loop() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    if (gameOver) {

        drawEnd(
            "ГРУ ЗАВЕРШЕНО",
            "red"
        );

        return;
    }

    if (gameWon) {

        drawEnd(
            "ВИ ПЕРЕМОГЛИ!",
            "lime"
        );

        return;
    }

    drawBall();
    drawPaddle();
    drawBricks();

    movePaddle();
    moveBall();

    collisionDetection();

    requestAnimationFrame(loop);
}

createLevel(1);
loop();