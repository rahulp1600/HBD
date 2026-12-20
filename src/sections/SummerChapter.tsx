import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SUMMER_CONTENT } from '../data/summer';

export const SummerChapter: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { eyebrow, conrad } = SUMMER_CONTENT;

  return (
    <section
      id="chapter-3"
      className="relative w-full overflow-hidden bg-[#f8efe6] text-stone-800"
    >
      {/* Golden-Hour Beach Sky & Pastel Ocean Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 45% at 80% 10%, rgba(253,186,116,0.38) 0%, transparent 65%), radial-gradient(ellipse 75% 45% at 15% 48%, rgba(186,230,253,0.42) 0%, transparent 65%), radial-gradient(ellipse 90% 45% at 50% 92%, rgba(254,215,170,0.45) 0%, transparent 70%), linear-gradient(180deg, #f8efe6 0%, #fcf7f1 46%, #eaf3f7 82%, #f6eadc 100%)',
        }}
      />

      {/* Subtle Warm Horizon Waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-50"
      >
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,110 C280,170 540,55 860,115 C1120,165 1300,85 1440,110 L1440,200 L0,200 Z"
            fill="rgba(186,230,253,0.55)"
          />
          <path
            d="M0,145 C320,95 620,190 980,130 C1200,95 1340,150 1440,140 L1440,200 L0,200 Z"
            fill="rgba(253,230,196,0.55)"
          />
        </svg>
      </div>

      {/* Subtle Warm Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-35" />

      {/* ================= SHORT, CHARMING CONRAD CAMEO ================= */}
      <div
        style={{ paddingTop: 'max(5rem, env(safe-area-inset-top))' }}
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pb-16 sm:pb-24"
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.3em] text-amber-800/75">
            {eyebrow}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 sm:gap-12">
          {/* Conrad Photo Frame — Soft sunlit warmth, uncropped natural portrait */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 flex justify-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[360px]">
              {/* Soft golden halo behind Conrad */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] blur-2xl opacity-60"
                style={{
                  background:
                    'radial-gradient(circle, rgba(253,186,116,0.58) 0%, rgba(254,215,170,0.2) 60%, transparent 80%)',
                }}
              />
              <div className="relative rounded-[2rem] overflow-hidden shadow-[0_26px_60px_rgba(120,76,42,0.18)] border border-white/80 bg-[#f5ebe0]">
                <img
                  src={conrad.imageSrc}
                  alt={conrad.imageAlt}
                  className="w-full aspect-[4/5] object-cover object-top"
                />
                {/* Very subtle warm sunlight fade along bottom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(248,239,230,0.45) 0%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Short, Quiet Line (no long speech) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2.5 mb-4 text-amber-800/75">
              <span className="h-px w-6 bg-amber-600/60" />
              <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.26em]">
                {conrad.tag}
              </span>
            </div>

            <h2 className="font-serif italic font-bold text-[1.85rem] sm:text-3xl lg:text-[2.4rem] leading-[1.28] text-stone-800">
              “{conrad.line}”
            </h2>

            <p className="mt-4 font-display font-medium text-sm sm:text-base text-amber-900/85">
              {conrad.subline}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
