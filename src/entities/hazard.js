export class Hazard {
  constructor(x, y, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.width = 34;
    this.height = 34;

    this.speedX = speedX;
    this.speedY = speedY;

    this.markedForRemoval = false;
  }

  update(deltaTime) {
    const seconds = deltaTime / 1000;

    this.x += this.speedX * seconds;
    this.y += this.speedY * seconds;
  }

  draw(ctx) {
    ctx.save();

    ctx.fillStyle = "rgba(180, 55, 75, 0.18)";
    ctx.fillRect(this.x - 8, this.y - 8, this.width + 16, this.height + 16);

    ctx.fillStyle = "rgba(190, 65, 85, 0.85)";
    ctx.fillRect(this.x, this.y, this.width, this.height);

    ctx.restore();
  }

  checkCollision(player) {
    const closestX = Math.max(this.x, Math.min(player.x, this.x + this.width));
    const closestY = Math.max(this.y, Math.min(player.y, this.y + this.height));

    const dx = player.x - closestX;
    const dy = player.y - closestY;

    return dx * dx + dy * dy < player.radius * player.radius;
  }

  isOffscreen(renderer) {
    return (
      this.x < -100 ||
      this.x > renderer.width + 100 ||
      this.y < -100 ||
      this.y > renderer.height + 100
    );
  }
}