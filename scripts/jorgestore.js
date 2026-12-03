// these will be our standard canvas size for now might change later
var canvasX = GetCanvasX();
var canvasY = GetCanvasY();

var rect1X = canvasX/8;
var rect1Y = canvasY/4;
var rect1Width = 150;
var rect1Height = 150;
var rect1Width = 150;

var rect2X = canvasX/2.5;
var rect2Y = canvasY/4;
var rect1Width = 150;
var rect2Height = 150;
var rect2Width = 150;

var rect3X = canvasX/1.45;
var rect3Y = canvasY/4;
var rect3Width = 150;
var rect3Height = 150;
var rect3Width = 150;

var rect4X = canvasX/8;
var rect4Y = canvasY/1.7;
var rect4Width = 150;
var rect4Height = 150;
var rect4Width = 150;

var rect5X = canvasX/2.5;
var rect5Y = canvasY/1.7;
var rect5Width = 150;
var rect5Height = 150;
var rect5Width = 150;

var rect6X = canvasX/1.45;
var rect6Y = canvasY/1.7;
var rect6Width = 150;
var rect6Height = 150;
var rect6Width = 150;

const urlParams = new URLSearchParams(window.location.search);
var score = Number(urlParams.get("score")) || 0;

var clickPower = Number(sessionStorage.getItem("clickPower")) || 1;
var boughtUpgrade1 = sessionStorage.getItem("boughtUpgrade1") === "true";
var boughtUpgrade2 = sessionStorage.getItem("boughtUpgrade2") === "true";
var boughtUpgrade3 = sessionStorage.getItem("boughtUpgrade3") === "true";
var boughtUpgrade4 = sessionStorage.getItem("boughtUpgrade4") === "true";
var boughtUpgrade5 = sessionStorage.getItem("boughtUpgrade5") === "true";
var boughtUpgrade6 = sessionStorage.getItem("boughtUpgrade6") === "true";

// happens once on the project running
function setup() {
    createCanvas(canvasX, canvasY);
    textAlign(CENTER, CENTER);
}

function draw(){
    mouseXYPositions("black");
    background("cornflowerblue")

if (!boughtUpgrade1) {
    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect1X,rect1Y,rect1Width,rect1Height);

    textSize(25);
    text("+2\n(50 clicks)",canvasX/4.8,canvasY/2.9);
}

if (!boughtUpgrade2) {
    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect2X,rect2Y,rect2Width,rect2Height);

    textSize(25);
    text("+5\n(100 clicks)",canvasX/2.05,canvasY/2.9);
}

if (!boughtUpgrade3) {
    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect3X,rect3Y,rect3Width,rect3Height);

    textSize(25);
    text("+10\n(250 clicks)",canvasX/1.29,canvasY/2.9);
}

if (!boughtUpgrade4) {
    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect4X,rect4Y,rect4Width,rect4Height);

    textSize(25);
    text("+25\n(500 clicks)",canvasX/4.7,canvasY/1.45);
}

if (!boughtUpgrade5) {
    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect5X,rect5Y,rect5Width,rect5Height);

    textSize(25);
    text("+50\n(1000 clicks)",canvasX/2.05,canvasY/1.45);
}

if (!boughtUpgrade6) {
    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect6X,rect6Y,rect6Width,rect6Height);

    textSize(25);
    text("+100\n(5000 clicks)",canvasX/1.285,canvasY/1.45);
}

    textSize(25);
    text("Store",canvasX/2,canvasY/10);

    textSize(25);
    text("Score: " + score, canvasX/2, canvasY/7.5);
    
    //mouseXYPositions("black");
}

function mousePressed() {
  if (!boughtUpgrade1 && 
      MouseIsInsideBox(rect1X, rect1Y, rect1Width, rect1Height) && 
      score >= 50) {
    
    score -= 50;
    clickPower = 2;
    boughtUpgrade1 = true;

    sessionStorage.setItem("score", score);
    sessionStorage.setItem("clickPower", clickPower);
    sessionStorage.setItem("boughtUpgrade1", "true");
  }
    if (!boughtUpgrade2 && 
      MouseIsInsideBox(rect2X, rect2Y, rect2Width, rect2Height) && 
      score >= 100) {
    
    score -= 100;
    clickPower = 5;
    boughtUpgrade2 = true;

    sessionStorage.setItem("score", score);
    sessionStorage.setItem("clickPower", clickPower);
    sessionStorage.setItem("boughtUpgrade2", "true");
  }
    if (!boughtUpgrade3 && 
      MouseIsInsideBox(rect3X, rect3Y, rect3Width, rect3Height) && 
      score >= 250) {
    
    score -= 250;
    clickPower = 10;
    boughtUpgrade3 = true;

    sessionStorage.setItem("score", score);
    sessionStorage.setItem("clickPower", clickPower);
    sessionStorage.setItem("boughtUpgrade3", "true");
  }
    if (!boughtUpgrade4 && 
      MouseIsInsideBox(rect4X, rect4Y, rect4Width, rect4Height) && 
      score >= 500) {
    
    score -= 500;
    clickPower = 25;
    boughtUpgrade4 = true;

    sessionStorage.setItem("score", score);
    sessionStorage.setItem("clickPower", clickPower);
    sessionStorage.setItem("boughtUpgrade4", "true");
  }
    if (!boughtUpgrade5 && 
      MouseIsInsideBox(rect5X, rect5Y, rect5Width, rect5Height) && 
      score >= 1000) {
    
    score -= 1000;
    clickPower = 50;
    boughtUpgrade5 = true;

    sessionStorage.setItem("score", score);
    sessionStorage.setItem("clickPower", clickPower);
    sessionStorage.setItem("boughtUpgrade5", "true");
  }
    if (!boughtUpgrade6 && 
      MouseIsInsideBox(rect6X, rect6Y, rect6Width, rect6Height) && 
      score >= 5000) {
    
    score -= 5000;
    clickPower = 100;
    boughtUpgrade6 = true;

    sessionStorage.setItem("score", score);
    sessionStorage.setItem("clickPower", clickPower);
    sessionStorage.setItem("boughtUpgrade6", "true");
  }
}

function keyPressed(){
    if(keyCode == EscapeKeyCode){
        sessionStorage.setItem("score", score);
        ClosePage();
    }
}
