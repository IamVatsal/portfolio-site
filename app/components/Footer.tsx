"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { USER_INFO } from '../Utils/constants';
import { Code2, ArrowUpRight, ArrowDown, ArrowUp } from 'lucide-react';
import { SPRING_SNAPPY } from './MotionPrimitives';

interface FooterProps {
  // onOpenResume: () => void;
  onNavigate: (target: string) => void;
}

const handleOpenPdf = () => {
    window.open(USER_INFO.resumeUrl, '_blank', 'noopener,noreferrer');
  };


const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#F8FAFC] dark:bg-[#090B10] border-t border-[#E2E8F0] dark:border-[#1E293B] py-16 text-[#0F172A] dark:text-[#CBD5E1] transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Left Brand Col */}
          <div className="max-w-sm">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
              className="flex items-center gap-2.5 group text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] mb-4"
            >
              <div className="w-7 h-7 rounded-lg border border-[#2563EB]/30 dark:border-[#3B82F6]/40 bg-[#2563EB]/10 dark:bg-[#111622] flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] group-hover:bg-[#2563EB] dark:group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="mono tracking-tight text-sm font-semibold">
                {USER_INFO.brandName}
              </span>
            </a>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed font-normal">
              Software engineer building close-to-the-metal software for curious people.
            </p>
          </div>

          {/* Right Navigation & Download Cols */}
          <div className="flex flex-wrap gap-12 sm:gap-20">
            {/* Elsewhere */}
            <div>
              <div className="text-[11px] mono text-[#64748B] dark:text-[#64748B] font-semibold mb-3">
                Elsewhere
              </div>
              <ul className="space-y-2.5 text-xs mono">
                <li>
                  <a
                    href={USER_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${USER_INFO.email}`}
                    className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    <span>Email</span>
                    <ArrowUpRight className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                  </a>
                </li>
                <li>
                  <a
                    href={USER_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Download */}
            <div>
              <div className="text-[11px] mono text-[#64748B] dark:text-[#64748B] font-semibold mb-3">
                Resources
              </div>
              <ul className="space-y-2.5 text-xs mono">
                <li>
                  <button
                    onClick={handleOpenPdf}
                    className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors text-left cursor-pointer"
                  >
                    <span>Resume</span>
                    <ArrowDown className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                  </button>
                </li>
                <li>
                  <motion.button
                    onClick={() => onNavigate('#top')}
                    whileHover={{ y: -1 }}
                    transition={SPRING_SNAPPY}
                    className="inline-flex items-center gap-1 text-[#334155] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors text-left cursor-pointer"
                  >
                    <span>Back to top</span>
                    <ArrowUp className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
                  </motion.button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] mono text-[#64748B] dark:text-[#64748B] tabular-nums">
          <div>
            © {new Date().getFullYear()} {USER_INFO.name}
          </div>
          <div className="flex items-center gap-2">
            <span>Built with curiosity</span>
            <span>·</span>
            <span>23.5901° N</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
