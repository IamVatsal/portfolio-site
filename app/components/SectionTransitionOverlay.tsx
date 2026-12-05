"use client";
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export interface SectionTransitionData {
  key: number;
  target: string;
  number: string;
  title: string;
  subtitle: string;
}

interface SectionTransitionOverlayProps {
  transition: SectionTransitionData | null;
  onJumpToTarget: (target: string) => void;
  onFinish: () => void;
}

const SectionTransitionOverlay: React.FC<SectionTransitionOverlayProps> = ({
  transition,
  onJumpToTarget,
  onFinish,
}) => {
  useEffect(() => {
    if (!transition) return;

    const jumpTimer = window.setTimeout(() => {
      onJumpToTarget(transition.target);
    }, 235);

    const exitTimer = window.setTimeout(() => {
      onFinish();
    }, 430);

    return () => {
      window.clearTimeout(jumpTimer);
      window.clearTimeout(exitTimer);
    };
  }, [transition, onJumpToTarget, onFinish]);

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={transition.key}
          role="presentation"
          aria-hidden="true"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-50 bg-[#F8FAFC] dark:bg-[#090B10] text-[#0F172A] dark:text-white flex flex-col items-center justify-center overflow-hidden will-change-transform select-none"
        >
          {/* Subtle architectural dot canvas matching active theme */}
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35 dark:opacity-25" />

          {/* Crisp electric-blue leading shutter beam */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#2563EB] dark:via-[#3B82F6] to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#2563EB]/35 dark:via-[#60A5FA]/40 to-transparent" />

          {/* Subtle theme-aware ambient radial glow behind target title */}
          <div
            className="dark:hidden pointer-events-none absolute w-[480px] h-[280px] rounded-full blur-3xl opacity-70"
            style={{
              background:
                'radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, rgba(59, 130, 246, 0.04) 55%, transparent 75%)',
            }}
          />
          <div
            className="hidden dark:block pointer-events-none absolute w-[480px] h-[280px] rounded-full blur-3xl opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(37, 99, 235, 0.08) 55%, transparent 75%)',
            }}
          />

          {/* Target Section Title Flash */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.22, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="relative z-10 text-center px-6"
          >
            <div className="mono text-xs font-semibold tracking-[0.22em] text-[#2563EB] dark:text-[#60A5FA] uppercase mb-3 tabular-nums">
              {transition.number} · Destination
            </div>

            <div className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white mb-3 text-balance">
              {transition.title}
            </div>

            <div className="mono text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] tracking-wide">
              {transition.subtitle}
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.26, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mt-5 mx-auto w-24 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#2563EB] dark:via-[#3B82F6] to-transparent origin-center"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SectionTransitionOverlay;
