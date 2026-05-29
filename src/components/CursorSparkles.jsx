import React, { useEffect, useRef } from 'react';

const SPARKLE_COLORS = ['#ff79c6', '#ffb86c', '#bd93f9', '#ff5555', '#f1fa8c', '#ff73a9'];

export default function CursorSparkles() {
  const canvasRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 3;
        this.color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
        this.speedX = (Math.random() - 0.5) * 2;
        this.speedY = (Math.random() - 0.5) * 2 - 0.5; // slight drift up
        this.life = 1; // opacity from 1 to 0
        this.decay = Math.random() * 0.02 + 0.015;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.angle += this.spin;
      }

      draw(context) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.angle);
        context.fillStyle = this.color;
        context.globalAlpha = this.life;
        context.shadowBlur = 10;
        context.shadowColor = this.color;

        // Draw 4-point star
        context.beginPath();
        for (let i = 0; i < 4; i++) {
          context.lineTo(0, -this.size);
          context.rotate(Math.PI / 2);
          context.lineTo(0, -this.size * 0.35);
          context.rotate(Math.PI / 2);
        }
        context.closePath();
        context.fill();
        context.restore();
      }
    }

    const addParticles = (x, y, count = 2) => {
      for (let i = 0; i < count; i++) {
        particles.current.push(new Particle(x, y));
      }
    };

    const handleMouseMove = (e) => {
      addParticles(e.clientX, e.clientY, 2);
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        addParticles(e.touches[0].clientX, e.touches[0].clientY, 2);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];
        p.update();
        if (p.life <= 0) {
          particles.current.splice(i, 1);
        } else {
          p.draw(ctx);
        }
      }

      // Limit particle count
      if (particles.current.length > 150) {
        particles.current.shift();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
    />
  );
}
