"use client";
import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { USER_INFO } from '../Utils/constants';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import { Reveal, ParallaxLayer, MagneticWrapper, useIsDesktop, SPRING_SNAPPY, EASE_OUT_EXPO } from './MotionPrimitives';
import SectionBackdrop from './SectionBackdrop';

const BURST_ANGLES = [0, 60, 120, 180, 240, 300];

const ContactCTA: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [copyBurstKey, setCopyBurstKey] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });

  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.65,
  });

  const glowY = useTransform(smoothScroll, [0, 1], prefersReducedMotion ? [0, 0] : [-110, 110]);
  const glowScale = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.85, 1.22, 0.9]
  );

  const handleCopyEmail = () => {
    try {
      navigator.clipboard?.writeText(USER_INFO.email);
    } catch {
      // Ignore clipboard permission rejections cleanly
    }
    setCopied(true);
    setCopyBurstKey((k) => k + 1);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full bg-[#2563EB] dark:bg-[#0D131F] text-white py-24 md:py-32 relative overflow-hidden border-t border-transparent dark:border-[#1E293B]"
    >
      <SectionBackdrop variant="contact" />

      <motion.div
        style={{ y: glowY, scale: glowScale }}
        className="hidden dark:block absolute -top-40 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 blur-3xl will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
        />
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <ParallaxLayer offset={isDesktop ? 38 : 16} className="lg:col-span-7">
            <Reveal>
              <div className="mono text-xs font-semibold text-white/75 dark:text-[#60A5FA] tracking-wider mb-4">
                07. Contact
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight text-balance">
                Have a good
                <br />
                problem?
              </h2>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  href={`mailto:${USER_INFO.email}`}
                  className="text-lg sm:text-2xl font-mono text-white hover:text-white/90 underline decoration-white/40 hover:decoration-white underline-offset-8 transition-colors flex items-center gap-2"
                >
                  <span>{USER_INFO.email}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <div className="relative inline-flex items-center">
                  <AnimatePresence>
                    {copyBurstKey > 0 && (
                      <motion.div
                        key={copyBurstKey}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                      >
                        <motion.span
                          initial={{ scale: 0.75, opacity: 0.75 }}
                          animate={{ scale: 1.9, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                          className="absolute inset-0 rounded-lg border border-emerald-300"
                        />
                        {BURST_ANGLES.map((deg) => {
                          const rad = (deg * Math.PI) / 180;
                          const tx = Math.cos(rad) * 26;
                          const ty = Math.sin(rad) * 18;
                          return (
                            <motion.span
                              key={deg}
                              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                              animate={{ x: tx, y: ty, scale: 0.3, opacity: 0 }}
                              transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                              className="absolute w-1.5 h-1.5 rounded-full bg-emerald-300"
                            />
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.92 }}
                    transition={SPRING_SNAPPY}
                    className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs mono transition-colors cursor-pointer ${
                      copied
                        ? 'bg-emerald-500/25 border border-emerald-300/60 text-white dark:bg-emerald-500/20 dark:border-emerald-400/50'
                        : 'bg-white/15 hover:bg-white/25 dark:bg-[#161D2C] dark:border dark:border-[#1E293B] dark:hover:border-[#3B82F6]/60 text-white'
                    }`}
                    title="Copy email to clipboard"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied-icon"
                          initial={{ scale: 0.5, rotate: -25, opacity: 0 }}
                          animate={{ scale: 1, rotate: 0, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy-icon"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          transition={{ duration: 0.14 }}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </motion.button>
                </div>
              </div>

              <p className="text-base text-white/85 dark:text-[#CBD5E1] max-w-md font-normal mb-8">
                No pitch decks required. Just a clear question.
              </p>

              <div className="mono text-xs text-white/75 dark:text-[#94A3B8] tracking-wider pt-6 border-t border-white/20 dark:border-[#1E293B]">
                Let&apos;s build something worth explaining
              </div>
            </Reveal>
          </ParallaxLayer>

          {/* Right Column: Interactive Direct Message Form */}
          <ParallaxLayer
            offset={isDesktop ? -72 : 20}
            scaleRange={isDesktop ? [0.97, 1.01] : undefined}
            className="lg:col-span-5"
          >
            <Reveal delay={0.1}>
              <div className="bg-white/12 dark:bg-[#111622] rounded-2xl p-7 border border-white/20 dark:border-[#1E293B] shadow-2xl backdrop-blur-md">
                <AnimatePresence mode="wait">
                  {formSubmitted ? (
                    <motion.div
                      key="submitted"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Message Ready</h3>
                      <p className="text-xs sm:text-sm text-white/85 dark:text-[#CBD5E1] max-w-xs mx-auto leading-relaxed">
                        Thank you for reaching out, {formState.name || 'friend'}. I&apos;ll read your note and reply at {formState.email}.
                      </p>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormState({ name: '', email: '', message: '' });
                        }}
                        className="mono text-xs text-white dark:text-[#60A5FA] hover:underline pt-2 cursor-pointer"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div className="text-xs mono tracking-wider text-white/85 dark:text-[#94A3B8] mb-2 font-semibold">
                        Drop a quick note
                      </div>

                      <div>
                        <label className="block text-xs mono text-white/80 dark:text-[#94A3B8] mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Ada Lovelace"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-black/15 dark:bg-[#161D2C] border border-white/20 dark:border-[#1E293B] focus:border-white/60 dark:focus:border-[#3B82F6] text-white placeholder-white/45 dark:placeholder-[#64748B] text-xs sm:text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs mono text-white/80 dark:text-[#94A3B8] mb-1.5">
                          Your Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="ada@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-black/15 dark:bg-[#161D2C] border border-white/20 dark:border-[#1E293B] focus:border-white/60 dark:focus:border-[#3B82F6] text-white placeholder-white/45 dark:placeholder-[#64748B] text-xs sm:text-sm focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs mono text-white/80 dark:text-[#94A3B8] mb-1.5">
                          The Problem / Idea
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          placeholder="We're building a system that needs low-latency telemetry and clean state handling..."
                          className="w-full px-3.5 py-2.5 rounded-lg bg-black/15 dark:bg-[#161D2C] border border-white/20 dark:border-[#1E293B] focus:border-white/60 dark:focus:border-[#3B82F6] text-white placeholder-white/45 dark:placeholder-[#64748B] text-xs sm:text-sm focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      <MagneticWrapper strength={4} className="block w-full">
                        <motion.button
                          type="submit"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          transition={SPRING_SNAPPY}
                          className="w-full py-3 rounded-lg bg-white text-[#0F172A] hover:bg-[#F1F5F9] dark:bg-[#3B82F6] dark:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#090B10] font-bold text-xs mono tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Note</span>
                        </motion.button>
                      </MagneticWrapper>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
