"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FieldNote } from '../Utils/types';
import { FIELD_NOTES, USER_INFO } from '../Utils/constants';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  ParallaxLayer,
  useIsDesktop,
  EASE_OUT_EXPO,
} from './MotionPrimitives';
import SectionBackdrop from './SectionBackdrop';

interface FieldNotesProps {
  onSelectNote: (note: FieldNote) => void;
}

const FieldNotes: React.FC<FieldNotesProps> = ({ onSelectNote }) => {
  const isDesktop = useIsDesktop();

  return (
    <section id="writing" className="py-24 md:py-32 relative overflow-hidden">
      <SectionBackdrop variant="notes" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header with Parallax */}
        <ParallaxLayer offset={44}>
          <Reveal className="mb-16">
            <div className="flex items-center gap-3 mb-3">
              <span className="mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider">
                05. Field Notes
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-2 text-balance">
                  Things I&apos;m thinking through.
                </h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] max-w-xl">
                  Essays, architectural breakdowns, and field observations on systems and AI.
                </p>
              </div>

              <a
                href={USER_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs mono text-[#2563EB] dark:text-[#60A5FA] hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>All notes on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>
        </ParallaxLayer>

        {/* 3 Column Grid with Staggered Column Parallax */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FIELD_NOTES.map((note, index) => {
            const isFeatured = note.featured;
            const columnOffset = isDesktop
              ? index % 3 === 1
                ? 105
                : 28
              : 18;

            return (
              <StaggerItem key={note.id} className="h-full">
                <ParallaxLayer
                  offset={columnOffset}
                  scaleRange={isDesktop ? [0.975, 0.985] : undefined}
                  className="h-full"
                >
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    onClick={() => onSelectNote(note)}
                    className={`h-full group rounded-2xl p-7 flex flex-col justify-between cursor-pointer border transition-colors duration-200 ${
                      isFeatured
                        ? 'bg-[#0F172A] dark:bg-gradient-to-br dark:from-[#16223B] dark:to-[#111622] text-[#F8FAFC] border-[#0F172A] dark:border-[#3B82F6]/45 shadow-md hover:border-[#2563EB] dark:hover:border-[#60A5FA]'
                        : 'bg-white dark:bg-[#111622] text-[#0F172A] dark:text-[#F1F5F9] border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50 shadow-xs'
                    }`}
                  >
                    <div>
                      <div
                        className={`flex items-center justify-between text-[11px] mono tracking-wider mb-6 pb-3 border-b tabular-nums ${
                          isFeatured
                            ? 'border-white/15 text-[#93C5FD]'
                            : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#2563EB] dark:text-[#60A5FA]'
                        }`}
                      >
                        <span>
                          {note.number} · {note.type}
                        </span>
                        <span
                          className={
                            isFeatured
                              ? 'text-[#CBD5E1]'
                              : 'text-[#64748B] dark:text-[#94A3B8]'
                          }
                        >
                          {note.readTime}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold tracking-tight mb-4 group-hover:underline underline-offset-4 leading-snug text-balance">
                        {note.title}
                      </h3>

                      <p
                        className={`text-sm leading-relaxed mb-6 ${
                          isFeatured
                            ? 'text-[#CBD5E1]'
                            : 'text-[#475569] dark:text-[#94A3B8]'
                        }`}
                      >
                        {note.excerpt}
                      </p>
                    </div>

                    <div
                      className={`pt-4 border-t flex items-center justify-between text-xs mono ${
                        isFeatured
                          ? 'border-white/15'
                          : 'border-[#E2E8F0] dark:border-[#1E293B]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 font-medium ${
                          isFeatured
                            ? 'text-[#93C5FD] group-hover:text-white'
                            : 'text-[#2563EB] dark:text-[#60A5FA] group-hover:text-[#0F172A] dark:group-hover:text-white'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {note.id === 'technical-rag'
                            ? 'Read the system notes'
                            : note.id === 'iot-sensor-inbox'
                              ? 'Read the build log'
                              : 'Open the notebook'}
                        </span>
                        <ArrowUpRight className="w-3 h-3 ml-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </motion.article>
                </ParallaxLayer>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default FieldNotes;
