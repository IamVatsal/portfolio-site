"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { USER_INFO } from '../Utils/constants';
import { Code2, Moon, Sun, FileText, ArrowUpRight, Menu, X } from 'lucide-react';
import { GithubIcon } from './Icons';
import { SPRING_SNAPPY, EASE_OUT_EXPO, MagneticWrapper } from './MotionPrimitives';

export type NavSectionId = 'top' | 'work' | 'experience' | 'skills' | 'writing' | 'contact';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenResume: () => void;
  scrolled: boolean;
  activeSection: NavSectionId;
  onNavigate: (target: string, options?: { withTransition?: boolean }) => void;
}

const NAV_LINKS: { id: Exclude<NavSectionId, 'top'>; label: string; href: string }[] = [
  { id: 'work', label: 'work', href: '#work' },
  { id: 'experience', label: 'experience', href: '#experience' },
  { id: 'skills', label: 'skills', href: '#skills' },
  { id: 'writing', label: 'writing', href: '#writing' },
  { id: 'contact', label: 'contact', href: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleDarkMode,
  onOpenResume,
  scrolled,
  activeSection,
  onNavigate,
}) => {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href, { withTransition: true });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
      {/* Main Floating Glass Pill / Top Bar */}
      <div
        className={`pointer-events-auto relative mx-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
          scrolled
            ? 'max-w-5xl mt-2.5 sm:mt-3 rounded-2xl border border-[#E2E8F0]/90 dark:border-[#1E293B] bg-white/80 dark:bg-[#111622]/85 backdrop-blur-xl shadow-[0_10px_32px_-8px_rgba(15,23,42,0.12)] dark:shadow-[0_14px_38px_-8px_rgba(0,0,0,0.6)]'
            : 'max-w-6xl mt-0 rounded-none border border-transparent bg-transparent'
        }`}
      >
        <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <motion.a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            whileHover={{ x: 1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 group text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-lg"
          >
            <motion.div
              whileHover={{ rotate: 14, scale: 1.08 }}
              transition={SPRING_SNAPPY}
              className="w-7 h-7 rounded-lg border border-[#2563EB]/30 dark:border-[#3B82F6]/40 bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] group-hover:bg-[#2563EB] dark:group-hover:bg-[#3B82F6] group-hover:text-white transition-colors duration-200"
            >
              <Code2 className="w-4 h-4" />
            </motion.div>
            <span className="mono tracking-tight text-sm font-semibold">
              {USER_INFO.brandName}
            </span>
          </motion.a>

          {/* Zone 2: Desktop Navigation with Sliding Active Pill */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-transparent"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const isHovered = hoveredNav === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onMouseEnter={() => setHoveredNav(link.id)}
                  className={`relative px-3.5 py-1.5 text-xs mono uppercase tracking-wider whitespace-nowrap shrink-0 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#60A5FA] font-semibold'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {/* Hover ghost capsule */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg bg-[#E2E8F0]/60 dark:bg-[#1E293B]/70 -z-10"
                    />
                  )}

                  {/* Active section sliding pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 border border-[#2563EB]/25 dark:border-[#60A5FA]/30 -z-10"
                    />
                  )}

                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Actions (GitHub, Resume, Animated Theme Toggle, Mobile Trigger) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <motion.a
              href={USER_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs mono px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white/60 dark:bg-[#161D2C]/70 text-[#0F172A] dark:text-[#CBD5E1] hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
              title="View code on GitHub"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
            </motion.a>

            <MagneticWrapper strength={4}>
              <motion.button
                onClick={onOpenResume}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 text-xs mono font-medium px-3.5 py-1.5 rounded-lg bg-[#0F172A] dark:bg-[#3B82F6] text-white hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-[#090B10] transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </motion.button>
            </MagneticWrapper>

            <motion.button
              onClick={onToggleDarkMode}
              whileTap={{ scale: 0.9 }}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white/60 dark:bg-[#161D2C]/80 flex items-center justify-center text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50 transition-colors cursor-pointer overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {darkMode ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  >
                    <Sun className="w-4 h-4 text-amber-300" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  >
                    <Moon className="w-4 h-4 text-[#0F172A]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Hamburger Button */}
            <motion.button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              whileTap={{ scale: 0.92 }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-white/70 dark:bg-[#161D2C]/80 flex items-center justify-center text-[#0F172A] dark:text-[#F1F5F9] cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="w-4 h-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Hairline Scroll Progress Bar inside the Floating Pill */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className={`h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="pointer-events-auto md:hidden mt-2 mx-auto max-w-5xl rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/95 dark:bg-[#111622]/95 backdrop-blur-xl shadow-2xl p-4"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2, ease: EASE_OUT_EXPO }}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs mono uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#60A5FA] font-semibold border border-[#2563EB]/20 dark:border-[#3B82F6]/30'
                        : 'text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#161D2C]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[10px] opacity-60">0{idx + 2}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between gap-2">
              <a
                href={USER_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs mono px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#0F172A] dark:text-[#CBD5E1] w-full justify-center"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#2563EB] dark:text-[#60A5FA]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
