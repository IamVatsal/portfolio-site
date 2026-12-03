"use client";
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../Utils/types';
import { X, ArrowUpRight, Cpu, Workflow, Lightbulb, AlertCircle } from 'lucide-react';
import { GithubIcon } from './Icons';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            data-lenis-prevent
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain bg-white dark:bg-[#111622] text-[#0F172A] dark:text-[#F1F5F9] rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-2xl p-6 sm:p-8 scrollbar-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-center text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#161D2C] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-6 pr-8">
              <div className="flex items-center gap-2 mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider mb-2">
                <span>Project {project.number}</span>
                <span>·</span>
                <span>{project.tagline}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3 text-balance">
                {project.title}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mono text-[#475569] dark:text-[#94A3B8] mb-8 pb-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              {project.tech.map((t, idx) => (
                <React.Fragment key={t}>
                  <span className="text-[#0F172A] dark:text-[#CBD5E1] font-medium">{t}</span>
                  {idx < project.tech.length - 1 && (
                    <span aria-hidden="true" className="opacity-40">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Problem & Solution Sections */}
            <div className="space-y-6 mb-8">
              <div>
                <div className="flex items-center gap-2 text-xs mono tracking-wider text-[#2563EB] dark:text-[#60A5FA] font-bold mb-2">
                  <AlertCircle className="w-4 h-4" />
                  The Problem &amp; Core Challenge
                </div>
                <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] bg-[#F8FAFC] dark:bg-[#161D2C] p-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                  {project.problem}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs mono tracking-wider text-[#2563EB] dark:text-[#60A5FA] font-bold mb-2">
                  <Cpu className="w-4 h-4" />
                  Engineering Solution
                </div>
                <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] bg-[#F8FAFC] dark:bg-[#161D2C] p-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                  {project.solution}
                </p>
              </div>

              {/* Architecture Pipeline */}
              <div>
                <div className="flex items-center gap-2 text-xs mono tracking-wider text-[#2563EB] dark:text-[#60A5FA] font-bold mb-2">
                  <Workflow className="w-4 h-4" />
                  System Architecture &amp; Data Flow
                </div>
                <div className="mono text-xs p-4 rounded-xl bg-[#0F172A] dark:bg-[#3B82F6] text-[#E2E8F0] border border-[#1E293B] overflow-x-auto">
                  <code>{project.architecture}</code>
                </div>
              </div>

              {/* Key Engineering Takeaway */}
              <div>
                <div className="flex items-center gap-2 text-xs mono tracking-wider text-[#2563EB] dark:text-[#60A5FA] font-bold mb-2">
                  <Lightbulb className="w-4 h-4" />
                  Key Engineering Takeaway
                </div>
                <p className="text-sm italic leading-relaxed text-[#334155] dark:text-[#CBD5E1] bg-[#F8FAFC] dark:bg-[#161D2C] p-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
                  &ldquo;{project.keyTakeaway}&rdquo;
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs mono font-semibold rounded-lg bg-[#0F172A] dark:bg-[#3B82F6] text-white hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-[#090B10] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Explore GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs mono font-semibold rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                  >
                    <span>Live Deployment</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="text-xs mono text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
              >
                Press ESC to close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
