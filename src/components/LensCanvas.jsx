// src/components/LensCanvas.jsx
// Signature 3D lensing particle system — WebGL-level effect using Canvas 2D
// Creates a gravitational lens distortion effect with chromatic aberration

import React, { useRef, useEffect } from 'react';

export default function LensCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let animFrame;

    // Mouse state with spring physics
    let mouse = { x: width / 2, y: height / 2 };
    let lensX = width / 2, lensY = height / 2;
    let velX = 0, velY = 0;

    // Particle system
    const PARTICLE_COUNT = 180;
    const particles = [];

    class Particle {
      constructor() { this.reset(true); }

      reset(random = false) {
        this.x = random ? Math.random() * width : Math.random() * width;
        this.y = random ? Math.random() * height : -20;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 1.8 + 0.3;
        this.baseSize = this.size;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = Math.random() * 0.4 + 0.1;
        this.opacity = Math.random() * 0.7 + 0.2;
        this.baseOpacity = this.opacity;
        // Color in violet-cyan spectrum
        const hue = Math.random() < 0.5
          ? 260 + Math.random() * 40   // violet
          : 185 + Math.random() * 30;  // cyan
        this.hue = hue;
        this.sat = 80 + Math.random() * 20;
        this.lum = 60 + Math.random() * 30;
        this.distorted = false;
      }

      update() {
        // Move
        this.x += this.speedX;
        this.y += this.speedY;

        // Lensing gravity — particles near lens get pulled/pushed
        const dx = this.x - lensX;
        const dy = this.y - lensY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const lensRadius = 180;
        const lensStrength = 0.08;

        if (dist < lensRadius && dist > 0) {
          const force = (1 - dist / lensRadius) * lensStrength;
          const angle = Math.atan2(dy, dx);
          // Gravitational lensing: particles bend around the lens
          const bendX = Math.cos(angle + Math.PI * 0.5) * force * dist * 0.15;
          const bendY = Math.sin(angle + Math.PI * 0.5) * force * dist * 0.15;
          this.x += bendX;
          this.y += bendY;

          // Scale and brighten particles near lens
          const proximity = 1 - dist / lensRadius;
          this.size = this.baseSize * (1 + proximity * 2.5);
          this.opacity = Math.min(1, this.baseOpacity + proximity * 0.5);
          this.distorted = true;
        } else {
          this.size = this.baseSize;
          this.opacity = this.baseOpacity;
          this.distorted = false;
        }

        // Reset when off screen
        if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;

        if (this.distorted) {
          // Chromatic aberration: draw R, G, B offset copies
          const offset = this.size * 0.8;
          ctx.globalAlpha = this.opacity * 0.5;
          ctx.fillStyle = `hsla(350, 90%, 65%, 1)`;
          ctx.beginPath();
          ctx.arc(this.x - offset * 0.3, this.y, this.size * 0.7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `hsla(180, 90%, 65%, 1)`;
          ctx.beginPath();
          ctx.arc(this.x + offset * 0.3, this.y, this.size * 0.7, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = this.opacity;
        }

        // Main particle
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
        grad.addColorStop(0, `hsla(${this.hue}, ${this.sat}%, ${this.lum}%, 1)`);
        grad.addColorStop(1, `hsla(${this.hue}, ${this.sat}%, ${this.lum}%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    // Connection lines between nearby particles
    function drawConnections() {
      const MAX_DIST = 90;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.12;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = `hsla(260, 80%, 70%, 1)`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    // Lens visual — the glass orb
    function drawLens() {
      const r = 90;

      // Outer glow rings (chromatic)
      const rings = [
        { r: r + 40, color: 'rgba(124,106,247,0.04)', width: 30 },
        { r: r + 20, color: 'rgba(34,211,238,0.06)',  width: 20 },
        { r: r + 5,  color: 'rgba(124,106,247,0.10)', width: 10 },
      ];
      rings.forEach(ring => {
        ctx.save();
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.width;
        ctx.beginPath();
        ctx.arc(lensX, lensY, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Glass orb body
      const glassGrad = ctx.createRadialGradient(
        lensX - r * 0.25, lensY - r * 0.25, r * 0.05,
        lensX, lensY, r
      );
      glassGrad.addColorStop(0, 'rgba(200, 190, 255, 0.07)');
      glassGrad.addColorStop(0.3, 'rgba(124, 106, 247, 0.04)');
      glassGrad.addColorStop(0.7, 'rgba(34, 211, 238, 0.02)');
      glassGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.beginPath();
      ctx.arc(lensX, lensY, r, 0, Math.PI * 2);
      ctx.fillStyle = glassGrad;
      ctx.fill();
      ctx.restore();

      // Glass rim
      ctx.save();
      ctx.strokeStyle = 'rgba(124,106,247,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(lensX, lensY, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Specular highlight
      const spec = ctx.createRadialGradient(
        lensX - r * 0.35, lensY - r * 0.4, 0,
        lensX - r * 0.35, lensY - r * 0.4, r * 0.5
      );
      spec.addColorStop(0, 'rgba(255,255,255,0.12)');
      spec.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save();
      ctx.beginPath();
      ctx.arc(lensX, lensY, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = spec;
      ctx.fillRect(lensX - r, lensY - r, r * 2, r * 2);
      ctx.restore();
    }

    // Background nebula
    function drawNebula() {
      const nebulae = [
        { x: width * 0.15, y: height * 0.2, r: 300, color: 'rgba(124,106,247,0.04)' },
        { x: width * 0.8,  y: height * 0.7, r: 250, color: 'rgba(34,211,238,0.035)' },
        { x: width * 0.5,  y: height * 0.5, r: 200, color: 'rgba(244,114,182,0.025)' },
      ];
      nebulae.forEach(n => {
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        g.addColorStop(0, n.color);
        g.addColorStop(1, 'transparent');
        ctx.save();
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Background fill
      ctx.fillStyle = '#060608';
      ctx.fillRect(0, 0, width, height);

      // Nebula blobs
      drawNebula();

      // Spring physics for lens following mouse
      const spring = 0.06;
      const damping = 0.75;
      velX += (mouse.x - lensX) * spring;
      velY += (mouse.y - lensY) * spring;
      velX *= damping;
      velY *= damping;
      lensX += velX;
      lensY += velY;

      // Particles
      drawConnections();
      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });

      // Lens on top
      drawLens();

      animFrame = requestAnimationFrame(animate);
    }

    animate();

    // Mouse tracking
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    // Touch support
    const onTouchMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.touches[0].clientX - rect.left;
      mouse.y = e.touches[0].clientY - rect.top;
    };

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animFrame);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}
