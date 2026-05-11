import { CONFIG } from "../core/config.js";

export class Player {
  constructor(renderer) {
    this.renderer = renderer;

    this.x = renderer.width / 2;
    this.y = renderer.height / 2;

    this.targetX = this.x;
    this.targetY = this.y;

    this.radius = 14;
    this.speed = 0.12;

    window.addEventListener("mousemove", (event) => {
      this.targetX = event.clientX;
      this.targetY = event.clientY;
    });
  }

  setSmoothness(value) {
    this.speed = value / 100;
  }

  update() {
    this.x += (this.targetX - this.x) * this.speed;
    this.y += (this.targetY - this.y) * this.speed;
  }

  draw(ctx) {
    const glow = ctx.createRadialGradient(
      this.x,
      this.y,
      2,
      this.x,
      this.y,
      42
    );

    glow.addColorStop(0, "rgba(120, 180, 255, 0.28)");
    glow.addColorStop(1, "rgba(120, 180, 255, 0)");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(190, 220, 255, 0.92)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(${CONFIG.colors.teal}, 0.85)`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}