// these will be our standard canvas size for now might change later
var canvasX = GetCanvasX();
var canvasY = GetCanvasY();

var eggX = canvasX/2;
var eggY = canvasY/2;
var eggWidth = 150;
var eggHeight = 200;
var buttonWidth = 125;
var buttonHeight = 50;
var buttonX = canvasX/2 - buttonWidth/2;
var buttonY = canvasY-125 - buttonHeight/2;

var scoreTextSize = 20;
var playerTutorial = true;

var score = Number(sessionStorage.getItem("score")) || 0;
var clickPower = Number(sessionStorage.getItem("clickPower")) || 1;

// happens once on the project running
function setup() {
    createCanvas(canvasX, canvasY);
    textAlign(CENTER, CENTER);
}

// runs 60 times a second to update things on screen
function draw() {
    background("tan")
if (playerTutorial == true) {
        fill("black");
        textSize(50);
        text("How to Play", canvasX / 2, canvasY / 4);

        textSize(22);
        text("Click the egg to earn points", canvasX / 2, canvasY / 4 + 70);
        text("Click the Store button to buy upgrades", canvasX / 2, canvasY / 4 + 110);
        text("Press Escape to exit", canvasX / 2, canvasY / 4 + 150);

        textSize(18);
        text("Click anywhere or press any key to continue", canvasX / 2, canvasY / 4 + 220);

        // Stop the rest of the game from running while in tutorial
        return;
    }

    fill("white")
    strokeWeight(5)
    stroke("black")
    ellipse(eggX,eggY,eggWidth,eggHeight);

    textSize(20);
    text("Click on the Egg!",canvasX/2,canvasY/10);

    textSize(20);
    text("Score - " + score,canvasX/2,canvasY/7);

    rect(buttonX,buttonY,buttonWidth,buttonHeight);
    textSize(20);
    text("Store",canvasX/2,canvasY=625);

    mouseXYPositions("black");
}

function mousePressed(){
    if (playerTutorial == true) {
    playerTutorial = false;
    return;
    }
    if(MouseIsInsideBox(buttonX,buttonY,buttonWidth,buttonHeight)){
        sessionStorage.setItem("score", score);
        OpenPage("jorgestore.html?score="+score);
    }

    if(dist(mouseX,mouseY,eggX,eggY) < 85)
    {
        score += clickPower;
        sessionStorage.setItem("score", score);
    }
}

function keyPressed(){
    if (playerTutorial == true) {
    playerTutorial = false;
    return;
    }
    if(keyCode == EscapeKeyCode){
        BackToIndex();
    }
}
//session storage

// Source - https://stackoverflow.com/a/3724171
// Posted by cubic1271, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-18, License - CC BY-SA 3.0


