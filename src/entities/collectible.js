export class Collectible {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 12;
    this.collected = false;
    this.expired = false;

    this.age = 0;
    this.lifetime = 2000;
  }

  update(deltaTime) {
    this.age += deltaTime;

    if (this.age >= this.lifetime) {
      this.expired = true;
    }
  }

  draw(ctx) {
    const lifePercent = 1 - this.age / this.lifetime;
    const safeAlpha = Math.max(0.08, lifePercent * 0.28);

    const glow = ctx.createRadialGradient(
      this.x,
      this.y,
      2,
      this.x,
      this.y,
      34
    );

    glow.addColorStop(0, `rgba(150, 120, 255, ${safeAlpha})`);
    glow.addColorStop(1, "rgba(150, 120, 255, 0)");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(160, 130, 255, ${Math.max(0.25, lifePercent)})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  checkCollision(player) {
    const dx = this.x - player.x;
    const dy = this.y - player.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    return distance < this.radius + player.radius;
  }
}