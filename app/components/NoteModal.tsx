"use client";
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FieldNote } from '../Utils/types';
import { X, Clock } from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface NoteModalProps {
  note: FieldNote | null;
  onClose: () => void;
}

const NoteModal: React.FC<NoteModalProps> = ({ note, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (note) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [note, onClose]);

  return (
    <AnimatePresence>
      {note && (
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
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto overscroll-contain bg-white dark:bg-[#111622] text-[#0F172A] dark:text-[#F1F5F9] rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-center text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#161D2C] transition-colors cursor-pointer"
              aria-label="Close note"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-6 pr-8">
              <div className="flex items-center gap-2 mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tracking-wider mb-2 tabular-nums">
                <span>
                  {note.number} · {note.type}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {note.readTime}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 text-balance">
                {note.title}
              </h2>

              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B] text-xs mono text-[#64748B] dark:text-[#94A3B8]">
                {note.tags.map((t, idx) => (
                  <React.Fragment key={t}>
                    <span className="text-[#334155] dark:text-[#CBD5E1]">#{t}</span>
                    {idx < note.tags.length - 1 && (
                      <span aria-hidden="true" className="opacity-40">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#334155] dark:text-[#CBD5E1] leading-relaxed font-normal">
              {note.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex justify-between items-center text-xs mono text-[#64748B] dark:text-[#94A3B8]">
              <span>Author: Vatsal</span>
              <button
                onClick={onClose}
                className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
              >
                Close Note
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NoteModal;
