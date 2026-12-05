"use client";
import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export type SectionBackdropVariant = 'hero' | 'projects' | 'notes' | 'contact';

interface SectionBackdropProps {
  variant: SectionBackdropVariant;
}

interface VariantConfig {
  areaPerNode: number;
  minNodes: number;
  maxNodes: number;
  linkDistance: number;
  cursorRadius: number;
  baseSpeed: number;
}

const VARIANT_CONFIGS: Record<SectionBackdropVariant, VariantConfig> = {
  hero: {
    areaPerNode: 13500,
    minNodes: 30,
    maxNodes: 68,
    linkDistance: 135,
    cursorRadius: 195,
    baseSpeed: 0.34,
  },
  projects: {
    areaPerNode: 16500,
    minNodes: 26,
    maxNodes: 62,
    linkDistance: 130,
    cursorRadius: 185,
    baseSpeed: 0.28,
  },
  notes: {
    areaPerNode: 15500,
    minNodes: 26,
    maxNodes: 56,
    linkDistance: 130,
    cursorRadius: 185,
    baseSpeed: 0.28,
  },
  contact: {
    areaPerNode: 14000,
    minNodes: 28,
    maxNodes: 60,
    linkDistance: 135,
    cursorRadius: 190,
    baseSpeed: 0.32,
  },
};

interface Palette {
  nodeRgb: [number, number, number];
  accentRgb: [number, number, number];
  lineRgb: [number, number, number];
  nodeAlpha: number;
  lineMaxAlpha: number;
  cursorLineAlpha: number;
  spotlightInner: string;
  spotlightOuter: string;
  rippleRgb: [number, number, number];
}

function getPalette(variant: SectionBackdropVariant, isDark: boolean): Palette {
  if (variant === 'contact') {
    if (isDark) {
      return {
        nodeRgb: [148, 163, 184],
        accentRgb: [96, 165, 250],
        lineRgb: [96, 165, 250],
        nodeAlpha: 0.42,
        lineMaxAlpha: 0.22,
        cursorLineAlpha: 0.42,
        spotlightInner: 'rgba(59, 130, 246, 0.16)',
        spotlightOuter: 'rgba(37, 99, 235, 0.03)',
        rippleRgb: [96, 165, 250],
      };
    }
    return {
      nodeRgb: [255, 255, 255],
      accentRgb: [224, 242, 254],
      lineRgb: [255, 255, 255],
      nodeAlpha: 0.48,
      lineMaxAlpha: 0.24,
      cursorLineAlpha: 0.46,
      spotlightInner: 'rgba(255, 255, 255, 0.16)',
      spotlightOuter: 'rgba(191, 219, 254, 0.04)',
      rippleRgb: [255, 255, 255],
    };
  }

  if (isDark) {
    return {
      nodeRgb: [148, 163, 184],
      accentRgb: [96, 165, 250],
      lineRgb: [96, 165, 250],
      nodeAlpha: variant === 'hero' ? 0.45 : 0.38,
      lineMaxAlpha: variant === 'hero' ? 0.22 : 0.18,
      cursorLineAlpha: 0.44,
      spotlightInner: 'rgba(59, 130, 246, 0.15)',
      spotlightOuter: 'rgba(37, 99, 235, 0.03)',
      rippleRgb: [96, 165, 250],
    };
  }

  return {
    nodeRgb: [51, 65, 85],
    accentRgb: [37, 99, 235],
    lineRgb: [37, 99, 235],
    nodeAlpha: variant === 'hero' ? 0.36 : 0.3,
    lineMaxAlpha: variant === 'hero' ? 0.18 : 0.15,
    cursorLineAlpha: 0.38,
    spotlightInner: 'rgba(37, 99, 235, 0.09)',
    spotlightOuter: 'rgba(59, 130, 246, 0.02)',
    rippleRgb: [37, 99, 235],
  };
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  accentWeight: number;
  energy: number;
  phase: number;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

// Deterministic pseudo-random helper so initial constellation spreads evenly
function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const SectionBackdrop: React.FC<SectionBackdropProps> = ({ variant }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const config = VARIANT_CONFIGS[variant];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    const ripples: ClickRipple[] = [];

    let isDark = document.documentElement.classList.contains('dark');
    let isVisible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();

    let clientX = -9999;
    let clientY = -9999;
    let pointerInsideWindow = false;
    let pointerIsTouch = false;

    let smoothCursorX = 0;
    let smoothCursorY = 0;
    let cursorPresence = 0;
    let hasCursorInit = false;

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const area = width * height;
      const count = Math.min(
        config.maxNodes,
        Math.max(config.minNodes, Math.floor(area / config.areaPerNode))
      );

      // Stratified distribution so particles cover the canvas evenly without clumping
      const cols = Math.max(1, Math.round(Math.sqrt((count * width) / Math.max(1, height))));
      const rows = Math.max(1, Math.ceil(count / cols));
      const cellW = width / cols;
      const cellH = height / rows;

      const nextParticles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const s1 = seededValue(i + 1 + variant.length * 17);
        const s2 = seededValue(i * 3 + 7 + variant.length * 29);
        const s3 = seededValue(i * 5 + 13);
        const s4 = seededValue(i * 7 + 19);

        const angle = s3 * Math.PI * 2;
        const speed = config.baseSpeed * (0.55 + s4 * 0.85);
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;

        nextParticles.push({
          x: Math.min(width - 4, Math.max(4, (col + 0.15 + s1 * 0.7) * cellW)),
          y: Math.min(height - 4, Math.max(4, (row + 0.15 + s2 * 0.7) * cellH)),
          vx,
          vy,
          baseVx: vx,
          baseVy: vy,
          radius: 1.35 + (i % 4 === 0 ? 0.95 : s4 * 0.55),
          accentWeight: i % 3 === 0 ? 0.75 : 0.25,
          energy: 0,
          phase: s3 * Math.PI * 2,
        });
      }

      particles = nextParticles;
    };

    const drawStaticConstellation = () => {
      if (width === 0 || height === 0) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const palette = getPalette(variant, isDark);
      const linkDistSq = config.linkDistance * config.linkDistance;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / config.linkDistance) * palette.lineMaxAlpha;
            ctx.strokeStyle = `rgba(${palette.lineRgb[0]}, ${palette.lineRgb[1]}, ${palette.lineRgb[2]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const rgb = p.accentWeight > 0.5 ? palette.accentRgb : palette.nodeRgb;
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${palette.nodeAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stepAndDraw = (now: number) => {
      if (width === 0 || height === 0) return;
      const dt = Math.min(2.4, Math.max(0.4, (now - lastTime) / 16.667));
      lastTime = now;

      if (prefersReducedMotion) {
        drawStaticConstellation();
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const palette = getPalette(variant, isDark);
      const rect = container.getBoundingClientRect();
      const targetX = clientX - rect.left;
      const targetY = clientY - rect.top;

      const margin = config.cursorRadius * 0.65;
      const cursorInSection =
        pointerInsideWindow &&
        !pointerIsTouch &&
        targetX >= -margin &&
        targetX <= width + margin &&
        targetY >= -margin &&
        targetY <= height + margin;

      if (cursorInSection && !hasCursorInit) {
        smoothCursorX = targetX;
        smoothCursorY = targetY;
        hasCursorInit = true;
      } else if (cursorInSection) {
        smoothCursorX += (targetX - smoothCursorX) * Math.min(1, 0.24 * dt);
        smoothCursorY += (targetY - smoothCursorY) * Math.min(1, 0.24 * dt);
      }

      const targetPresence = cursorInSection ? 1 : 0;
      cursorPresence += (targetPresence - cursorPresence) * Math.min(1, (cursorInSection ? 0.16 : 0.08) * dt);
      if (cursorPresence < 0.004 && targetPresence === 0) {
        cursorPresence = 0;
        hasCursorInit = false;
      }

      // Soft radial spotlight beneath the constellation web
      if (cursorPresence > 0.01) {
        const glowR = config.cursorRadius * 1.15;
        const grad = ctx.createRadialGradient(
          smoothCursorX,
          smoothCursorY,
          0,
          smoothCursorX,
          smoothCursorY,
          glowR
        );
        grad.addColorStop(0, palette.spotlightInner);
        grad.addColorStop(0.55, palette.spotlightOuter);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.save();
        ctx.globalAlpha = cursorPresence;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(smoothCursorX, smoothCursorY, glowR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Advance active click shockwave ripples & draw rings
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const rip = ripples[rIdx];
        rip.radius += 5.2 * dt;
        const progress = rip.radius / rip.maxRadius;
        rip.alpha = Math.max(0, 1 - progress);

        if (progress >= 1) {
          ripples.splice(rIdx, 1);
          continue;
        }

        // Primary shockwave ring
        ctx.strokeStyle = `rgba(${palette.rippleRgb[0]}, ${palette.rippleRgb[1]}, ${palette.rippleRgb[2]}, ${(rip.alpha * 0.42).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Trailing inner echo ring
        if (rip.radius > 24) {
          ctx.strokeStyle = `rgba(${palette.rippleRgb[0]}, ${palette.rippleRgb[1]}, ${palette.rippleRgb[2]}, ${(rip.alpha * 0.2).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, rip.radius * 0.68, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      const cursorRadiusSq = config.cursorRadius * config.cursorRadius;

      // Update particle positions, cursor swirl/repulsion, and ripple impulse
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.014 * dt;

        // Gentle relaxation back toward natural drift velocity
        p.vx += (p.baseVx + Math.cos(p.phase) * 0.08 - p.vx) * 0.04 * dt;
        p.vy += (p.baseVy + Math.sin(p.phase) * 0.08 - p.vy) * 0.04 * dt;
        p.energy = Math.max(0, p.energy - 0.024 * dt);

        // Cursor repulsion + gentle orbital swirl
        if (cursorPresence > 0.02) {
          const dx = p.x - smoothCursorX;
          const dy = p.y - smoothCursorY;
          const distSq = dx * dx + dy * dy;

          if (distSq < cursorRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / config.cursorRadius;
            const nx = dx / dist;
            const ny = dy / dist;

            // Gentle push outward from exact center + subtle tangential swirl
            const repel = falloff * falloff * 0.42 * cursorPresence * dt;
            const swirl = falloff * 0.14 * cursorPresence * dt;
            p.vx += nx * repel - ny * swirl;
            p.vy += ny * repel + nx * swirl;
            p.energy = Math.max(p.energy, falloff * 0.65 * cursorPresence);
          }
        }

        // Click ripple wavefront acceleration
        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const rip = ripples[rIdx];
          const dx = p.x - rip.x;
          const dy = p.y - rip.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const band = 36;
          if (Math.abs(dist - rip.radius) < band && dist > 1) {
            const waveStrength = (1 - Math.abs(dist - rip.radius) / band) * rip.alpha;
            p.vx += (dx / dist) * waveStrength * 0.9 * dt;
            p.vy += (dy / dist) * waveStrength * 0.9 * dt;
            p.energy = Math.min(1, Math.max(p.energy, waveStrength));
          }
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Soft wrap around edges so particle density stays consistent
        const pad = 12;
        if (p.x < -pad) p.x = width + pad;
        if (p.x > width + pad) p.x = -pad;
        if (p.y < -pad) p.y = height + pad;
        if (p.y > height + pad) p.y = -pad;
      }

      // Draw inter-particle constellation filaments
      const linkDistSq = config.linkDistance * config.linkDistance;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistSq) {
            const dist = Math.sqrt(distSq);
            const prox = 1 - dist / config.linkDistance;
            const energyBoost = Math.max(p1.energy, p2.energy);
            const alpha = prox * (palette.lineMaxAlpha + energyBoost * 0.26);

            ctx.strokeStyle = `rgba(${palette.lineRgb[0]}, ${palette.lineRgb[1]}, ${palette.lineRgb[2]}, ${Math.min(0.65, alpha).toFixed(3)})`;
            ctx.lineWidth = energyBoost > 0.3 ? 1.25 : 0.9;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw dynamic web filaments directly from nearby particles to smoothed cursor
      if (cursorPresence > 0.04) {
        const webDist = config.cursorRadius * 0.92;
        const webDistSq = webDist * webDist;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = smoothCursorX - p.x;
          const dy = smoothCursorY - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < webDistSq) {
            const dist = Math.sqrt(distSq);
            const prox = 1 - dist / webDist;
            const alpha = prox * palette.cursorLineAlpha * cursorPresence;
            ctx.strokeStyle = `rgba(${palette.accentRgb[0]}, ${palette.accentRgb[1]}, ${palette.accentRgb[2]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(smoothCursorX, smoothCursorY);
            ctx.stroke();
          }
        }
      }

      // Draw constellation star nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const glow = Math.min(1, p.accentWeight * 0.4 + p.energy);
        const r = Math.round(palette.nodeRgb[0] + (palette.accentRgb[0] - palette.nodeRgb[0]) * glow);
        const g = Math.round(palette.nodeRgb[1] + (palette.accentRgb[1] - palette.nodeRgb[1]) * glow);
        const b = Math.round(palette.nodeRgb[2] + (palette.accentRgb[2] - palette.nodeRgb[2]) * glow);
        const alpha = Math.min(0.95, palette.nodeAlpha + p.energy * 0.52);
        const radius = p.radius + p.energy * 1.35;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      stepAndDraw(now);
      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawStaticConstellation();
        return;
      }
      if (isVisible && rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        pointerIsTouch = true;
        return;
      }
      pointerIsTouch = false;
      pointerInsideWindow = true;
      clientX = e.clientX;
      clientY = e.clientY;
    };

    const handlePointerLeave = () => {
      pointerInsideWindow = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion || !isVisible) return;
      const rect = container.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (localX >= 0 && localX <= width && localY >= 0 && localY <= height) {
        if (ripples.length >= 6) ripples.shift();
        ripples.push({
          x: localX,
          y: localY,
          radius: 4,
          maxRadius: variant === 'hero' ? 250 : 220,
          alpha: 1,
        });
      }
    };

    buildParticles();
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      buildParticles();
      if (prefersReducedMotion) drawStaticConstellation();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '120px 0px' }
    );
    intersectionObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains('dark');
      if (nextDark !== isDark) {
        isDark = nextDark;
        if (prefersReducedMotion) drawStaticConstellation();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [variant, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default SectionBackdrop;
