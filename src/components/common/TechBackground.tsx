import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  color: string;
  pulsePhase: number;
  pulseSpeed: number;
}

const PARTICLE_COLORS_DARK = [
  '#10b981', // Emerald (.NET / C# / Node)
  '#06b6d4', // Cyan (React / Tailwind)
  '#3b82f6', // Blue (TypeScript / Docker)
  '#8b5cf6', // Violet (ASP.NET / Redux)
  '#f59e0b', // Amber (SQL / JS)
];

const PARTICLE_COLORS_LIGHT = [
  '#059669', // Emerald
  '#0891b2', // Cyan
  '#2563eb', // Blue
  '#7c3aed', // Violet
  '#d97706', // Amber
];

export function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationId: number | null = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isDark = resolvedTheme === 'dark';
    const colors = isDark ? PARTICLE_COLORS_DARK : PARTICLE_COLORS_LIGHT;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Handle high DPI screens for crisp rendering
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initParticles();
      if (prefersReducedMotion) {
        render(false);
      }
    };

    // Calculate dynamic particle count based on screen size
    let particles: Particle[] = [];
    const isSmallScreen = () => width < 640;
    const initParticles = () => {
      const area = width * height;
      const count = isSmallScreen()
        ? Math.min(Math.max(Math.floor(area / 28000), 12), 18)
        : Math.min(Math.max(Math.floor(area / 20000), 28), 70);
      particles = [];

      for (let i = 0; i < count; i++) {
        const color = colors[i % colors.length];
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          baseRadius: Math.random() * 1.5 + 1.2,
          radius: 1.5,
          color,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.02,
        });
      }
    };

    // Interactive mouse state with smooth spring physics
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    // Initial sizing
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    initParticles();

    // Distance thresholds
    const connectionDist = 120;
    const connectionDistSq = connectionDist * connectionDist;
    const mouseRadius = 160;
    const mouseRadiusSq = mouseRadius * mouseRadius;

    const render = (shouldAnimate = true) => {
      ctx.clearRect(0, 0, width, height);

      if (document.hidden && shouldAnimate) {
        animationId = requestAnimationFrame(() => render(true));
        return;
      }

      // Smooth mouse position lerping
      if (shouldAnimate && mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.12;
        mouse.y += (mouse.targetY - mouse.y) * 0.12;

        // Ambient interactive cursor spotlight
        const glowRadius = 180;
        const radialGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          glowRadius
        );

        if (isDark) {
          radialGrad.addColorStop(0, 'rgba(16, 185, 129, 0.06)');
          radialGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.025)');
          radialGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
        } else {
          radialGrad.addColorStop(0, 'rgba(4, 120, 87, 0.04)');
          radialGrad.addColorStop(0.5, 'rgba(14, 116, 144, 0.02)');
          radialGrad.addColorStop(1, 'rgba(14, 116, 144, 0)');
        }

        ctx.fillStyle = radialGrad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (shouldAnimate) {
          // Organic position drift
          p.x += p.vx;
          p.y += p.vy;

          // Bounce gently off boundaries
          if (p.x < 0) {
            p.x = 0;
            p.vx = Math.abs(p.vx);
          } else if (p.x > width) {
            p.x = width;
            p.vx = -Math.abs(p.vx);
          }

          if (p.y < 0) {
            p.y = 0;
            p.vy = Math.abs(p.vy);
          } else if (p.y > height) {
            p.y = height;
            p.vy = -Math.abs(p.vy);
          }

          // Breathing pulse animation
          p.pulsePhase += p.pulseSpeed;
          p.radius = p.baseRadius + Math.sin(p.pulsePhase) * 0.5;
        }

        // Interactive mouse reaction (soft elastic repulsion)
        if (shouldAnimate && mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseRadiusSq) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / mouseRadius) * 1.8;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;

            // Draw interactive connector beam to cursor
            const mouseLineAlpha = (1 - dist / mouseRadius) * (isDark ? 0.35 : 0.25);
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${mouseLineAlpha})`
              : `rgba(8, 145, 178, ${mouseLineAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Connect nearby particles with subtle cyber filament lines (skipped on small screens to save battery)
        if (!isSmallScreen()) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < connectionDistSq) {
              const dist = Math.sqrt(distSq);
              const alpha = (1 - dist / connectionDist) * (isDark ? 0.18 : 0.12);
              ctx.strokeStyle = isDark
                ? `rgba(148, 163, 184, ${alpha})`
                : `rgba(100, 116, 139, ${alpha})`;
              ctx.lineWidth = 0.65;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }

        // Render particle point with glowing halo
        ctx.fillStyle = p.color;
        ctx.globalAlpha = isDark ? 0.75 : 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle outer glow for larger particles in dark mode
        if (isDark && p.baseRadius > 2.0) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.15;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1.0;
      }

      if (shouldAnimate) {
        animationId = requestAnimationFrame(() => render(true));
      }
    };

    if (prefersReducedMotion) {
      render(false);
    } else {
      animationId = requestAnimationFrame(() => render(true));
    }

    return () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 select-none opacity-65 transition-opacity duration-700"
    />
  );
}
