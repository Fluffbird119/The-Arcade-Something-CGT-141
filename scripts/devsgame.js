// canvas size
var canvasX = GetCanvasX();
var canvasY = GetCanvasY();

var circleX = [];
var circleY = [];
var circleSpeed = [];
var circleSize = [];
var circleColor = [];
var circleCount = 8;

var score = 0;
var highScore = 0;
var secondsLeft = 30;
var startTime;
var gameOver = false;

// setup runs once
function setup() {
    createCanvas(canvasX, canvasY);
    startTime = millis();

    // make 8 circles at random positions
    for (var i = 0; i < circleCount; i++) {
        circleX[i] = random(0, canvasX);
        circleY[i] = random(0, canvasY);
        circleSpeed[i] = random(2, 5);
        circleSize[i] = random(25, 60);
    }

    circleColor[0] = "red";
    circleColor[1] = "orange";
    circleColor[2] = "yellow";
    circleColor[3] = "green";
    circleColor[4] = "blue";
    circleColor[5] = "purple";
    circleColor[6] = "pink";
    circleColor[7] = "brown";
}

// draw runs every frame
function draw() {
    background(110, 150, 200);

    if (gameOver == false) {
        // calculate how much time is left
        var timePassed = floor((millis() - startTime) / 1000);
        secondsLeft = 30 - timePassed;

        if (secondsLeft <= 0) {
            secondsLeft = 0;

            if (score > highScore) {
                highScore = score;
            }

            score = 0;
            gameOver = true;
        }

        // draw and move all circles
        for (var i = 0; i < circleCount; i++) {
            fill(circleColor[i]);
            noStroke();
            circle(circleX[i], circleY[i], circleSize[i]);

            circleX[i] = circleX[i] + circleSpeed[i];

            // if the circle leaves the screen, move it back to the left
            if (circleX[i] > canvasX + circleSize[i]) {
                circleX[i] = -circleSize[i];
                circleY[i] = random(0, canvasY);
            }
        }

        fill("black");
        textSize(30);
        textAlign(CENTER, TOP);
        text("Time: " + secondsLeft, canvasX / 2, 20);
    }
    else {
        // this appears when the timer reaches zero
        fill("black");
        textSize(50);
        textAlign(CENTER, CENTER);
        text("Time's Up!", canvasX / 2, canvasY / 2);
    }

    // show the score
    fill("black");
    textSize(30);
    textAlign(LEFT, TOP);
    text("Score: " + score, 20, 20);
    text("High Score: " + highScore, 20, 55);
}

// escape closes the game
function keyPressed() {
    if (keyCode == EscapeKeyCode) {
        BackToIndex();
    }
}

// mousePressed runs when the player clicks
function mousePressed() {
    if (gameOver == true) {
        return;
    }

    // check each circle
    for (var i = 0; i < circleCount; i++) {
        var distance = dist(mouseX, mouseY, circleX[i], circleY[i]);

        if (distance <= circleSize[i] / 2) {
            score = score + 1;

            // move the clicked circle back to the left
            circleX[i] = -circleSize[i];
            circleY[i] = random(0, canvasY);
            break;
        }
    }
}