// js/starfield.js - Starfield background animation

class Starfield {
  constructor() {
    this.canvas = document.getElementById("starfield");
    this.ctx = this.canvas.getContext("2d");
    this.stars = [];
    this.shootingStars = [];
    this.animationId = null;

    this.init();
  }

  init() {
    this.resizeCanvas();
    this.createStars(150);
    this.bindEvents();
    this.animate();
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener("resize", () => {
      this.resizeCanvas();
      this.createStars(150); // Recreate stars on resize
    });
  }

  createStars(count) {
    this.stars = [];
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.01,
        brightness: Math.random() * 0.5 + 0.5,
      });
    }
  }

  createShootingStar() {
    this.shootingStars.push({
      x: Math.random() * this.canvas.width,
      y: Math.random() * (this.canvas.height / 2), // Top half of screen
      length: Math.random() * 80 + 100,
      speed: Math.random() * 6 + 4,
      opacity: 1,
      angle: Math.random() * 0.5 + 0.2, // Slight downward angle
    });
  }

  drawStars() {
    this.stars.forEach((star) => {
      star.alpha += star.speed;

      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

      // Create twinkling effect
      const brightness = star.brightness * (0.5 + 0.5 * Math.sin(star.alpha));
      this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
      this.ctx.fill();

      // Add subtle glow for larger stars
      if (star.radius > 1) {
        this.ctx.beginPath();
        this.ctx.arc(star.x, star.y, star.radius * 2, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.1})`;
        this.ctx.fill();
      }
    });
  }

  drawShootingStars() {
    this.shootingStars.forEach((star, index) => {
      const gradient = this.ctx.createLinearGradient(
        star.x,
        star.y,
        star.x + star.length,
        star.y + star.length * star.angle
      );

      gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
      gradient.addColorStop(0.5, `rgba(0, 230, 118, ${star.opacity * 0.8})`);
      gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

      this.ctx.beginPath();
      this.ctx.moveTo(star.x, star.y);
      this.ctx.lineTo(star.x + star.length, star.y + star.length * star.angle);
      this.ctx.strokeStyle = gradient;
      this.ctx.lineWidth = 2;
      this.ctx.stroke();

      // Add a bright head to the shooting star
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, 2, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      this.ctx.fill();

      // Update position and opacity
      star.x += star.speed;
      star.y += star.speed * star.angle;
      star.opacity -= 0.008;

      // Remove shooting star when it fades out
      if (star.opacity <= 0) {
        this.shootingStars.splice(index, 1);
      }
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw background stars
    this.drawStars();

    // Draw shooting stars
    this.drawShootingStars();

    // Occasionally create a shooting star
    if (Math.random() < 0.003) {
      this.createShootingStar();
    }

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    window.removeEventListener("resize", this.resizeCanvas);
  }
}

// Initialize starfield when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const starfield = new Starfield();

  // Store reference for potential cleanup
  window.starfieldInstance = starfield;
});
