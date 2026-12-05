"use client";
import React, { useRef, useSyncExternalStore } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DESKTOP_QUERY = '(min-width: 768px)';

function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerDesktopSnapshot() {
  return false;
}

export function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 24,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  stagger = 0.07,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  xOffset?: number;
  scaleRange?: [number, number];
  className?: string;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  offset = 36,
  xOffset = 0,
  scaleRange,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.65,
  });

  const activeY = prefersReducedMotion ? 0 : offset;
  const activeX = prefersReducedMotion ? 0 : xOffset;

  const y = useTransform(smoothProgress, [0, 1], [activeY, -activeY]);
  const x = useTransform(smoothProgress, [0, 1], [activeX, -activeX]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReducedMotion || !scaleRange
      ? [1, 1, 1]
      : [scaleRange[0], 1, scaleRange[1]]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, x, scale }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

export const ParallaxBackground: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.7,
  });

  const gridY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '-26%']
  );
  const spotlightY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-10%', '26%']
  );
  const spotlightScale = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.92, 1.18, 0.96]
  );
  const counterGlowY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['22%', '-24%']
  );
  const leftRailY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-180, 220]
  );
  const rightRailY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [200, -180]
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[-2] overflow-hidden">
      {/* Plane 1: Fast-receding global blueprint dot texture */}
      <motion.div
        style={{ y: gridY }}
        className="absolute -top-[30vh] -bottom-[30vh] inset-x-0 bg-grid-pattern opacity-25 will-change-transform"
      />

      {/* Plane 2: Upper obsidian/cobalt radial wash drifting downward */}
      <motion.div
        style={{ y: spotlightY, scale: spotlightScale }}
        className="absolute -top-[18vh] -bottom-[18vh] inset-x-0 obsidian-spotlight will-change-transform"
      />

      {/* Plane 3: Counter-drifting lower ambient wash */}
      <motion.div
        style={{ y: counterGlowY }}
        className="absolute bottom-[-18vh] right-[-10vw] w-[62vw] h-[62vw] max-w-[760px] max-h-[760px] rounded-full blur-3xl opacity-35 dark:opacity-20 will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, rgba(59, 130, 246, 0.03) 55%, transparent 78%)',
          }}
        />
      </motion.div>

      {/* Plane 4: Opposing architectural gutter depth rails (wide desktop) */}
      <motion.div
        style={{ y: leftRailY }}
        className="hidden xl:flex flex-col items-center gap-48 absolute top-0 left-8 opacity-30 dark:opacity-35 will-change-transform"
      >
        <div className="w-[1px] h-40 bg-gradient-to-b from-transparent via-[#2563EB]/50 dark:via-[#60A5FA]/50 to-transparent" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#2563EB]/60 dark:border-[#60A5FA]/60" />
        <div className="w-[1px] h-56 bg-gradient-to-b from-transparent via-[#94A3B8]/40 dark:via-[#334155]/70 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: rightRailY }}
        className="hidden xl:flex flex-col items-center gap-52 absolute bottom-0 right-8 opacity-30 dark:opacity-35 will-change-transform"
      >
        <div className="w-[1px] h-52 bg-gradient-to-b from-transparent via-[#94A3B8]/40 dark:via-[#334155]/70 to-transparent" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#2563EB]/60 dark:border-[#60A5FA]/60" />
        <div className="w-[1px] h-44 bg-gradient-to-b from-transparent via-[#2563EB]/50 dark:via-[#60A5FA]/50 to-transparent" />
      </motion.div>
    </div>
  );
};

interface MagneticWrapperProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  strength = 6,
  className = 'inline-block',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 22, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 360, damping: 22, mass: 0.45 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, relX)) * strength);
    rawY.set(Math.max(-1, Math.min(1, relY)) * strength);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`${className} will-change-transform`}
    >
      {children}
    </motion.div>
  );
};
