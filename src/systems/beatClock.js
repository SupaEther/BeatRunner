export class BeatClock {
  constructor(bpm = 140) {
    this.bpm = bpm;
    this.beatLengthMs = 60000 / bpm;
    this.startTime = 0;
    this.running = false;
  }

  start() {
    this.startTime = performance.now();
    this.running = true;
  }

  getSongTimeMs() {
    if (!this.running) return 0;
    return performance.now() - this.startTime;
  }

  getCurrentBeatIndex() {
    return Math.floor(this.getSongTimeMs() / this.beatLengthMs);
  }

  getTimingAccuracy() {
    const songTime = this.getSongTimeMs();
    const nearestBeat = Math.round(songTime / this.beatLengthMs);
    const nearestBeatTime = nearestBeat * this.beatLengthMs;

    return Math.abs(songTime - nearestBeatTime);
  }

  getHitRating() {
    const offset = this.getTimingAccuracy();

    if (offset <= 80) {
      return { label: "Perfect", points: 150 };
    }

    if (offset <= 160) {
      return { label: "Good", points: 100 };
    }

    return { label: "Okay", points: 50 };
  }
}