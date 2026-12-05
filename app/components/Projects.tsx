"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../Utils/types';
import { PROJECTS } from '../Utils/constants';
import { ArrowUpRight, Eye } from 'lucide-react';
import { Reveal, ParallaxLayer, useIsDesktop, SPRING_SNAPPY, EASE_OUT_EXPO } from './MotionPrimitives';
import SectionBackdrop from './SectionBackdrop';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

type CategoryFilter = 'all' | 'hardware' | 'ai' | 'systems' | 'web';

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  { id: 'hardware', label: 'Hardware & IoT' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'systems', label: 'Systems & Play' },
  { id: 'web', label: 'Web & Cloud' },
];

const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const isDesktop = useIsDesktop();

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-24 md:py-32 relative overflow-hidden">
      <SectionBackdrop variant="projects" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header with Parallax */}
        <ParallaxLayer offset={40}>
          <Reveal className="mb-16">
            <div className="flex items-center justify-between mb-3">
              <span className="mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider">
                02. Selected Work
              </span>
              <span className="mono text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                {filteredProjects.length} / {PROJECTS.length}
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-3 text-balance">
                  Projects with receipts.
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] max-w-xl">
                  {PROJECTS.length} builds across hardware, web, AI, and the low-level systems in between.
                </p>
              </div>

              {/* Interactive Segmented Filter Bar with Sliding Indicator */}
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F1F5F9] dark:bg-[#111622] border border-[#E2E8F0] dark:border-[#1E293B]">
                {FILTER_TABS.map((tab) => {
                  const isActive = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setFilter(tab.id)}
                      className={`relative px-3 py-1.5 text-xs mono rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'text-[#0F172A] dark:text-white font-semibold'
                          : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-filter-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-white dark:bg-[#3B82F6] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </ParallaxLayer>

        {/* 2-Column Project Grid with Staggered Column Parallax */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const columnOffset = isDesktop
                ? index % 2 === 0
                  ? 28
                  : 94
                : 18;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: EASE_OUT_EXPO,
                  }}
                  className="h-full"
                >
                  <ParallaxLayer
                    offset={columnOffset}
                    scaleRange={isDesktop ? [0.97, 0.985] : undefined}
                    className="h-full"
                  >
                    <motion.article
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      onClick={() => onSelectProject(project)}
                      className="h-full group relative rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111622] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/60 p-7 flex flex-col justify-between cursor-pointer shadow-xs hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.16)] dark:hover:shadow-[0_18px_40px_-14px_rgba(59,130,246,0.22)] transition-colors duration-200 overflow-hidden"
                    >
                      <div className="flex items-center justify-between text-xs mono text-[#64748B] dark:text-[#94A3B8] mb-4">
                        <span className="text-[#2563EB] dark:text-[#60A5FA] font-semibold">
                          Project {project.number}
                        </span>
                        <span className="tabular-nums opacity-70">{project.tagline}</span>
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-3 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors text-balance">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed mb-6">
                          {project.summary}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mono text-[#64748B] dark:text-[#94A3B8] mb-7">
                          {project.tech.map((t, idx) => (
                            <React.Fragment key={t}>
                              <span className="text-[#334155] dark:text-[#CBD5E1]">{t}</span>
                              {idx < project.tech.length - 1 && (
                                <span aria-hidden="true" className="opacity-40">·</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs mono text-[#64748B] dark:text-[#94A3B8]">
                        <span>
                          {project.liveUrl && project.liveUrl !== '#'
                            ? 'Live & Open Source'
                            : 'Architecture Breakdown'}
                        </span>

                        <div className="flex items-center gap-3">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                          >
                            Repo
                            <ArrowUpRight className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                          </a>
                          <span className="opacity-30">/</span>
                          <span className="inline-flex items-center gap-1.5 text-[#2563EB] dark:text-[#60A5FA] font-semibold group-hover:translate-x-0.5 transition-transform">
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  </ParallaxLayer>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
