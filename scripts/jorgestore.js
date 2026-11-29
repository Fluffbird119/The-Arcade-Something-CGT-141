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

// happens once on the project running
function setup() {
    createCanvas(canvasX, canvasY);
    textAlign(CENTER, CENTER);
}

function draw(){
    mouseXYPositions("black");
    background("tan")

    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect1X,rect1Y,rect1Width,rect1Height);

    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect2X,rect2Y,rect2Width,rect2Height);

    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect3X,rect3Y,rect3Width,rect3Height);

    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect4X,rect4Y,rect4Width,rect4Height);

    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect5X,rect5Y,rect5Width,rect5Height);

    fill("white")
    strokeWeight(5)
    stroke("black")
    rect(rect6X,rect6Y,rect6Width,rect6Height);

    textSize(35);
    text("Store",canvasX/2,canvasY/10);

    textSize(30);
    text("+2",canvasX/4.8,canvasY/2.9);

    textSize(30);
    text("+5",canvasX/2.07,canvasY/2.9);

    textSize(30);
    text("+10",canvasX/1.29,canvasY/2.9);

    textSize(30);
    text("+25",canvasX/4.5,canvasY/1.45);

    textSize(30);
    text("+50",canvasX/2.07,canvasY/1.45);

    textSize(30);
    text("+100",canvasX/1.29,canvasY/1.45);


    
    mouseXYPositions("black");
}

function mousePressed(){
    if(MouseIsInsideBox && score >= 50(rect1X,rect1Y,rect1Width,rect1Height))
    background("red")
    }

function keyPressed(){
    if(keyCode == EscapeKeyCode){
        ClosePage();
    }
}