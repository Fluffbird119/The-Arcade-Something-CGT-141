// Two-player controls and rally mechanics inspired by the p5.js Ping Pong example.
// https://p5js.org/examples/Games-Ping-Pong/

const players = [
    { color: '#cfb991', up: 87, down: 83, scoreId: 'left-score' },
    { color: '#f8f5ee', up: 38, down: 40, scoreId: 'right-score' }
];

const paddleWidth = 14;
const paddleHeight = 108;
const paddleSpeed = 490;
const ballSize = 16;
const ballRadius = ballSize / 2;
const serveSpeed = 360;
const maxBallSpeed = 690;
const maxBounceAngle = Math.PI / 3;

let field;
let ball;
let matchStarted = false;
let serveDelay = 0;
let matchButton;

function setup() {
    createCanvas(CanvasX, GetCanvasY()).parent('court');

    field = {
        left: 24,
        right: width - 24,
        top: 24,
        bottom: height - 24
    };
    players[0].x = field.left + 34;
    players[1].x = field.right - 34 - paddleWidth;

    for (const player of players) {
        player.y = height / 2 - paddleHeight / 2;
        player.score = 0;
        player.scoreDisplay = document.getElementById(player.scoreId);
    }

    matchButton = document.getElementById('match-button');
    matchButton.addEventListener('click', startMatch);
    prepareServe();
}

function startMatch() {
    for (const player of players) {
        player.y = height / 2 - paddleHeight / 2;
        player.score = 0;
        player.scoreDisplay.textContent = '0';
    }

    matchStarted = true;
    matchButton.textContent = 'Reset match';
    prepareServe();
}

function prepareServe() {
    const angle = random(0.2, 0.5) * (random() < 0.5 ? -1 : 1);
    const direction = random() < 0.5 ? -1 : 1;

    ball = {
        x: width / 2,
        y: height / 2,
        vx: direction * serveSpeed * Math.cos(angle),
        vy: serveSpeed * Math.sin(angle)
    };
    serveDelay = 0.7;
}

function draw() {
    if (matchStarted) {
        const seconds = Math.min(deltaTime, 32) / 1000;
        movePaddles(seconds);

        if (serveDelay > 0) {
            serveDelay -= seconds;
        } else {
            moveBall(seconds);
        }
    }

    drawCourt();
}

function movePaddles(seconds) {
    for (const player of players) {
        const direction = Number(keyIsDown(player.down)) - Number(keyIsDown(player.up));
        player.y = constrain(
            player.y + direction * paddleSpeed * seconds,
            field.top,
            field.bottom - paddleHeight
        );
    }
}

function moveBall(seconds) {
    const previousX = ball.x;
    const previousY = ball.y;
    ball.x += ball.vx * seconds;
    ball.y += ball.vy * seconds;

    const top = field.top + ballRadius;
    const bottom = field.bottom - ballRadius;
    if (ball.y < top) {
        ball.y = 2 * top - ball.y;
        ball.vy = Math.abs(ball.vy);
    } else if (ball.y > bottom) {
        ball.y = 2 * bottom - ball.y;
        ball.vy = -Math.abs(ball.vy);
    }

    const movingLeft = ball.vx < 0;
    const paddle = players[movingLeft ? 0 : 1];
    const direction = movingLeft ? 1 : -1;
    const contactX = movingLeft ? paddle.x + paddleWidth + ballRadius : paddle.x - ballRadius;
    const crossedFace = (previousX - contactX) * direction >= 0
        && (ball.x - contactX) * direction < 0;

    if (crossedFace) {
        const contactFraction = (contactX - previousX) / (ball.x - previousX);
        const contactY = previousY + (ball.y - previousY) * contactFraction;
        const offset = (contactY - paddle.y - paddleHeight / 2) / (paddleHeight / 2 + ballRadius);

        if (Math.abs(offset) <= 1) {
            const speed = Math.min(Math.hypot(ball.vx, ball.vy) * 1.08, maxBallSpeed);
            const angle = offset * maxBounceAngle;
            ball.x = contactX;
            ball.y = contactY;
            ball.vx = direction * speed * Math.cos(angle);
            ball.vy = speed * Math.sin(angle);
        }
    }

    if (ball.x < field.left - ballRadius) {
        awardPoint(players[1]);
    } else if (ball.x > field.right + ballRadius) {
        awardPoint(players[0]);
    }
}

function awardPoint(player) {
    player.score += 1;
    player.scoreDisplay.textContent = String(player.score);
    prepareServe();
}

function drawCourt() {
    const centerX = width / 2;
    const centerY = height / 2;

    background('#080705');
    stroke('#6a5434');
    strokeWeight(2);
    fill('#100e0a');
    rect(field.left, field.top, field.right - field.left, field.bottom - field.top, 14);

    stroke('#211b13');
    strokeWeight(1);
    for (let y = field.top + 48; y < field.bottom; y += 48) {
        line(field.left + 1, y, field.right - 1, y);
    }

    noFill();
    stroke('#57462f');
    strokeWeight(2);
    circle(centerX, centerY, 144);
    for (let y = field.top + 12; y < field.bottom - 12; y += 22) {
        line(centerX, y, centerX, y + 8);
    }

    noStroke();
    for (const player of players) {
        fill(player.color);
        rect(player.x, player.y, paddleWidth, paddleHeight, 4);
    }

    fill('#ebd99f');
    square(ball.x - ballRadius, ball.y - ballRadius, ballSize, 3);
}

function keyPressed() {
    if (keyCode === UP_ARROW || keyCode === DOWN_ARROW) {
        return false;
    }
    if (keyCode == EscapeKeyCode) {
        BackToIndex();
    }
}
