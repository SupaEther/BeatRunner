import { CONFIG } from "../core/config.js";

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width;
    this.canvas.height = this.height;

    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  clear() {
    this.ctx.fillStyle = CONFIG.colors.background;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawAudioVisualizer(audioSystem) {
    const frequencyData = audioSystem.getFrequencyData();
    if (!frequencyData) return;

    const bass = audioSystem.getAverageFrequency(0, 12) / 255;
    const mids = audioSystem.getAverageFrequency(12, 48) / 255;
    const highs = audioSystem.getAverageFrequency(48, 96) / 255;

    this.drawCenterGlow(bass);
    this.drawBottomBars(frequencyData);
    this.drawSoftRings(mids, highs);
  }

  drawCenterGlow(bassPulse) {
    const ctx = this.ctx;

    const glowRadius = 120 + bassPulse * 80;
    const alpha = 0.10 + bassPulse * 0.08;

    const gradient = ctx.createRadialGradient(
      this.width / 2,
      this.height / 2,
      20,
      this.width / 2,
      this.height / 2,
      glowRadius
    );

    gradient.addColorStop(0, `rgba(${CONFIG.colors.purple}, ${alpha})`);
    gradient.addColorStop(1, `rgba(${CONFIG.colors.purple}, 0)`);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.width / 2, this.height / 2, glowRadius, 0, Math.PI * 2);
    ctx.fill();
  }

  drawBottomBars(frequencyData) {
    const ctx = this.ctx;
    const barCount = 48;
    const barWidth = this.width / barCount;

    for (let i = 0; i < barCount; i++) {
      const value = frequencyData[i] / 255;
      const barHeight = 20 + value * 90;
      const alpha = 0.18 + value * 0.25;

      ctx.fillStyle = `rgba(${CONFIG.colors.blue}, ${alpha})`;

      ctx.fillRect(
        i * barWidth,
        this.height - barHeight,
        barWidth - 3,
        barHeight
      );
    }
  }

  drawSoftRings(midPulse, highPulse) {
    const ctx = this.ctx;

    ctx.lineWidth = 2;

    ctx.strokeStyle = `rgba(${CONFIG.colors.purple}, ${0.08 + midPulse * 0.12})`;
    ctx.beginPath();
    ctx.arc(this.width / 2, this.height / 2, 180 + midPulse * 60, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(${CONFIG.colors.teal}, ${0.06 + highPulse * 0.10})`;
    ctx.beginPath();
    ctx.arc(this.width / 2, this.height / 2, 260 + highPulse * 50, 0, Math.PI * 2);
    ctx.stroke();
  }
}