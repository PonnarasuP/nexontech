import { useEffect, useRef } from 'react';

interface SnowfallOverlayProps {
  active: boolean;
  theme: 'dark' | 'light';
}

interface ColorStop {
  dark: string;
  light: string;
}

const SNOW_COLORS: ColorStop[] = [
  { dark: '253, 224, 71', light: '202, 138, 4' },   // warm gold
  { dark: '163, 255, 18', light: '77, 158, 0' },    // festive lime
  { dark: '251, 113, 133', light: '225, 29, 72' },  // soft ruby
  { dark: '96, 165, 250', light: '37, 99, 235' },   // icy blue
  { dark: '253, 186, 116', light: '217, 119, 6' },  // warm amber
  { dark: '196, 181, 253', light: '124, 58, 237' }, // soft lavender
  { dark: '255, 255, 255', light: '100, 140, 186' }, // classic snow accent
];

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  depth: number;
  speedY: number;
  driftSpeed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: ColorStop;
}

function createFlake(width: number, height: number, scatterY: boolean): Snowflake {
  const depth = 0.28 + Math.random() * 0.72;
  const radius = 1.0 + depth * 2.9;
  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -12 - Math.random() * 40,
    radius,
    depth,
    speedY: 18 + depth * 46 + Math.random() * 14,
    driftSpeed: (Math.random() - 0.5) * 14 * depth,
    swayAmp: 12 + depth * 22 + Math.random() * 10,
    swayFreq: 0.45 + Math.random() * 0.75,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.26 + depth * 0.52,
    twinkleSpeed: 1.4 + Math.random() * 1.8, // gentle slow twinkle
    twinklePhase: Math.random() * Math.PI * 2,
    color: SNOW_COLORS[Math.floor(Math.random() * SNOW_COLORS.length)],
  };
}

export function SnowfallOverlay({ active, theme }: SnowfallOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Snowflake[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isHidden = document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 52 : width < 1024 ? 76 : 98;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true)
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      lastTime = performance.now();
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isHidden) {
        elapsed += dt;
        // Subtle global wind gust drifting slowly left/right
        const wind = Math.sin(elapsed * 0.22) * 14 + Math.cos(elapsed * 0.09) * 6;

        ctx.clearRect(0, 0, width, height);

        const isDark = theme === 'dark';

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.speedY * dt;
          f.x += (wind * f.depth + f.driftSpeed + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp * 0.45) * dt;

          // Wrap smoothly horizontally & recycle from top
          if (f.x < -16) f.x = width + 16;
          if (f.x > width + 16) f.x = -16;
          if (f.y > height + 16) {
            flakes[i] = createFlake(width, height, false);
            continue;
          }

          // Mild blinking/twinkle oscillating gently between 0.38 and 1.0 of base opacity
          const twinkle = 0.38 + 0.62 * (0.5 + 0.5 * Math.sin(elapsed * f.twinkleSpeed + f.twinklePhase));
          const baseAlpha = isDark ? f.opacity : f.opacity * 0.58;
          const alpha = baseAlpha * twinkle;
          const rgb = isDark ? f.color.dark : f.color.light;

          const glowRadius = f.radius * (1.35 + twinkle * 0.45);
          const grad = ctx.createRadialGradient(
            f.x,
            f.y,
            0,
            f.x,
            f.y,
            glowRadius
          );
          grad.addColorStop(0, `rgba(${isDark ? '255, 255, 255' : rgb}, ${alpha})`);
          grad.addColorStop(0.4, `rgba(${rgb}, ${alpha * 0.85})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [active, theme]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="nt-no-print pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
