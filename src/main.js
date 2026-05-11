import { AudioSystem } from "./systems/audio.js";
import { Renderer } from "./rendering/renderer.js";
import { Game } from "./core/game.js";
import { Player } from "./entities/player.js";
import { CollectibleManager } from "./managers/collectibleManager.js";
import { BeatClock } from "./systems/beatClock.js";
import { ScoreManager } from "./systems/scoreManager.js";
import { HazardManager } from "./managers/hazardManager.js";
import { HealthManager } from "./systems/healthManager.js";

const canvas = document.getElementById("gameCanvas");

const startScreen = document.getElementById("startScreen");
const endScreen = document.getElementById("endScreen");

const startBtn = document.getElementById("startBtn");
const replayBtn = document.getElementById("replayBtn");

const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");

const smoothSlider = document.getElementById("smoothSlider");
const smoothValue = document.getElementById("smoothValue");

const finalScore = document.getElementById("finalScore");
const finalCombo = document.getElementById("finalCombo");
const finalRank = document.getElementById("finalRank");

const renderer = new Renderer(canvas);
const audioSystem = new AudioSystem();
const player = new Player(renderer);

const beatClock = new BeatClock(140);
const scoreManager = new ScoreManager();
const healthManager = new HealthManager(3);

const collectibleManager = new CollectibleManager(
  renderer,
  beatClock,
  scoreManager
);

let game;

const hazardManager = new HazardManager(
  renderer,
  healthManager,
  scoreManager
);

function getRank(score) {
  if (score >= 5000) return "S";
  if (score >= 3000) return "A";
  if (score >= 1500) return "B";
  return "C";
}

function showEndScreen() {
  if (game) {
    game.end();
  }
  audioSystem.stop();

  finalScore.textContent = scoreManager.score;
  finalCombo.textContent = scoreManager.maxCombo;
  finalRank.textContent = getRank(scoreManager.score);

  endScreen.classList.remove("hidden");
}

game = new Game(
  renderer,
  audioSystem,
  player,
  beatClock,
  collectibleManager,
  scoreManager,
  hazardManager,
  healthManager,
  showEndScreen
);

audioSystem.setOnEnded(showEndScreen);

if (volumeSlider && volumeValue) {
  volumeSlider.addEventListener("input", () => {
    const percent = volumeSlider.value;
    const volume = Number(percent) / 100;

    volumeValue.textContent = `${percent}%`;
    audioSystem.setVolume(volume);
  });
}

if (smoothSlider && smoothValue) {
  smoothSlider.addEventListener("input", () => {
    const value = Number(smoothSlider.value);

    smoothValue.textContent = `${value}%`;
    player.setSmoothness(value);
  });

  player.setSmoothness(Number(smoothSlider.value));
}

startBtn.addEventListener("click", async () => {
  startScreen.classList.add("hidden");

  game.start();

  try {
    await audioSystem.start();
  } catch (error) {
    console.warn("Audio failed, but game is still running.", error);
  }
});

replayBtn.addEventListener("click", () => {
  window.location.reload();
});

function loop() {
  requestAnimationFrame(loop);

  game.update();
  game.draw();
}

loop();