function setup() {
  createCanvas(600, 600);
}

function draw() {

  //bg
  if (mouseIsPressed) {
    background (36, 9, 9);
  } else {
    background(17, 19, 20);
  }
  
  //moon
  if (mouseIsPressed) {
    fill (97, 29, 29);
  } else {
      fill (181, 172, 158)
  }
  circle (400, mouseX, 190);
  
  //clothes1
  fill (7, 9, 7);
  triangle (250, 350, 30, 505, 490, 470);

  //clothes2
  angleMode (DEGREES);
  rect (30, 500, 480)
  rect (80, 470, 430)

  //face
  if (mouseIsPressed) {
    fill (152, 152, 163)
  } else {
    fill (150, 119, 96);
  }
  angleMode (DEGREES);
  rotate (5);
  ellipse (280, 200, 250, 300);
  noStroke ();

  //neck
  angleMode (DEGREES);
  rotate (-7);
  rect (180, 300, 120, 140);

  //eyes
  fill (0)
  ellipse (200, 200, 40, 20);
  ellipse (310, 210, 40, 20);

  //pupil movement
  let rightPupilX = map (mouseX, 0, 600, 195, 210);
  let leftPupilX = map (mouseX, 0, 600, 196, 210);
  
  
  //eye highlights
  fill (255);
  ellipse (rightPupilX, 198, 20, 10);
  ellipse (leftPupilX + 108, 208, 20, 10);


  //nose
  if (mouseIsPressed) {
    fill (119, 119, 135)
  } else {
    fill (130, 97, 72);
  }
  triangle (280, 273, 260, 200, 250, 270)
  
  //lips
  if (mouseIsPressed) {
    fill (61, 20, 20)
  } else {
    fill (104, 54, 54);
  }
  ellipse (247, 305, 60, 20)

  
  //fang movement
  let rightFangX = map (mouseX, 50, 600, 326, 304);
  let leftFangX = map (mouseX, 50, 600, 325, 304);
  //fangs
  fill (255);
  triangle (227, 304, 235, leftFangX, 235, 304);
  triangle (260, 305, 260, rightFangX, 268, 305);

  //toplip
  if (mouseIsPressed) {
    fill (61, 20, 20)
  } else {
    fill (104, 54, 54);
  }
  ellipse (247, 305, 60, 10)

  //bangs
  fill (3, 3, 3);
  angleMode (DEGREES);
  rotate (-30)
  ellipse (100, 197, 222, 110)

  fill (3, 3, 3);
  angleMode (DEGREES);
  rotate (70)
  ellipse (360, -102, 200, 95)

  //hair
  fill (3, 3, 3);
  triangle (450, 230, 240, 20, 169, 70)

  fill (3, 3, 3);
  angleMode (DEGREES);
  rotate (10)
  triangle (550, 90, 430, -180, 390, -160)

  let rightBrowX = map (mouseX, 0, 600, 210, 195);
  let leftBrowX = map (mouseX, 0, 600, 210, 195);
  
  //eyebrows
  fill (0)
  angleMode (DEGREES);
  rotate (-55)
  arc(260, rightBrowX, 130, 500, PI + QUARTER_PI, TWO_PI);
  arc(150, leftBrowX -10, 130, 500, PI, PI + QUARTER_PI);
  
}