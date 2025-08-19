import { Sprite, keyPressed, GameLoop } from "kontra";
import { canvas } from "./init";
import { Obstacle } from "./Obstacle";
import { Player } from "./Player";

let enemy = Sprite({
  x: 40, // starting x,y position of the sprite
  y: 40,
  color: "white", // fill color of the sprite rectangle
  width: 20, // width and height of the sprite rectangle
  height: 20,
  dx: 1,
});

let OBSTACLE_SIZE = 30;

const obstacles = [
  new Obstacle({
    x: canvas.width / 2 - OBSTACLE_SIZE, // starting x,y position of the sprite
    y: canvas.height / 2 - OBSTACLE_SIZE, // starting x,y position of the sprite
    color: "red", // fill color of the sprite rectangle
    width: OBSTACLE_SIZE, // width and height of the sprite rectangle
    height: OBSTACLE_SIZE,
  }),
  new Obstacle({
    x: canvas.width / 3 - OBSTACLE_SIZE, // starting x,y position of the sprite
    y: canvas.height / 3 - OBSTACLE_SIZE, // starting x,y position of the sprite
    color: "red", // fill color of the sprite rectangle
    width: OBSTACLE_SIZE, // width and height of the sprite rectangle
    height: OBSTACLE_SIZE,
  }),
];

const player = new Player();

let loop = GameLoop({
  // create the main game loop
  update: function () {
    player.update();
    obstacles.forEach((obs) => obs.update());

    player.updateSprite();
    // wrap the sprites position when it reaches
    // the edge of the screen
    if (enemy.x > canvas.width - 40 || enemy.x < 40) {
      enemy.dx *= -1;
    }
    // update the game state
    enemy.update();
  },
  render: function () {
    // render the game state
    player.render();
    obstacles.forEach((obs) => obs.render());
    enemy.render();
  },
});

loop.start(); // start the game
