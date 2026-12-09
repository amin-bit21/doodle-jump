let player;

let started = false; // false since the game didnt start yet

function setup() {
  createCanvas(500, 500);
  player = new Character(225, 380, 50, 50);
}

function draw() {
  // rectangular shape button
  background(240);
  if (!started) {
    //!started checks if started is false
    fill(255);
    stroke(0);
    strokeWeight(2);
    rect(190, 225, 120, 50, 6);

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(18);
    text("Start", 250, 250);
    //text() draws visible label text on the canvas, whereas console.log() only prints to the developer console.

    return;
  }
  //platform time

  for (const platform of platforms) {
    rect(platform.x, platform.y, platform.width, platform.height);
  }
  //decides the platform dimensions and amount of platforms

  const previousBottom = player.ypos + player.height;
  player.move();

  if (player.vy > 0) {
    for (const platform of platforms) {
      if (
        previousBottom <= platform.y &&
        player.ypos + player.height >= platform.y &&
        player.xpos < platform.x + platform.width &&
        player.xpos + player.width > platform.x
      ) {
        player.ypos = platform.y - player.height;
        player.jump();
        break;
      }
    }
  }
  //collosion detect, bottom of player collision to the platform
  //player collides? continue jumping, changeable later when jumpings manual

  if (player.ypos + player.height >= height) {
    player.ypos = height - player.height;
    player.jump();
  }
  //bottom of canvas -> jump

  player.draw(); // end point
}

function mousePressed() {
  if (
    !started &&
    mouseX > 190 &&
    mouseX < 310 &&
    mouseY > 225 &&
    mouseY < 275
  ) {
    started = true;
    generatePlatformtest();
  }
}

let platforms = [];
const PLATFORM_WIDTH = 90;
const PLATFORM_HEIGHT = 12;
//decides platform dimensions and ammount of platforms

function generatePlatformtest(count = 3) {
  platforms = [];
  //ammount of platform, changeable

  let previous = {
    x: 200,
    y: height - 70,
    width: PLATFORM_WIDTH,
    height: PLATFORM_HEIGHT,
  };
  platforms.push(previous);
  //first platform is the same to then push into array

  for (let i = 1; i < count; i++) {
    const next = {
      x: constrain(previous.x + random(-110, 110), 0, width - PLATFORM_WIDTH),
      y: previous.y - random(100, 145),
      width: PLATFORM_WIDTH,
      height: PLATFORM_HEIGHT,
    };
    //keeps values within the canvas range, no off-screen platforms

    platforms.push(next);
    previous = next;
    //push platforms into array, moves to next platform
  }
}
