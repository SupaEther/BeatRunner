import { Collectible } from "../entities/collectible.js";

export class CollectibleManager {
  constructor(renderer, beatClock, scoreManager) {
    this.renderer = renderer;
    this.beatClock = beatClock;
    this.scoreManager = scoreManager;

    this.collectibles = [];

    this.spawnTimer = 0;
    this.spawnDelay = 900;
  }

  update(deltaTime, player) {
    this.spawnTimer += deltaTime;

    if (this.spawnTimer >= this.spawnDelay) {
      this.spawnTimer = 0;
      this.spawn();
    }

    for (const collectible of this.collectibles) {
      collectible.update(deltaTime);

      if (collectible.expired) {
        this.scoreManager.resetCombo();
        continue;
      }

      if (collectible.checkCollision(player)) {
        collectible.collected = true;

        const rating = this.beatClock.getHitRating();
        this.scoreManager.addHit(rating);
      }
    }

    this.collectibles = this.collectibles.filter(
      (collectible) => !collectible.collected && !collectible.expired
    );
  }

  spawn() {
    const padding = 90;

    const x = padding + Math.random() * (this.renderer.width - padding * 2);
    const y = padding + Math.random() * (this.renderer.height - padding * 2);

    this.collectibles.push(new Collectible(x, y));
  }

  draw(ctx) {
    for (const collectible of this.collectibles) {
      collectible.draw(ctx);
    }
  }
}