import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { movieSound } from '../utils/sound';

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  size: number;
  driftX: number;
  rotate: number;
  duration: number;
  delay: number;
}

const FINALE_MESSAGE_LINES = [
  'Oka year inka complete chesav madam! 😂✨',
  "Jokes apart, I genuinely hope this year brings you lots of happiness, new experiences, unexpected adventures and everything you've been wishing for.",
  "May you achieve all the things you've been working towards, discover new things about yourself and make memories that you'll look back on with a big smile.",
  "Never stop being curious, never stop growing and most importantly, don't forget to enjoy the little moments along the way.",
  'Keep smiling, keep growing and enjoy your day to the fullest.',
  'Have an absolutely amazing birthday, Aishuuu!',
];

interface BirthdayFinaleProps {
  onReplayAll?: () => void;
}

export const BirthdayFinale: React.FC<BirthdayFinaleProps> = ({ onReplayAll }) => {
  const shouldReduceMotion = useReducedMotion();
  const [wished, setWished] = useState(false);

  const confetti = useMemo<ConfettiPiece[]>(() => {
    const colors = ['#fde047', '#fbbf24', '#fb923c', '#f472b6', '#ffffff', '#fda4af'];
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: `${4 + ((i * 23) % 92)}%`,
      color: colors[i % colors.length],
      size: 6 + (i % 4) * 2.5,
      driftX: ((i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 16)),
      rotate: (i % 2 === 0 ? 1 : -1) * (240 + (i % 4) * 120),
      duration: 2.8 + (i % 5) * 0.55,
      delay: (i % 10) * 0.08,
    }));
  }, []);

  const handleMakeWish = () => {
    if (wished) return;
    setWished(true);
    try {
      movieSound.playHeroLanding();
    } catch {
      // Safe fallback if audio context is unavailable
    }
  };

  return (
    <section
      id="chapter-4"
      className="relative w-full min-h-[100dvh] overflow-hidden bg-[#08060a] text-slate-100"
    >
      {/* Warm Candlelight Rooftop Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 50% 42%, rgba(251,146,60,0.2) 0%, rgba(180,83,9,0.1) 45%, transparent 78%), linear-gradient(180deg, #0c0810 0%, #110b0e 42%, #070508 100%)',
        }}
      />

      {/* Confetti Burst on "Make a Wish" */}
      <AnimatePresence>
        {wished && !shouldReduceMotion && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            {confetti.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 1 }}
                animate={{
                  y: '108vh',
                  x: piece.driftX,
                  rotate: piece.rotate,
                  opacity: [1, 1, 0.9, 0],
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                style={{
                  left: piece.left,
                  width: piece.size,
                  height: piece.size * 0.55,
                  backgroundColor: piece.color,
                  boxShadow: `0 0 8px ${piece.color}80`,
                }}
                className="absolute top-0 rounded-[2px]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Subtle Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-45" />

      <div
        style={{
          paddingTop: 'max(5rem, env(safe-area-inset-top))',
          paddingBottom: 'max(5.5rem, env(safe-area-inset-bottom))',
        }}
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 flex flex-col items-center"
      >
        {/* Subtle Finale Eyebrow */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-8 sm:mb-10"
        >
          <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.32em] text-amber-300/80">
            The Grand Finale
          </span>
          <h2 className="mt-3 font-serif italic font-semibold text-3xl sm:text-5xl text-amber-50">
            Everyone Showed Up For You.
          </h2>
        </motion.div>

        {/* Group Cake Photo (Max, Conrad, Spider-Man, Steve on NYC Rooftop) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[340px] sm:max-w-[400px]"
        >
          {/* Warm ambient halo behind frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.5rem] blur-3xl opacity-55"
            style={{
              background: wished
                ? 'radial-gradient(circle, rgba(253,224,71,0.45) 0%, rgba(251,146,60,0.3) 50%, transparent 78%)'
                : 'radial-gradient(circle, rgba(251,146,60,0.42) 0%, rgba(180,83,9,0.2) 55%, transparent 80%)',
            }}
          />

          <div className="relative rounded-[1.75rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.9)] ring-1 ring-amber-200/30 bg-[#0c080a]">
            <img
              src="/images/finale-group.jpg"
              alt="Max Mayfield, Conrad Fisher, Spider-Man, and Steve Harrington celebrating with a birthday cake on a New York rooftop"
              className="w-full h-auto object-cover"
            />

            {/* Subtle live candle flicker glow right over the cake area */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: wished ? [0.18, 0.3, 0.18] : [0.22, 0.44, 0.28, 0.48, 0.24],
                  scale: wished ? [1, 1.04, 1] : [0.96, 1.06, 0.99, 1.08, 0.97],
                }}
                transition={{
                  duration: wished ? 4 : 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute left-1/2 bottom-[16%] -translate-x-1/2 w-[56%] h-[24%] rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(254,240,138,0.65) 0%, rgba(251,146,60,0.35) 50%, transparent 78%)',
                }}
              />
            )}

            {/* Soft edge fade bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
              style={{
                background: 'linear-gradient(0deg, rgba(8,6,10,0.55) 0%, transparent 100%)',
              }}
            />
          </div>
        </motion.div>

        {/* Interactive "Make a Wish" Button -> Final Birthday Message Reveal */}
        <div className="mt-10 sm:mt-12 w-full max-w-2xl text-center">
          <AnimatePresence mode="wait">
            {!wished ? (
              <motion.div
                key="wish-button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
              >
                <button
                  type="button"
                  onClick={handleMakeWish}
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-orange-300 text-stone-950 font-display font-semibold text-xs sm:text-sm uppercase tracking-[0.22em] shadow-[0_12px_38px_rgba(251,191,36,0.42)] hover:shadow-[0_14px_46px_rgba(251,191,36,0.6)] hover:scale-[1.03] active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  <span>Make a Wish</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="wish-revealed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <span className="inline-flex items-center gap-2 font-display text-[10px] sm:text-xs uppercase tracking-[0.28em] text-amber-300/85">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Wish Made</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </span>

                <h3
                  className="font-serif italic font-semibold text-4xl sm:text-5xl lg:text-6xl text-amber-50 leading-tight"
                  style={{
                    textShadow: '0 4px 28px rgba(251,191,36,0.35)',
                  }}
                >
                  Happy Birthday, Aishuuu!
                </h3>

                <div className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

                <div className="space-y-4 max-w-xl mx-auto">
                  {FINALE_MESSAGE_LINES.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.2 + i * 0.14,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={
                        i === 0 || i === FINALE_MESSAGE_LINES.length - 1
                          ? 'font-serif italic font-bold text-[1.45rem] sm:text-2xl text-amber-100 leading-relaxed'
                          : 'font-display font-normal text-[1.03rem] sm:text-[1.1rem] text-slate-100/95 leading-[1.8]'
                      }
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.15 }}
                  className="pt-4 font-handwritten font-bold text-3xl sm:text-4xl text-amber-300"
                >
                  — Rahul
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Graceful Ending Credit + Replay From Start */}
        {onReplayAll && (
          <div className="mt-16 pt-8 border-t border-white/10 w-full max-w-xs text-center">
            <button
              type="button"
              onClick={onReplayAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/12 border border-white/12 text-[10px] font-display uppercase tracking-[0.22em] text-slate-300/85 hover:text-amber-200 transition active:scale-95"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Watch from the beginning</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
