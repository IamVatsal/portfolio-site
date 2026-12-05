"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../Utils/constants';
import { MapPin, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import { Reveal, StaggerContainer, StaggerItem, ParallaxLayer, useIsDesktop, EASE_OUT_EXPO } from './MotionPrimitives';

const Experience: React.FC = () => {
  const isDesktop = useIsDesktop();

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header with Parallax */}
        <ParallaxLayer offset={42}>
          <Reveal className="mb-14">
            <div className="flex items-center gap-3 mb-3">
              <span className="mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider">
                03. Experience
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-2 text-balance">
                  Experience &amp; Internships.
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] max-w-xl">
                  Hands-on software development, real customer impact, and production web engineering.
                </p>
              </div>
              <div className="mono text-xs text-[#2563EB] dark:text-[#60A5FA] font-medium self-start md:self-auto">
                Production Engineering
              </div>
            </div>
          </Reveal>
        </ParallaxLayer>

        {/* Experience Cards */}
        <ParallaxLayer offset={isDesktop ? -52 : 20} scaleRange={isDesktop ? [0.975, 0.99] : undefined}>
          <StaggerContainer className="space-y-8">
            {EXPERIENCE.map((exp) => (
              <StaggerItem key={exp.id}>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111622] p-6 sm:p-8 shadow-xs hover:border-[#2563EB]/40 dark:hover:border-[#3B82F6]/50 transition-colors"
                >
                  {/* Top row */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2.5 mb-2">
                        <h3 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                          {exp.role}
                        </h3>
                        <span className="mono text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold">
                          · {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-[#475569] dark:text-[#CBD5E1] font-medium">
                        <span className="flex items-center gap-1.5 text-base font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                          <Building2 className="w-4 h-4" />
                          {exp.company}
                        </span>
                        <span aria-hidden="true" className="opacity-40">·</span>
                        <span className="flex items-center gap-1.5 text-xs mono text-[#64748B] dark:text-[#94A3B8]">
                          <MapPin className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                          {exp.location} ({exp.locationType})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs mono text-[#475569] dark:text-[#CBD5E1] self-start lg:self-auto bg-[#F8FAFC] dark:bg-[#161D2C] px-3.5 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                      <span>{exp.period}</span>
                      <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">
                        ({exp.duration})
                      </span>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <div className="mb-6 space-y-3">
                    <div className="text-xs mono text-[#64748B] dark:text-[#94A3B8] font-semibold mb-3">
                      Key Contributions &amp; Impact
                    </div>
                    {exp.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                        <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Unboxed Skills applied */}
                  <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mono text-[#64748B] dark:text-[#94A3B8]">
                    <span className="font-semibold text-[#0F172A] dark:text-[#F1F5F9] mr-1">
                      Skills:
                    </span>
                    {exp.skills.map((skill, idx) => (
                      <React.Fragment key={skill}>
                        <span>{skill}</span>
                        {idx < exp.skills.length - 1 && (
                          <span aria-hidden="true" className="opacity-40">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </ParallaxLayer>
      </div>
    </section>
  );
};

export default Experience;
