'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * PetalCanvas ΓÇö Floating rose & tulip petals
 * GPU-accelerated canvas animation with wind simulation.
 * Respects prefers-reduced-motion.
 */

interface Petal {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  type: 'rose' | 'tulip';
  wobblePhase: number;
  wobbleSpeed: number;
}

const PETAL_COLORS = [
  'rgba(232, 196, 196, 0.6)',  // blush pink
  'rgba(201, 169, 166, 0.5)',  // dusty rose
  'rgba(229, 196, 161, 0.5)',  // tulip peach
  'rgba(245, 239, 230, 0.6)',  // cream
  'rgba(212, 188, 145, 0.4)',  // champagne
  'rgba(181, 196, 168, 0.3)',  // sage green (rare leaf)
];

function createPetal(canvasWidth: number, canvasHeight: number): Petal {
  return {
    x: Math.random() * canvasWidth,
    y: -20 - Math.random() * 100,
    size: 6 + Math.random() * 10,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 1.5,
    speedY: 0.3 + Math.random() * 0.6,
    speedX: (Math.random() - 0.5) * 0.4,
    opacity: 0.3 + Math.random() * 0.4,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    type: Math.random() > 0.4 ? 'rose' : 'tulip',
    wobblePhase: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.01 + Math.random() * 0.02,
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, petal: Petal) {
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate((petal.rotation * Math.PI) / 180);
  ctx.globalAlpha = petal.opacity;

  if (petal.type === 'rose') {
    // Rose petal shape ΓÇö rounded teardrop
    ctx.beginPath();
    ctx.moveTo(0, -petal.size / 2);
    ctx.bezierCurveTo(
      petal.size / 2, -petal.size / 2,
      petal.size / 2, petal.size / 3,
      0, petal.size / 2
    );
    ctx.bezierCurveTo(
      -petal.size / 2, petal.size / 3,
      -petal.size / 2, -petal.size / 2,
      0, -petal.size / 2
    );
    ctx.fillStyle = petal.color;
    ctx.fill();
  } else {
    // Tulip petal shape ΓÇö elongated oval
    ctx.beginPath();
    ctx.ellipse(0, 0, petal.size / 3, petal.size / 1.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = petal.color;
    ctx.fill();
  }

  ctx.restore();
}

export default function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const animationRef = useRef<number>(0);
  const reducedMotion = useRef(false);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petalsRef.current.forEach((petal) => {
      // Wind simulation with sine wobble
      petal.wobblePhase += petal.wobbleSpeed;
      petal.x += petal.speedX + Math.sin(petal.wobblePhase) * 0.3;
      petal.y += petal.speedY;
      petal.rotation += petal.rotationSpeed;

      // Fade at edges
      if (petal.y > canvas.height - 100) {
        petal.opacity *= 0.98;
      }

      drawPetal(ctx, petal);

      // Recycle petal when off-screen
      if (petal.y > canvas.height + 20 || petal.opacity < 0.02) {
        Object.assign(petal, createPetal(canvas.width, canvas.height));
      }
    });

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Check reduced motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mq.matches;
    if (mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
    };

    resize();

    // Create initial petals (sparse ΓÇö luxury feel)
    const petalCount = Math.min(Math.floor(window.innerWidth / 40), 18);
    petalsRef.current = Array.from({ length: petalCount }, () =>
      createPetal(window.innerWidth, window.innerHeight)
    );
    // Spread initial petals across the screen
    petalsRef.current.forEach((p) => {
      p.y = Math.random() * window.innerHeight;
    });

    animationRef.current = requestAnimationFrame(animate);

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [animate]);

  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="petal-canvas"
      aria-hidden="true"
    />
  );
}