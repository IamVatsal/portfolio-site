"use client";
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { USER_INFO, EXPERIENCE, PROJECTS, SKILL_ROWS, EDUCATION } from '../Utils/constants';
import { X, Printer, MapPin, Mail, Globe } from 'lucide-react';
import { GithubIcon } from './Icons';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleOpenPdf = () => {
    window.open('https://iamvatsal.github.io/My-Resume/cv.pdf', '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-[#111622] text-[#0F172A] dark:text-[#F1F5F9] rounded-2xl shadow-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E293B]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Control Bar */}
            <div className="shrink-0 flex items-center justify-between px-6 py-3.5 bg-[#F8FAFC] dark:bg-[#0D121C] border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <span className="mono text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Vatsal_Resume_2026.pdf
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenPdf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs mono font-semibold rounded-lg bg-[#0F172A] dark:bg-[#3B82F6] text-white hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-[#090B10] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-center text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#161D2C] transition-colors cursor-pointer"
                  aria-label="Close resume"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Document */}
            <div className="min-h-0 p-8 sm:p-12 overflow-y-auto overscroll-contain font-sans leading-relaxed text-[#334155] dark:text-[#CBD5E1] bg-white dark:bg-[#111622] scrollbar-none">
              {/* Header */}
              <div className="border-b-2 border-[#0F172A] dark:border-[#1E293B] pb-6 mb-6">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F1F5F9] tracking-tight mb-2">
                  VATSAL
                </h1>
                <div className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-3 tracking-wide">
                  SOFTWARE ENGINEER · SYSTEMS &amp; WEB DEVELOPMENT
                </div>

                <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs mono text-[#64748B] dark:text-[#94A3B8]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                    Himatnagar, Gujarat, India
                  </span>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a
                    href={`mailto:${USER_INFO.email}`}
                    className="flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline decoration-[#CBD5E1] dark:decoration-[#334155] underline-offset-4 transition-colors"
                  >
                    <Mail className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                    {USER_INFO.email}
                  </a>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a
                    href={USER_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline decoration-[#CBD5E1] dark:decoration-[#334155] underline-offset-4 transition-colors"
                  >
                    <GithubIcon className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                    github.com/IamVatsal
                  </a>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a
                    href={USER_INFO.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline decoration-[#CBD5E1] dark:decoration-[#334155] underline-offset-4 transition-colors"
                  >
                    <Globe className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                    vatsal.live
                  </a>
                </div>
              </div>

              {/* Education */}
              <div className="mb-7">
                <h2 className="text-xs font-bold mono uppercase tracking-widest text-[#2563EB] dark:text-[#60A5FA] border-b border-[#E2E8F0] dark:border-[#1E293B] pb-1.5 mb-3">
                  Education
                </h2>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                  <span className="font-bold text-sm text-[#0F172A] dark:text-[#F1F5F9]">
                    {EDUCATION.degree}
                  </span>
                  <span className="text-xs mono text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                    {EDUCATION.period}
                  </span>
                </div>
                <div className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  {EDUCATION.institution} · {EDUCATION.focus}
                </div>
              </div>

              {/* Experience Section */}
              <div className="mb-7">
                <h2 className="text-xs font-bold mono uppercase tracking-widest text-[#2563EB] dark:text-[#60A5FA] border-b border-[#E2E8F0] dark:border-[#1E293B] pb-1.5 mb-3">
                  Work &amp; Internship Experience
                </h2>

                {EXPERIENCE.map((exp) => (
                  <div key={exp.id} className="mb-4 last:mb-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                      <div>
                        <span className="font-bold text-sm text-[#0F172A] dark:text-[#F1F5F9]">
                          {exp.role}
                        </span>
                        <span className="text-[#94A3B8] dark:text-[#475569] mx-1.5">—</span>
                        <span className="font-semibold text-sm text-[#334155] dark:text-[#CBD5E1]">
                          {exp.company}
                        </span>
                        <span className="text-xs mono text-[#64748B] dark:text-[#94A3B8] ml-2">
                          ({exp.type})
                        </span>
                      </div>
                      <span className="text-xs mono text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap tabular-nums">
                        {exp.period} ({exp.duration}) · {exp.location}
                      </span>
                    </div>

                    <ul className="list-disc list-inside text-xs text-[#334155] dark:text-[#CBD5E1] space-y-1.5 pl-1 mt-2">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="leading-normal">
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Selected Technical Projects */}
              <div className="mb-7">
                <h2 className="text-xs font-bold mono uppercase tracking-widest text-[#2563EB] dark:text-[#60A5FA] border-b border-[#E2E8F0] dark:border-[#1E293B] pb-1.5 mb-3">
                  Selected Technical Projects
                </h2>

                <div className="space-y-4">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#161D2C] border border-[#E2E8F0] dark:border-[#1E293B]"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                        <span className="font-bold text-sm text-[#0F172A] dark:text-[#F1F5F9]">
                          {p.title}
                        </span>
                        <span className="text-xs mono text-[#2563EB] dark:text-[#60A5FA]">
                          {p.tech.slice(0, 4).join(' · ')}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1] leading-normal">
                        {p.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-bold mono uppercase tracking-widest text-[#2563EB] dark:text-[#60A5FA] border-b border-[#E2E8F0] dark:border-[#1E293B] pb-1.5 mb-3">
                  Technical Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {SKILL_ROWS.map((row) => (
                    <div key={row.category} className="flex items-baseline gap-2">
                      <span className="font-bold text-[#0F172A] dark:text-[#F1F5F9] mono w-36 shrink-0">
                        {row.category}:
                      </span>
                      <span className="text-[#475569] dark:text-[#CBD5E1]">
                        {row.skills.join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
