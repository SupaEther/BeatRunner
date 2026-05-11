export class HealthManager {
  constructor(maxHealth = 3) {
    this.maxHealth = maxHealth;
    this.health = maxHealth;
  }

  takeDamage(amount) {
    this.health -= amount;

    if (this.health < 0) {
      this.health = 0;
    }
  }

  isDead() {
    return this.health <= 0;
  }

  draw(ctx) {
    ctx.save();

    ctx.fillStyle = "rgba(230, 235, 255, 0.92)";
    ctx.font = "20px Arial";
    ctx.fillText(`Health: ${this.health}/${this.maxHealth}`, 24, 118);

    ctx.restore();
  }
}