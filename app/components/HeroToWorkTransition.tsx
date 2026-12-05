"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROJECTS } from '../Utils/constants';
import { SPRING_SNAPPY, MagneticWrapper } from './MotionPrimitives';

interface HeroToWorkTransitionProps {
  onNavigate: (target: string) => void;
}

const TRACK_TOP = [
  'Systems Architecture',
  'Embedded IoT',
  'Neural Networks',
  'Grounded AI',
  'Real-Time Graphics',
];

const TRACK_BOTTOM = [
  'Three.js',
  'ESP8266',
  'NumPy Autograd',
  'Qdrant RAG',
  'Next.js App Router',
  'PostgreSQL',
];

const HeroToWorkTransition: React.FC<HeroToWorkTransitionProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    mass: 0.6,
  });

  // Dramatic opposing horizontal drift on scroll
  const leftDrift = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-18%', '18%']
  );
  const rightDrift = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['18%', '-18%']
  );

  // Expanding architectural rule & travelling beam
  const lineScale = useTransform(smoothProgress, [0.05, 0.55], [0.15, 1]);
  const glowOpacity = useTransform(smoothProgress, [0.1, 0.5, 0.9], [0.15, 0.95, 0.25]);
  const dialRotate = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 360]
  );
  const bridgeY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [38, -38]
  );

  return (
    <div
      ref={containerRef}
      aria-label="Transition to selected work"
      className="relative py-16 sm:py-20 overflow-hidden select-none"
    >
      {/* Subtle electric-blue horizon glow that intensifies mid-scroll */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-32 mx-auto max-w-3xl blur-3xl bg-gradient-to-r from-transparent via-[#2563EB]/15 dark:via-[#3B82F6]/20 to-transparent"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Opposing Kinetic Typography Rail 1 */}
        <motion.div
          style={{ x: leftDrift }}
          className="flex items-center justify-center gap-6 sm:gap-10 mono text-[11px] sm:text-xs text-[#94A3B8] dark:text-[#475569] whitespace-nowrap mb-6"
        >
          {TRACK_TOP.map((item, idx) => (
            <React.Fragment key={item}>
              <span className="tracking-wider uppercase">{item}</span>
              {idx < TRACK_TOP.length - 1 && (
                <span aria-hidden="true" className="text-[#2563EB]/50 dark:text-[#3B82F6]/50">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Expanding Horizon Line + Interactive Scroll Bridge Node */}
        <motion.div
          style={{ y: bridgeY }}
          className="relative flex items-center justify-center my-6 will-change-transform"
        >
          <motion.div
            style={{ scaleX: lineScale }}
            className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#CBD5E1] dark:via-[#1E293B] to-transparent origin-center"
          />

          <MagneticWrapper strength={5} className="absolute">
            <motion.button
              type="button"
              onClick={() => onNavigate('#work')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/90 dark:bg-[#111622]/95 backdrop-blur-md shadow-sm hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 text-xs mono text-[#0F172A] dark:text-[#F1F5F9] cursor-pointer group"
            >
              <motion.span
                style={{ rotate: dialRotate }}
                className="w-5 h-5 rounded-md bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 border border-[#2563EB]/25 dark:border-[#3B82F6]/30 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]"
              >
                <span className="w-1.5 h-1.5 rounded-xs bg-current" />
              </motion.span>
              <span className="font-medium tracking-tight">
                Explore {String(PROJECTS.length).padStart(2, '0')} builds
              </span>
              <ArrowDown className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA] group-hover:translate-y-0.5 transition-transform" />
            </motion.button>
          </MagneticWrapper>
        </motion.div>

        {/* Opposing Kinetic Typography Rail 2 */}
        <motion.div
          style={{ x: rightDrift }}
          className="flex items-center justify-center gap-6 sm:gap-10 mono text-[11px] sm:text-xs text-[#64748B] dark:text-[#64748B] whitespace-nowrap mt-6"
        >
          {TRACK_BOTTOM.map((item, idx) => (
            <React.Fragment key={item}>
              <span>{item}</span>
              {idx < TRACK_BOTTOM.length - 1 && (
                <span aria-hidden="true" className="text-[#2563EB]/50 dark:text-[#3B82F6]/50">
                  /
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroToWorkTransition;
