import { CONFIG } from "../core/config.js";

export class AudioSystem {
  constructor() {
    this.audio = null;
    this.context = null;
    this.analyser = null;
    this.source = null;
    this.gainNode = null;
    this.frequencyData = null;
    this.started = false;
    this.volume = 0.35;
    this.onEnded = null;
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));

    if (this.gainNode) {
      this.gainNode.gain.value = this.volume;
    }

    if (this.audio) {
      this.audio.volume = this.volume;
    }
  }

  setOnEnded(callback) {
    this.onEnded = callback;
  }

  async start() {
    if (this.started) return;

    this.started = true;

    this.audio = new Audio(CONFIG.audio.musicPath);
    this.audio.loop = false;
    this.audio.volume = this.volume;

    this.audio.addEventListener("ended", () => {
      if (this.onEnded) {
        this.onEnded();
      }
    });

    this.context = new (window.AudioContext || window.webkitAudioContext)();

    this.analyser = this.context.createAnalyser();
    this.analyser.fftSize = CONFIG.audio.fftSize;

    this.gainNode = this.context.createGain();
    this.gainNode.gain.value = this.volume;

    const bufferLength = this.analyser.frequencyBinCount;
    this.frequencyData = new Uint8Array(bufferLength);

    this.source = this.context.createMediaElementSource(this.audio);

    this.source.connect(this.analyser);
    this.analyser.connect(this.gainNode);
    this.gainNode.connect(this.context.destination);

    await this.audio.play();
  }

  update() {
    if (!this.analyser || !this.frequencyData) return;
    this.analyser.getByteFrequencyData(this.frequencyData);
  }

  getFrequencyData() {
    return this.frequencyData;
  }

  getAverageFrequency(startIndex, endIndex) {
    if (!this.frequencyData) return 0;

    let sum = 0;
    let count = 0;

    for (let i = startIndex; i < endIndex; i++) {
      sum += this.frequencyData[i] || 0;
      count++;
    }

    return count === 0 ? 0 : sum / count;
  }
  stop() {
  if (this.audio) {
    this.audio.pause();
    this.audio.currentTime = 0;
  }

  this.started = false;
  }  
}