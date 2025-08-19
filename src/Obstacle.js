import { Sprite } from "kontra";
import { Player } from "./Player";
import { Spriteable } from "./Spriteable";

export class Obstacle extends Spriteable {
  constructor({ x, y, width, height, color }) {
    super();
    this.sprite = Sprite({ x, y, width, height, color });
    this.player = new Player();
  }

  update() {
    const obstacleEndX = this.sprite.x + this.sprite.width;
    const obstacleEndY = this.sprite.y + this.sprite.height;
    if (
      this.player.xEnd > this.sprite.x &&
      this.player.nextX < this.sprite.x + this.sprite.width &&
      this.player.yEnd >= this.sprite.y &&
      this.player.nextY < this.sprite.y + this.sprite.height
    ) {
      if (this.player.speedX > 0) {
        this.player.nextX = this.player.sprite.x;
      }
      if (this.player.speedY > 0) {
        this.player.nextY = this.player.sprite.y;
      }
    }

    if (
      this.player.nextX < obstacleEndX &&
      this.player.xEnd > this.sprite.x &&
      this.player.nextY < obstacleEndY &&
      this.player.yEnd > this.sprite.y
    ) {
      if (this.player.speedX < 0) {
        this.player.nextX = this.player.sprite.x;
      }
      if (this.player.speedY < 0) {
        this.player.nextY = this.player.sprite.y;
      }
    }
  }
}
