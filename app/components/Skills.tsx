"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_ROWS } from '../Utils/constants';
import { Reveal, StaggerContainer, StaggerItem, ParallaxLayer, useIsDesktop, SPRING_SNAPPY } from './MotionPrimitives';

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const isDesktop = useIsDesktop();

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header with Parallax */}
        <ParallaxLayer offset={42}>
          <Reveal className="mb-14">
            <div className="flex items-center gap-3 mb-3">
              <span className="mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider">
                04. The Toolbox
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-2 text-balance">
                  Useful at different layers.
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] max-w-xl">
                  A toolkit honed from silicon registers up to modern distributed cloud systems.
                </p>
              </div>
              <div className="mono text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                {SKILL_ROWS.length} Core Layers
              </div>
            </div>
          </Reveal>
        </ParallaxLayer>

        {/* Interactive Editorial Table with Parallax Depth */}
        <ParallaxLayer offset={isDesktop ? 82 : 22} scaleRange={isDesktop ? [0.98, 0.99] : undefined}>
          <div className="overflow-x-auto scrollbar-none">
            <StaggerContainer
              className="min-w-[600px] divide-y divide-[#E2E8F0] dark:divide-[#1E293B] border-b border-[#E2E8F0] dark:border-[#1E293B]"
            >
              {SKILL_ROWS.map((row) => {
                const isHovered = activeCategory === row.category;
                return (
                  <StaggerItem key={row.category}>
                    <div
                      onMouseEnter={() => setActiveCategory(row.category)}
                      onMouseLeave={() => setActiveCategory(null)}
                      className="relative grid grid-cols-12 py-5 px-4 transition-colors duration-150"
                    >
                      {isHovered && (
                        <motion.div
                          layoutId="skills-row-highlight"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 bg-[#F1F5F9] dark:bg-[#111622] rounded-lg -z-10"
                        />
                      )}

                      <div className="col-span-4 sm:col-span-3 pr-4 flex items-center">
                        <span
                          className={`mono text-xs sm:text-sm font-semibold transition-colors ${
                            isHovered
                              ? 'text-[#2563EB] dark:text-[#60A5FA]'
                              : 'text-[#0F172A] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {row.category}
                        </span>
                      </div>

                      <div className="col-span-8 sm:col-span-9 flex flex-wrap items-center gap-x-6 gap-y-2">
                        {row.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] font-normal hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-default"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </ParallaxLayer>
      </div>
    </section>
  );
};

export default Skills;
