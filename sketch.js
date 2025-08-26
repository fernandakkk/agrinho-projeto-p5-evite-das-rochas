let player;
let fruits = [];
let obstacles = [];
let score = 0;

function setup() {
  createCanvas(600, 400);
  player = new Player();
}

function draw() {
  background(200, 255, 200);

  // Atualiza e desenha o jogador
  player.update();
  player.show();

  // Atualiza e desenha frutas
  if (frameCount % 60 === 0) {
    fruits.push(new Fruit());
  }
  for (let i = fruits.length - 1; i >= 0; i--) {
    fruits[i].update();
    fruits[i].show();
    if (fruits[i].offScreen()) {
      fruits.splice(i, 1);
    }
    if (fruits[i].hits(player)) {
      score += 10;
      fruits.splice(i, 1);
    }
  }

  // Atualiza e desenha obstáculos
  if (frameCount % 100 === 0) {
    obstacles.push(new Obstacle());
  }
  for (let i = obstacles.length - 1; i >= 0; i--) {
    let obstacle = obstacles[i]; // Acessar o obstáculo de forma segura
    if (obstacle) { // Verifica se o obstáculo existe
      obstacle.update();
      obstacle.show();
      if (obstacle.offScreen()) {
        obstacles.splice(i, 1);
      }
      if (obstacle.hits(player)) {
        noLoop();  // O jogo para se o jogador atingir um obstáculo
        textSize(32);
        fill(255, 0, 0);
        text("Game Over", width / 2 - 100, height / 2);
      }
    }
  }

  // Exibe a pontuação
  textSize(24);
  fill(0);
  text("Score: " + score, 10, 30);
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    player.setDir(-1);
  } else if (keyCode === RIGHT_ARROW) {
    player.setDir(1);
  }
}

function keyReleased() {
  player.setDir(0);
}

class Player {
  constructor() {
    this.x = width / 2;
    this.y = height - 50;
    this.width = 50;
    this.height = 50;
    this.xdir = 0;
  }

  setDir(dir) {
    this.xdir = dir;
  }

  update() {
    this.x += this.xdir * 5;
    this.x = constrain(this.x, 0, width - this.width);
  }

  show() {
    fill(0, 255, 0);
    rect(this.x, this.y, this.width, this.height);
  }
}

class Fruit {
  constructor() {
    this.x = random(width);
    this.y = 0;
    this.size = 30;
  }

  update() {
    this.y += 5;
  }

  show() {
    fill(255, 0, 0);
    ellipse(this.x, this.y, this.size);
  }

  offScreen() {
    return this.y > height;
  }

  hits(player) {
    // Checando se as caixas de colisão dos dois objetos se sobrepõem
    return (
      this.x + this.size / 2 > player.x &&
      this.x - this.size / 2 < player.x + player.width &&
      this.y + this.size / 2 > player.y &&
      this.y - this.size / 2 < player.y + player.height
    );
  }
}

class Obstacle {
  constructor() {
    this.x = random(width);
    this.y = 0;
    this.size = 40;
  }

  update() {
    this.y += 6;
  }

  show() {
    fill(100);
    rect(this.x, this.y, this.size, this.size);
  }

  offScreen() {
    return this.y > height;
  }

  hits(player) {
    // Verificando colisão com a bounding box do jogador
    return (
      this.x + this.size > player.x &&
      this.x < player.x + player.width &&
      this.y + this.size > player.y &&
      this.y < player.y + player.height
    );
  }
}
