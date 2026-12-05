"use client";
import React from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EASE_OUT_EXPO, MagneticWrapper, SPRING_SNAPPY } from './MotionPrimitives';

interface ScrollProgressButtonProps {
  visible: boolean;
  onScrollToTop: () => void;
}

const ScrollProgressButton: React.FC<ScrollProgressButtonProps> = ({
  visible,
  onScrollToTop,
}) => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.78, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.78, y: 14 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30"
        >
          <MagneticWrapper strength={5}>
            <motion.button
              type="button"
              onClick={onScrollToTop}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={SPRING_SNAPPY}
              aria-label="Scroll back to top"
              title="Back to top"
              className="group relative w-11 h-11 rounded-full bg-white/90 dark:bg-[#111622]/90 backdrop-blur-md border border-[#E2E8F0] dark:border-[#1E293B] shadow-[0_8px_24px_-6px_rgba(15,23,42,0.18)] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.65)] hover:border-[#2563EB]/60 dark:hover:border-[#60A5FA]/60 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {/* Circular Scroll Progress SVG */}
              <svg
                viewBox="0 0 44 44"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-[#E2E8F0]/80 dark:text-[#1E293B]"
                />
                <motion.circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                  className="text-[#2563EB] dark:text-[#60A5FA]"
                />
              </svg>

              <ArrowUp className="w-4 h-4 text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] group-hover:-translate-y-0.5 transition-all duration-200" />
            </motion.button>
          </MagneticWrapper>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollProgressButton;
