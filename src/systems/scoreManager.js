export class ScoreManager {
  constructor() {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.multiplier = 1;
    this.lastRating = "";
    this.ratingTimer = 0;
  }

  addHit(rating) {
    this.combo++;

    if (this.combo >= 12) {
      this.multiplier = 3;
    } else if (this.combo >= 5) {
      this.multiplier = 2;
    } else {
      this.multiplier = 1;
    }

    this.score += rating.points * this.multiplier;
    this.maxCombo = Math.max(this.maxCombo, this.combo);

    this.lastRating = rating.label;
    this.ratingTimer = 700;
  }

  resetCombo() {
    this.combo = 0;
    this.multiplier = 1;
  }

  update(deltaTime) {
    if (this.ratingTimer > 0) {
      this.ratingTimer -= deltaTime;
    } else {
      this.lastRating = "";
    }
  }

  draw(ctx) {
    ctx.save();

    ctx.fillStyle = "rgba(230, 235, 255, 0.92)";
    ctx.font = "22px Arial";
    ctx.fillText(`Score: ${this.score}`, 24, 36);

    ctx.fillStyle = "rgba(155, 166, 255, 0.92)";
    ctx.font = "18px Arial";
    ctx.fillText(`Combo: ${this.combo}x`, 24, 64);
    ctx.fillText(`Multiplier: x${this.multiplier}`, 24, 90);

    if (this.lastRating) {
      ctx.fillStyle = "rgba(120, 220, 210, 0.92)";
      ctx.font = "26px Arial";
      ctx.textAlign = "center";
      ctx.fillText(this.lastRating, window.innerWidth / 2, 90);
    }

    ctx.restore();
  }
}