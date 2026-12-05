"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { PHILOSOPHY } from '../Utils/constants';
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  ParallaxLayer,
  useIsDesktop,
  EASE_OUT_EXPO,
} from './MotionPrimitives';

const Philosophy: React.FC = () => {
  const isDesktop = useIsDesktop();

  return (
    <section id="philosophy" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header with Parallax */}
        <ParallaxLayer offset={42}>
          <Reveal className="mb-16">
            <div className="flex items-center gap-3 mb-3">
              <span className="mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider">
                06. Working Theory
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-2 text-balance">
                  How I keep the signal clear.
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] max-w-xl">
                  Guiding tenets that preserve focus across messy domains and complex stacks.
                </p>
              </div>
              <div className="mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                First Principles
              </div>
            </div>
          </Reveal>
        </ParallaxLayer>

        {/* 3 Column Notes Grid with Staggered Column Parallax */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHILOSOPHY.map((item, index) => {
            const columnOffset = isDesktop
              ? index % 3 === 1
                ? 94
                : 26
              : 18;

            return (
              <StaggerItem key={item.number} className="h-full">
                <ParallaxLayer
                  offset={columnOffset}
                  scaleRange={isDesktop ? [0.975, 0.985] : undefined}
                  className="h-full"
                >
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="h-full p-7 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111622] hover:border-[#2563EB]/40 dark:hover:border-[#3B82F6]/50 transition-colors"
                  >
                    <div className="mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider mb-4 tabular-nums">
                      {item.number} · Principle
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {item.content}
                    </p>
                  </motion.div>
                </ParallaxLayer>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Philosophy;
