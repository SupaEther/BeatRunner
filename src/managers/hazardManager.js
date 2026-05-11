import { Hazard } from "../entities/hazard.js";

export class HazardManager {
  constructor(renderer, healthManager, scoreManager) {
    this.renderer = renderer;
    this.healthManager = healthManager;
    this.scoreManager = scoreManager;

    this.hazards = [];

    this.spawnTimer = 0;
    this.spawnDelay = 1800;
  }

  update(deltaTime, player) {
    this.spawnTimer += deltaTime;

    if (this.spawnTimer >= this.spawnDelay) {
      this.spawnTimer = 0;
      this.spawn();
    }

    for (const hazard of this.hazards) {
      hazard.update(deltaTime);

      if (hazard.checkCollision(player)) {
        hazard.markedForRemoval = true;
        this.healthManager.takeDamage(1);
        this.scoreManager.resetCombo();
      }

      if (hazard.isOffscreen(this.renderer)) {
        hazard.markedForRemoval = true;
      }
    }

    this.hazards = this.hazards.filter((hazard) => !hazard.markedForRemoval);
  }

  spawn() {
    const side = Math.floor(Math.random() * 4);

    let x;
    let y;
    let speedX = 0;
    let speedY = 0;

    const speed = 95;

    if (side === 0) {
      x = -50;
      y = Math.random() * this.renderer.height;
      speedX = speed;
    } else if (side === 1) {
      x = this.renderer.width + 50;
      y = Math.random() * this.renderer.height;
      speedX = -speed;
    } else if (side === 2) {
      x = Math.random() * this.renderer.width;
      y = -50;
      speedY = speed;
    } else {
      x = Math.random() * this.renderer.width;
      y = this.renderer.height + 50;
      speedY = -speed;
    }

    this.hazards.push(new Hazard(x, y, speedX, speedY));
  }

  draw(ctx) {
    for (const hazard of this.hazards) {
      hazard.draw(ctx);
    }
  }
}