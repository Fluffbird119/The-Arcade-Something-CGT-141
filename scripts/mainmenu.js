// these will be our standard canvas size for now might change later
var canvasX = GetCanvasX();
var canvasY = GetCanvasY();

var buttonWidth = 150;
var buttonHeight = 75;

var jayGameButtonX = (canvasX) / 2;
var jayGameButtonY = canvasY / 10 + 25;
var devGameButtonX = (canvasX * 1.5) / 9;
var devGameButtonY = (canvasY * 13) / 30 + 25;
var griffGameButtonX = ((canvasX) * 7.5) / 9;;
var griffGameButtonY = (canvasY * 13) / 30 + 25;
var jorgeGameButtonX = (canvasX) / 4;
var jorgeGameButtonY = (canvasY * 23) / 30 + 25;
var sandyGameButtonX = ((canvasX) * 3) / 4;
var sandyGameButtonY = (canvasY * 23) / 30 + 25;

var angle = 55;
var speed = 0.001;
var radius = 300;

var nextRotateTime = 0;
var timeBetweenRotate = 1;

var ferrisWheel;
var wheelX = 0;
var wheelY = 0;
var wheelW = 800;
var wheelH = 800;
var wheelAngle = 0;

function preload() {
  ferrisWheel = loadImage("../images/jaysimages/ferris wheel attempt 1.png");
}

// happens once on the project starting
function setup()
{ 
  createCanvas(canvasX, canvasY);

  rectMode(CENTER);
}

// runs 60 times a second to update things on screen
function draw()
{
  background(181, 116, 222); 
  fill(255, 195, 11);

  push();
  translate(canvasX / 2, canvasY / 2);
  rotate(wheelAngle);
  image(ferrisWheel, wheelX - wheelW / 2, wheelY - wheelH / 2, wheelW, wheelH);
  pop();
  wheelAngle += speed;

  let centerX = width / 2;
  let centerY = height / 2;
  let step = (2 * PI) / 5;

  jayGameButtonX = centerX + cos(angle) * radius;
  jayGameButtonY = centerY + sin(angle) * radius;

  devGameButtonX = centerX + cos(angle - step) * radius;
  devGameButtonY = centerY + sin(angle - step) * radius;

  griffGameButtonX = centerX + cos(angle - step * 2) * radius;
  griffGameButtonY = centerY + sin(angle - step * 2) * radius;

  jorgeGameButtonX = centerX + cos(angle - step * 3) * radius;
  jorgeGameButtonY = centerY + sin(angle - step * 3) * radius;

  sandyGameButtonX = centerX + cos(angle - step * 4) * radius;
  sandyGameButtonY = centerY + sin(angle - step * 4) * radius;


  ButtonsAndText();

  stroke("black");
  strokeWeight(3);
  textAlign(CENTER, CENTER);
  textSize(50); 
  fill(255, 195, 11);
  text("Welcome To", canvasX / 2, canvasY / 2.5 - 65);
  text("Wack Packo", canvasX / 2, canvasY / 2.5);
  textSize(25); 
  text("Select a game to begin!", canvasX / 2, canvasY / 2 - 25);

  // if (seconds() >= nextRotateTime) {
  //   angle += speed;
  //   nextRotateTime = seconds() + timeBetweenRotate;
  // }

  angle += speed;
  

  // mouseXYPositions("black");
}

// the visuals for the buttons and text of the main menu
function ButtonsAndText() {
  textSize(24);

  // alternate between checking if mouse is in a box and then drawing box with new color if so
  if (MouseIsInsideCenteredBox(jayGameButtonX, jayGameButtonY, buttonWidth, buttonHeight)) {
    fill("orange");
  }
  strokeWeight(1);
  rect(jayGameButtonX, jayGameButtonY, buttonWidth, buttonHeight);
  fill("black");
  strokeWeight(0);
  text("Color Jumper", jayGameButtonX , jayGameButtonY );

  // then reset color so only the box with mouse on it is different color
  fill(255, 195, 11); 

  if (MouseIsInsideCenteredBox(devGameButtonX, devGameButtonY, buttonWidth, buttonHeight)) {
    fill("orange");
  }
  strokeWeight(1);
  rect(devGameButtonX, devGameButtonY, buttonWidth, buttonHeight);
  fill("black");
  textSize(22);
  strokeWeight(0);
  text("Target Shooter", devGameButtonX , devGameButtonY );

  fill(255, 195, 11); 

  textSize(24);
  if (MouseIsInsideCenteredBox(griffGameButtonX, griffGameButtonY, buttonWidth, buttonHeight)) {
    fill("orange");
  }
  strokeWeight(1);
  rect(griffGameButtonX, griffGameButtonY, buttonWidth, buttonHeight);
  fill("black");
  strokeWeight(0);
  text("Pong", griffGameButtonX , griffGameButtonY );

  fill(255, 195, 11); 

  if (MouseIsInsideCenteredBox(jorgeGameButtonX, jorgeGameButtonY, buttonWidth, buttonHeight)) {
    fill("orange");
  }
  strokeWeight(1);
  rect(jorgeGameButtonX, jorgeGameButtonY, buttonWidth, buttonHeight);
  fill("black");
  strokeWeight(0);
  text("Egg Cracker", jorgeGameButtonX , jorgeGameButtonY );

  fill(255, 195, 11); 

  if (MouseIsInsideCenteredBox(sandyGameButtonX, sandyGameButtonY, buttonWidth, buttonHeight)) {
    fill("orange");
  }
  strokeWeight(1);
  rect(sandyGameButtonX, sandyGameButtonY, buttonWidth, buttonHeight);
  fill("black");
  strokeWeight(0);
  text("Fisherman", sandyGameButtonX , sandyGameButtonY );
}

function seconds() {
  return millis() / 1000;
}

// this is an inbuilt function that fires whenever you press a key
function keyPressed() {
  //if (keyCode == EscapeKeyCode) {
    //ClosePage();
  //}
}

function mousePressed() {
  // navigate to different pages based on what button is pressed
  if (MouseIsInsideCenteredBox(jayGameButtonX, jayGameButtonY, buttonWidth, buttonHeight)) {
    OpenPage("jaysgame.html");
  }
  else if (MouseIsInsideCenteredBox(devGameButtonX, devGameButtonY, buttonWidth, buttonHeight)) {
    OpenPage("devsgame.html");
  } 
  else if (MouseIsInsideCenteredBox(griffGameButtonX, griffGameButtonY, buttonWidth, buttonHeight)) {
    OpenPage("griffsgame.html");
  } 
  else if (MouseIsInsideCenteredBox(jorgeGameButtonX, jorgeGameButtonY, buttonWidth, buttonHeight)) {
    OpenPage("jorgesgame.html");
  }
  else if (MouseIsInsideCenteredBox(sandyGameButtonX, sandyGameButtonY, buttonWidth, buttonHeight)) {
    OpenPage("sandysgame.html");
  }
}