"use client";
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { USER_INFO } from '../Utils/constants';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EASE_OUT_EXPO, SPRING_SNAPPY, MagneticWrapper, useIsDesktop } from './MotionPrimitives';
import SectionBackdrop from './SectionBackdrop';

interface HeroProps {
  onNavigate: (target: string) => void;
  ready?: boolean;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, ready = true }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 24,
    mass: 0.65,
  });

  const gutterY = useTransform(smoothScroll, [0, 1], prefersReducedMotion ? [0, 0] : [0, 145]);
  const copyY = useTransform(smoothScroll, [0, 1], prefersReducedMotion ? [0, 0] : [0, 52]);
  const cardY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isDesktop ? [0, -105] : [0, 22]
  );
  const cardScale = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion || !isDesktop ? [1, 1] : [1, 1.035]
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      <SectionBackdrop variant="hero" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Vertical Indicator Gutter */}
          <motion.div
            style={{ y: gutterY }}
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2 will-change-transform"
          >
            <span className="mono text-xs font-semibold text-[#64748B] dark:text-[#64748B] tracking-wider tabular-nums">
              01
            </span>
            <div className="w-[1px] h-16 bg-[#E2E8F0] dark:bg-[#1E293B] my-4" />
            <span
              className="mono text-[10px] tracking-widest text-[#64748B] dark:text-[#64748B] uppercase whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              BUILD / EXPLAIN / REPEAT
            </span>
          </motion.div>

          {/* Center Main Content */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7 will-change-transform">
            {/* Unboxed Role & Availability Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-2 mb-6 text-xs mono text-[#475569] dark:text-[#94A3B8]"
            >
              <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                {USER_INFO.role}
              </span>
              <span aria-hidden="true">·</span>
              <span>{USER_INFO.tagline}</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] leading-[1.08] mb-8 text-balance"
            >
              <span>{USER_INFO.headlineLine1}</span>
              <br />
              <span className="inline-flex items-center">
                <span>{USER_INFO.headlineLine2}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-3 md:w-3.5 h-8 md:h-11 bg-[#2563EB] dark:bg-[#3B82F6] ml-2 blinking-cursor translate-y-0.5 rounded-[2px]"
                />
              </span>
            </motion.h1>

            {/* Bio description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg text-[#475569] dark:text-[#CBD5E1] max-w-xl leading-relaxed mb-10 font-normal"
            >
              {USER_INFO.bio}
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper strength={6}>
                <motion.a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#work');
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F172A] dark:bg-[#3B82F6] text-white text-xs mono font-semibold hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-[#090B10] transition-colors shadow-sm group cursor-pointer"
                >
                  <span>See the work</span>
                  <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </motion.a>
              </MagneticWrapper>

              <motion.a
                href={USER_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs mono text-[#0F172A] dark:text-[#F1F5F9] hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline decoration-[#CBD5E1] dark:decoration-[#334155] hover:decoration-[#2563EB] dark:hover:decoration-[#60A5FA] underline-offset-8 transition-colors"
              >
                <span>GitHub / IamVatsal</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Signal Card Widget */}
          <motion.div
            style={{ y: cardY, scale: cardScale }}
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 lg:pt-4 will-change-transform"
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/85 dark:bg-[#111622]/90 backdrop-blur-md p-6 shadow-sm dark:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.65)]"
            >
              <div className="text-[11px] mono tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2">
                Current Focus
              </div>
              <div className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-1">
                {USER_INFO.signalFocus}
              </div>
              <div className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-medium mono mb-6">
                {USER_INFO.signalAvailability}
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="flex items-center justify-between text-[11px] mono text-[#64748B] dark:text-[#94A3B8] mb-3">
                  <span>Tools I reach for</span>
                  <span className="text-[#2563EB] dark:text-[#60A5FA] h-4">
                    {hoveredTool ?? ''}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {USER_INFO.quickTools.map((tool) => (
                    <motion.span
                      key={tool.label}
                      title={tool.full}
                      onMouseEnter={() => setHoveredTool(tool.full)}
                      onMouseLeave={() => setHoveredTool(null)}
                      whileHover={{ y: -2, scale: 1.04 }}
                      transition={SPRING_SNAPPY}
                      className="px-2.5 py-1 text-xs mono rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#161D2C] text-[#0F172A] dark:text-[#CBD5E1] hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-default"
                    >
                      {tool.label}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
