import { keyPressed, Sprite } from "kontra";
import { canvas } from "./init";
import { Spriteable } from "./Spriteable";

export class Player extends Spriteable {
  WIDTH = 20;
  HEIGTH = 10;
  SPEED = 2;
  SPEED_REDUCTION = 1;
  nextX = canvas.width - this.WIDTH; // starting x;y position of the sprite
  nextY = canvas.height - this.HEIGTH; // starting x;y position of the sprite

  constructor() {
    super();
    if (Player.instance) {
      return Player.instance;
    }
    this.sprite = Sprite({
      x: canvas.width - this.WIDTH, // starting x,y position of the sprite
      y: canvas.height - this.HEIGTH,
      color: "black", // fill color of the sprite rectangle
      width: this.WIDTH, // width and height of the sprite rectangle
      height: this.HEIGTH,
    });

    Player.instance = this;
  }

  update() {
    this.speedY = 0;
    this.speedX = 0;
    this.speedReduxeX = 0;
    this.speedReduxeY = 0;

    if (keyPressed("w")) {
      this.speedY -= this.SPEED;
      this.speedReduxeX = this.SPEED_REDUCTION;
    }
    if (keyPressed("s")) {
      this.speedY += this.SPEED;
      this.speedReduxeX = this.SPEED_REDUCTION;
    }
    if (keyPressed("d")) {
      this.speedX += this.SPEED;
      this.speedReduxeY = this.SPEED_REDUCTION;
    }
    if (keyPressed("a")) {
      this.speedX -= this.SPEED;
      this.speedReduxeY = this.SPEED_REDUCTION;
    }

    this.nextX =
      this.sprite.x +
      this.speedX +
      (this.speedX > 0
        ? -this.speedReduxeX
        : this.speedX < 0
          ? this.speedReduxeX
          : 0);
    this.nextY =
      this.sprite.y +
      this.speedY +
      (this.speedY > 0
        ? -this.speedReduxeY
        : this.speedY < 0
          ? this.speedReduxeY
          : 0);

    this.xEnd = this.nextX + this.sprite.width;
    this.yEnd = this.nextY + this.sprite.height;
  }

  updateSprite() {
    if (this.nextX && this.nextY) {
      this.sprite.x = this.nextX;
      this.sprite.y = this.nextY;
    }
    this.sprite.update();
  }
}
