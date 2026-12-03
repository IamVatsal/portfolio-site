"use client";
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { USER_INFO, PROJECTS } from '../Utils/constants';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface PreloaderProps {
  onRevealStart: () => void;
}

const INTRO_STORAGE_KEY = 'portfolio_bootloader_v2_seen';
const BOOT_DURATION_MS = 3000;
const MAX_FONT_WAIT_MS = 3000;
const BAR_BLOCKS = 24;

interface BootStep {
  atPercent: number;
  timeLabel: string;
  message: string;
}

const BOOT_STEPS: BootStep[] = [
  { atPercent: 5, timeLabel: '0.00s', message: 'initializing vatsal.live bootloader' },
  { atPercent: 28, timeLabel: '0.42s', message: 'loading obsidian slate palette & typography' },
  { atPercent: 56, timeLabel: '0.94s', message: `indexing ${String(PROJECTS.length).padStart(2, '0')} engineering projects & notes` },
  { atPercent: 84, timeLabel: '1.46s', message: 'calibrating smooth scroll & spring physics' },
  { atPercent: 100, timeLabel: '1.85s', message: 'boot complete — launching portfolio' },
];

function subscribeIntroAttr(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-intro'],
  });
  return () => observer.disconnect();
}

function getIntroAttrSnapshot() {
  return document.documentElement.hasAttribute('data-intro');
}

function getServerSnapshot() {
  return false;
}

const Preloader: React.FC<PreloaderProps> = ({ onRevealStart }) => {
  const isIntroMounted = useSyncExternalStore(
    subscribeIntroAttr,
    getIntroAttrSnapshot,
    getServerSnapshot
  );

  const [dismissed, setDismissed] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState(1);
  const startedRef = useRef(false);
  const counterRef = useRef<HTMLSpanElement>(null);
  const asciiBarRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isIntroMounted || startedRef.current) return;
    startedRef.current = true;

    document.documentElement.setAttribute('data-intro', 'active');

    let rafId = 0;
    let finishTimer = 0;
    let cancelled = false;
    let lastStepCount = 1;
    const startTime = performance.now();

    let fontsLoaded = false;
    const fontReadyPromise =
      typeof document !== 'undefined' && document.fonts?.ready
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => setTimeout(resolve, MAX_FONT_WAIT_MS)),
          ])
        : Promise.resolve();

    fontReadyPromise.then(() => {
      fontsLoaded = true;
    });

    // Smooth non-linear curve with brief micro-pauses like a real bootloader
    const bootEase = (t: number) => {
      if (t < 0.35) return 0.9 * t;
      if (t < 0.72) return 0.315 + 1.25 * (t - 0.35);
      return 0.7775 + (1 - 0.7775) * (1 - Math.pow(1 - (t - 0.72) / 0.28, 2));
    };

    const renderBar = (ratio: number) => {
      const safeRatio = Math.max(0, Math.min(1, ratio));
      const filled = Math.round(safeRatio * BAR_BLOCKS);
      const empty = Math.max(0, BAR_BLOCKS - filled);
      if (asciiBarRef.current) {
        asciiBarRef.current.textContent = `${'█'.repeat(filled)}${'░'.repeat(empty)}`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${safeRatio})`;
      }
    };

    const tick = (now: number) => {
      if (cancelled) return;

      const elapsed = Math.max(0, now - startTime);
      const rawProgress = Math.min(elapsed / BOOT_DURATION_MS, 1);
      const eased = Math.max(0, Math.min(1, bootEase(rawProgress)));

      const displayRatio =
        rawProgress >= 1 && !fontsLoaded ? 0.97 : eased;
      const percent = Math.round(displayRatio * 100);

      if (counterRef.current) {
        counterRef.current.textContent = String(percent).padStart(3, '0');
      }
      renderBar(displayRatio);

      // Unlock progressive boot log lines only at discrete thresholds
      let nextStepCount = 1;
      for (let i = 0; i < BOOT_STEPS.length; i++) {
        if (percent >= BOOT_STEPS[i].atPercent) {
          nextStepCount = i + 1;
        }
      }
      if (nextStepCount !== lastStepCount) {
        lastStepCount = nextStepCount;
        setVisibleSteps(nextStepCount);
      }

      if (rawProgress >= 1 && fontsLoaded) {
        if (counterRef.current) counterRef.current.textContent = '100';
        renderBar(1);
        setVisibleSteps(BOOT_STEPS.length);

        finishTimer = window.setTimeout(() => {
          if (cancelled) return;
          try {
            sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
          } catch {
            // Ignore storage restrictions
          }
          document.documentElement.setAttribute('data-intro', 'exiting');
          onRevealStart();
          setDismissed(true);
        }, 220);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [isIntroMounted, onRevealStart]);

  const handleExitComplete = () => {
    document.documentElement.removeAttribute('data-intro');
  };

  if (!isIntroMounted) return null;

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {!dismissed && (
        <motion.div
          key="terminal-bootloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.58, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[70] flex items-center justify-center px-4 sm:px-6 bg-[#F8FAFC] dark:bg-[#090B10] text-[#0F172A] dark:text-[#F1F5F9] select-none overflow-hidden"
        >
          {/* Subtle architectural dot matrix */}
          <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

          {/* Terminal Bootloader Window */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/95 dark:bg-[#111622]/95 shadow-2xl overflow-hidden backdrop-blur-md"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F1F5F9]/80 dark:bg-[#0D121C]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
              </div>
              <span className="mono text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                {USER_INFO.brandName} — bootloader
              </span>
              <span className="mono text-[11px] text-[#64748B] dark:text-[#64748B] tabular-nums">
                tty0
              </span>
            </div>

            {/* Boot Log Body */}
            <div className="p-5 sm:p-7 space-y-5">
              {/* Big Counter Header */}
              <div className="flex items-end justify-between pb-5 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                <div>
                  <div className="mono text-[11px] text-[#2563EB] dark:text-[#60A5FA] font-semibold mb-1">
                    {USER_INFO.name} · {USER_INFO.role}
                  </div>
                  <div className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]">
                    Booting workspace
                  </div>
                </div>

                <div className="flex items-baseline gap-0.5 mono font-bold text-4xl sm:text-5xl tracking-tight text-[#0F172A] dark:text-[#F1F5F9] tabular-nums">
                  <span ref={counterRef}>000</span>
                  <span className="text-lg sm:text-xl text-[#2563EB] dark:text-[#60A5FA]">%</span>
                </div>
              </div>

              {/* Progressive Boot Steps */}
              <div className="space-y-2.5 min-h-[132px] mono text-xs">
                {BOOT_STEPS.slice(0, visibleSteps).map((step, idx) => {
                  const isCurrent = idx === visibleSteps - 1;
                  return (
                    <motion.div
                      key={step.timeLabel}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className={`flex items-start gap-3 ${
                        isCurrent
                          ? 'text-[#0F172A] dark:text-[#F1F5F9]'
                          : 'text-[#64748B] dark:text-[#94A3B8]'
                      }`}
                    >
                      <span className="tabular-nums text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                        [{step.timeLabel}]
                      </span>
                      <span className="flex-1 leading-relaxed">
                        {step.message}
                        {isCurrent && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-2 h-3.5 bg-[#2563EB] dark:bg-[#3B82F6] ml-1.5 align-middle blinking-cursor"
                          />
                        )}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* ASCII Block Meter + GPU Hairline Bar */}
              <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-2.5">
                <div className="flex items-center justify-between mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                  <span className="tracking-tight overflow-hidden whitespace-nowrap">
                    [<span ref={asciiBarRef} className="text-[#2563EB] dark:text-[#60A5FA]">{'░'.repeat(BAR_BLOCKS)}</span>]
                  </span>
                  <span className="hidden sm:inline tabular-nums">
                    {visibleSteps}/{BOOT_STEPS.length} steps
                  </span>
                </div>

                <div className="w-full h-[3px] bg-[#E2E8F0] dark:bg-[#1E293B] rounded-full overflow-hidden">
                  <div
                    ref={progressBarRef}
                    style={{ transform: 'scaleX(0)' }}
                    className="w-full h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] will-change-transform"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
