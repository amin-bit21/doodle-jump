let player;

let started = false; // false since the game didnt start yet
let gameOver = false; // true after the player falls once scrolling has begun
let hasScrolled = false; // tracks when falling off the screen should end the game

function setup() {
  createCanvas(500, 500);
  player = new Character(225, 380, 50, 50);
}

function draw() {
  // rectangular shape button
  background(240);
  if (!started || gameOver) {
    //!started checks if started is false
    fill(255);
    stroke(0);
    strokeWeight(2);
    rect(190, 225, 120, 50, 6);

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(18);
    text(gameOver ? "Restart" : "Start", 250, 250);
    //text() draws visible label text on the canvas, whereas console.log() only prints to the developer console.

    return;
  }
  //platform time

  //this is how the platforms actually move
  //if true, moves left untill it reaches the edge, then reverses direction
  for (const platform of platforms) {
    if (platform.moving) {
      platform.x += platform.speed * platform.direction;
      if (platform.x <= 0 || platform.x + platform.width >= width) {
        platform.x = constrain(platform.x, 0, width - platform.width);
        platform.direction *= -1;
      }
    }
  }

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
  //collision detect, bottom of player collision to the platform
  //player collides? continue jumping, changeable later if jumpings manual

  if (player.ypos + player.height >= height) {
    if (hasScrolled) {
      gameOver = true;
      return;
    }
    player.ypos = height - player.height;
    player.jump();
  }
  //before scrolling starts the bottom canvas is safe
  //scrolling starts -> unsafe, sends you to retry button

  //scroll screen up when player reaches around 40% of canvas height
  //moves players and platforms down
  if (player.ypos < height * 0.4) {
    hasScrolled = true;
    const scrollAmount = height * 0.4 - player.ypos;
    player.ypos += scrollAmount;
    for (const platform of platforms) {
      platform.y += scrollAmount;
    }
  }

  //this adds platforms above and removes the ones below
  while (platforms[platforms.length - 1].y > 0) {
    const topPlatform = platforms[platforms.length - 1];
    platforms.push(createPlatformAbove(topPlatform));
  }
  platforms = platforms.filter((platform) => platform.y < height + 50);

  //colors to differentiate platforms, moving are blue and stationary green
  for (const platform of platforms) {
    fill(platform.moving ? "skyblue" : "green");
    rect(platform.x, platform.y, platform.width, platform.height);
  }

  player.draw(); // end point
}

function mousePressed() {
  //same button, just in a different state, does the same thing
  if (
    (!started || gameOver) &&
    mouseX > 190 &&
    mouseX < 310 &&
    mouseY > 225 &&
    mouseY < 275
  ) {
    startGame();
  }
}

function startGame() {
  //resets everything, character pos. platforms and camera
  player = new Character(225, 380, 50, 50);
  started = true;
  gameOver = false;
  hasScrolled = false;
  generatePlatformtest();
}

let platforms = [];
const PLATFORM_WIDTH = 90;
const PLATFORM_HEIGHT = 12;
const MOVING_PLATFORM_CHANCE = 1 / 3;
//decides platform dimensions and ammount of platforms
//also the moving platform chance, changeable

function generatePlatformtest(count = 3) {
  //these are the starting platforms, first is always stationary
  platforms = [];
  //amount of platform, changeable

  let previous = {
    x: 200,
    y: height - 70,
    width: PLATFORM_WIDTH,
    height: PLATFORM_HEIGHT,
    moving: false,
  };
  platforms.push(previous);
  //first platform is the same to then push into array
  //non moving platform

  for (let i = 1; i < count; i++) {
    const next = createPlatformAbove(previous);
    platforms.push(next);
    previous = next;
  }
}

function createPlatformAbove(previous) {
  //this keeps each new platform within jump height and sometimes make it move
  return {
    x: constrain(previous.x + random(-110, 110), 0, width - PLATFORM_WIDTH),
    y: previous.y - random(100, 145),
    width: PLATFORM_WIDTH,
    height: PLATFORM_HEIGHT,
    moving: random() < MOVING_PLATFORM_CHANCE,
    direction: random() < 0.5 ? -1 : 1,
    speed: 2,
  };
}
