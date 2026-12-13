class Character {
  constructor(x, y, width, height) {
    this.xpos = x;
    this.ypos = y;
    this.width = width;
    this.height = height;
  }
  draw() {
    // Yellow bright color
    fill(255, 200, 66);
    stroke(0);
    strokeWeight(3);
    rect(this.xpos, this.ypos, this.width, this.height, 8);
    

    // black rounded eyes
    fill("black");

    noStroke();

    circle(
      this.xpos + this.width * 0.32,
      this.ypos + this.height * 0.42,
      this.width * 0.14,
    ); //left eye
    circle(
      this.xpos + this.width * 0.68,
      this.ypos + this.height * 0.42,
      this.width * 0.14,
    ); // right eye

    // smily mouth
    noFill();
    stroke(0);
    strokeWeight(2);
    arc(
      this.xpos + this.width * 0.5,
      this.ypos + this.height * 0.58, // Places mouth 58% down the character's height
      this.width * 0.24,
      this.height * 0.18, // Arc box height (18% of character height)
      0.15 * PI,
      0.85 * PI,
    
    );
  }
  move() {      // vy :velocity
    if (this.vy === undefined) {
      this.vy = 0; // ensuring the character start from a speed of 0
    }
    //0.4  is the gravitational pull
    // this.vy makes the charcater bounce again
    this.vy = this.vy + 0.4;
    this.ypos = this.ypos + this.vy;

    // keyIsDown() = p5.js function checking if a key is held down
    // LEFT_ARROW = p5.js constant for the left arrow key

    if (keyIsDown(LEFT_ARROW)) {
      this.xpos = this.xpos - 5; // removing this.xpos will make the character teleport to the left.
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.xpos = this.xpos + 5;
    }
    if (this.xpos > width) {
      this.xpos = -this.width; //The minus sign (-) places the character just outside the left edge of the canvas smoothly
    }
    if (this.xpos + this.width < 0) {
      this.xpos = width;
    }
  }
  jump() {
    this.vy = -14;
  }
}
