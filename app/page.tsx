"use client";
import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Navbar, { NavSectionId } from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import HeroToWorkTransition from './components/HeroToWorkTransition';
import { ParallaxBackground } from './components/MotionPrimitives';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import FieldNotes from './components/FieldNotes';
import Philosophy from './components/Philosophy';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import NoteModal from './components/NoteModal';
import { Project, FieldNote } from './Utils/types';

const SECTION_IDS: NavSectionId[] = ['top', 'work', 'experience', 'skills', 'writing', 'contact'];

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('storage', callback);
  return () => {
    observer.disconnect();
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark');
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeIntroBlocking(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-intro'],
  });
  return () => observer.disconnect();
}

function getIntroBlockingSnapshot() {
  const val = document.documentElement.getAttribute('data-intro');
  return val === 'pending' || val === 'active';
}

function getServerIntroBlockingSnapshot() {
  return false;
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('top');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedNote, setSelectedNote] = useState<FieldNote | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [introRevealed, setIntroRevealed] = useState(false);

  const darkMode = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const isIntroBlocking = useSyncExternalStore(
    subscribeIntroBlocking,
    getIntroBlockingSnapshot,
    getServerIntroBlockingSnapshot
  );

  const heroReady = introRevealed || !isIntroBlocking;
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth momentum scrolling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while a modal or intro curtain is active
  useEffect(() => {
    const shouldPause = Boolean(
      selectedProject || selectedNote || isResumeOpen || (isIntroBlocking && !introRevealed)
    );
    if (shouldPause) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedProject, selectedNote, isResumeOpen, isIntroBlocking, introRevealed]);

  // Track scroll threshold & active section landmarks
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (y < 90) {
        setActiveSection('top');
      } else if (window.innerHeight + y >= document.documentElement.scrollHeight - 70) {
        setActiveSection('contact');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSectionId;
            if (SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = useCallback((target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: target === '#top' ? 0 : -88,
      });
    } else if (target === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleDarkMode = useCallback(() => {
    const nextDark = !document.documentElement.classList.contains('dark');
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, []);

  const handleRevealStart = useCallback(() => {
    setIntroRevealed(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090B10] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-300 font-sans relative">
        {/* Session-Aware Terminal Boot Preloader */}
        <Preloader onRevealStart={handleRevealStart} />

        {/* Top Floating Glass Navigation */}
        <Navbar
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onOpenResume={() => setIsResumeOpen(true)}
          scrolled={scrolled}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        {/* Main Content Sections */}
        <main>
          <Hero onNavigate={scrollToSection} ready={heroReady} />
          <HeroToWorkTransition onNavigate={scrollToSection} />
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
          <Experience />
          <Skills />
          <FieldNotes onSelectNote={(note) => setSelectedNote(note)} />
          <Philosophy />
          <ContactCTA />
        </main>

        {/* Footer */}
        <Footer
          onOpenResume={() => setIsResumeOpen(true)}
          onNavigate={scrollToSection}
        />

        {/* Animated Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        <NoteModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
        />

        {/* Multi-Plane Parallax Architectural Grid + Obsidian Spotlight */}
        <ParallaxBackground />
      </div>
    </MotionConfig>
  );
};

export default App;
