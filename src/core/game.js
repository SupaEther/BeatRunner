export class Game {
  constructor(
    renderer,
    audioSystem,
    player,
    beatClock,
    collectibleManager,
    scoreManager,
    hazardManager,
    healthManager,
    onGameOver
  ) {
    this.renderer = renderer;
    this.audioSystem = audioSystem;
    this.player = player;
    this.beatClock = beatClock;
    this.collectibleManager = collectibleManager;
    this.scoreManager = scoreManager;
    this.hazardManager = hazardManager;
    this.healthManager = healthManager;
    this.onGameOver = onGameOver;

    this.running = false;
    this.ended = false;
    this.lastTime = performance.now();
  }

  start() {
    this.running = true;
    this.ended = false;
    this.lastTime = performance.now();

    if (this.beatClock) {
      this.beatClock.start();
    }
  }

  end() {
    this.running = false;
    this.ended = true;
  }

  update() {
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;

    if (!this.running) return;

    this.audioSystem.update();
    this.player.update();

    this.collectibleManager.update(deltaTime, this.player);
    this.hazardManager.update(deltaTime, this.player);

    this.scoreManager.update(deltaTime);

    if (this.healthManager.isDead()) {
      this.end();

      if (this.onGameOver) {
        this.onGameOver();
      }
    }
  }

  draw() {
    this.renderer.clear();

    if (!this.running && !this.ended) return;

    this.renderer.drawAudioVisualizer(this.audioSystem);

    this.collectibleManager.draw(this.renderer.ctx);
    this.hazardManager.draw(this.renderer.ctx);

    this.player.draw(this.renderer.ctx);

    this.scoreManager.draw(this.renderer.ctx);
    this.healthManager.draw(this.renderer.ctx);
  }
}