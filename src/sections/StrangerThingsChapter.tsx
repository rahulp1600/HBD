import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { STRANGER_THINGS_CONTENT, CharacterBeat, SteveBeat } from '../data/dialogues';

interface SporeConfig {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const MaxBeatSection: React.FC<{ beat: CharacterBeat; index: number }> = ({ beat, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const isRed = beat.accent === 'red';
  const imageOnRight = beat.imagePosition === 'right';

  return (
    <div
      id={beat.id}
      className="relative w-full py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Split Red/Blue Atmospheric Rim Glow behind Max */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full blur-3xl opacity-40 ${imageOnRight ? 'right-[4%] sm:right-[10%]' : 'left-[4%] sm:left-[10%]'
          }`}
        style={{
          background: isRed
            ? 'radial-gradient(circle, rgba(220,38,38,0.65) 0%, rgba(127,29,29,0.2) 50%, transparent 75%)'
            : 'radial-gradient(circle, rgba(59,130,246,0.55) 0%, rgba(220,38,38,0.22) 50%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-12">
        {/* Character Portrait Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 36, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-6 flex justify-center ${imageOnRight ? 'lg:order-2' : 'lg:order-1'
            }`}
        >
          <div className={`relative w-full ${beat.imageScaleClass} flex justify-center`}>
            {/* Subtle glowing rim silhouette behind character */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-6 bottom-12 rounded-full blur-2xl opacity-35"
              style={{
                background: isRed
                  ? 'linear-gradient(135deg, rgba(239,68,68,0.55), rgba(37,99,235,0.25))'
                  : 'linear-gradient(135deg, rgba(56,189,248,0.45), rgba(239,68,68,0.35))',
              }}
            />

            {/* Cropped bottom container gently masks image edge & corner watermark */}
            <div
              className="relative w-full overflow-hidden"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 78%, transparent 98%)',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 78%, transparent 98%)',
              }}
            >
              <img
                src={beat.imageSrc}
                alt={beat.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="relative z-10 w-full h-auto object-contain select-none -mb-3"
                style={{
                  filter: isRed
                    ? 'drop-shadow(0 18px 40px rgba(0,0,0,0.9)) drop-shadow(-8px 0 26px rgba(220,38,38,0.24))'
                    : 'drop-shadow(0 18px 40px rgba(0,0,0,0.9)) drop-shadow(8px 0 26px rgba(59,130,246,0.22))',
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Dialogue & Memory Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-6 text-center lg:text-left ${imageOnRight ? 'lg:order-1' : 'lg:order-2'
            }`}
        >
          {/* Minimal 80s Track Label */}
          <div
            className={`inline-flex items-center gap-2.5 mb-4 ${isRed ? 'text-red-400/90' : 'text-sky-300/90'
              }`}
          >
            <span
              className={`h-px w-6 ${isRed ? 'bg-red-500/80' : 'bg-sky-400/80'}`}
            />
            <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.26em]">
              {beat.tag}
            </span>
          </div>

          <h3 className="font-retro font-bold text-[1.7rem] sm:text-3xl lg:text-[2.3rem] leading-[1.2] text-slate-50 drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            {beat.heading}
          </h3>

          {/* Progressive Dialogue Lines */}
          <div className="mt-5 sm:mt-6 space-y-4 max-w-lg mx-auto lg:mx-0">
            {beat.lines.map((line, i) => (
              <motion.p
                key={i}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: 0.22 + i * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display font-normal text-[1.06rem] sm:text-lg leading-[1.68] text-slate-100/95"
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Minimal Editable Memory Strip (no boxy card clutter) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-7 pl-4 py-1 text-left max-w-md mx-auto lg:mx-0 border-l-2 ${
              isRed ? 'border-red-500/80' : 'border-sky-400/80'
            }`}
          >
            <span
              className={`block font-display text-[11px] uppercase tracking-[0.26em] mb-1.5 ${
                isRed ? 'text-red-300/90' : 'text-sky-300/90'
              }`}
            >
              {beat.memoryPlaceholder.label}
            </span>
            <p className="font-retro italic text-[1.05rem] sm:text-lg text-slate-100/95 leading-relaxed">
              {beat.memoryPlaceholder.note}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

const SteveBeatSection: React.FC<{ beat: SteveBeat; isLast: boolean }> = ({ beat, isLast }) => {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const isRed = beat.accent === 'red';
  const mediaOnRight = beat.mediaPosition === 'right';

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <div
      id={beat.id}
      style={isLast ? { paddingBottom: 'max(5.5rem, env(safe-area-inset-bottom))' } : undefined}
      className="relative w-full py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Atmospheric Hawkins Rim Glow behind Steve */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full blur-3xl opacity-35 ${mediaOnRight ? 'right-[4%] sm:right-[10%]' : 'left-[4%] sm:left-[10%]'
          }`}
        style={{
          background: isRed
            ? 'radial-gradient(circle, rgba(185,28,28,0.58) 0%, rgba(127,29,29,0.2) 55%, transparent 78%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.48) 0%, rgba(185,28,28,0.2) 55%, transparent 78%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-12">
        {/* Media Column (Video or Softly Vignetted Night Still) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-6 flex justify-center ${mediaOnRight ? 'lg:order-2' : 'lg:order-1'
            }`}
        >
          <div className="relative w-full max-w-[440px] sm:max-w-[520px] aspect-[4/3] sm:aspect-[3/2] rounded-2xl overflow-hidden shadow-[0_24px_55px_rgba(0,0,0,0.85)] border border-white/10 bg-[#06040a]">
            {beat.mediaType === 'video' ? (
              <video
                ref={videoRef}
                src={beat.mediaSrc}
                autoPlay
                muted
                playsInline
                preload="auto"
                aria-label={beat.mediaAlt}
                // Slight scale crops off the tiny top-left corner mark cleanly
                className="w-full h-full object-cover object-center scale-[1.14] origin-bottom-right"
              />
            ) : (
              <img
                src={beat.mediaSrc}
                alt={beat.mediaAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            )}

            {/* Replay Button beside the video (holds cleanly on last frame when ended) */}
            {beat.mediaType === 'video' && (
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay Steve video"
                title="Replay"
                className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 h-8 px-3 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-display uppercase tracking-[0.2em] text-slate-100 hover:text-sky-200 transition active:scale-95"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Replay</span>
              </button>
            )}

            {/* Soft Edge Vignette blends Steve seamlessly into the dark Hawkins background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: isRed
                  ? 'radial-gradient(ellipse at center, transparent 48%, rgba(6,4,10,0.72) 100%), linear-gradient(0deg, rgba(6,4,10,0.65) 0%, transparent 32%)'
                  : 'radial-gradient(ellipse at center, transparent 50%, rgba(6,4,10,0.68) 100%), linear-gradient(0deg, rgba(6,4,10,0.58) 0%, transparent 30%)',
              }}
            />
          </div>
        </motion.div>

        {/* Dialogue & Memory Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-6 text-center lg:text-left ${mediaOnRight ? 'lg:order-1' : 'lg:order-2'
            }`}
        >
          <div
            className={`inline-flex items-center gap-2.5 mb-4 ${isRed ? 'text-red-400/90' : 'text-sky-300/90'
              }`}
          >
            <span className={`h-px w-6 ${isRed ? 'bg-red-500/80' : 'bg-sky-400/80'}`} />
            <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.26em]">
              {beat.tag}
            </span>
          </div>

          <h3 className="font-retro font-bold text-[1.7rem] sm:text-3xl lg:text-[2.3rem] leading-[1.2] text-slate-50 drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            {beat.heading}
          </h3>

          <div className="mt-5 sm:mt-6 space-y-4 max-w-lg mx-auto lg:mx-0">
            {beat.lines.map((line, i) => (
              <motion.p
                key={i}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: 0.18 + i * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display font-normal text-[1.06rem] sm:text-lg leading-[1.68] text-slate-100/95"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-7 pl-4 py-1 text-left max-w-md mx-auto lg:mx-0 border-l-2 ${
              isRed ? 'border-red-500/80' : 'border-sky-400/80'
            }`}
          >
            <span
              className={`block font-display text-[11px] uppercase tracking-[0.26em] mb-1.5 ${
                isRed ? 'text-red-300/90' : 'text-sky-300/90'
              }`}
            >
              {beat.memoryPlaceholder.label}
            </span>
            <p className="font-retro italic text-[1.05rem] sm:text-lg text-slate-100/95 leading-relaxed">
              {beat.memoryPlaceholder.note}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export const StrangerThingsChapter: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  // Deterministic floating Upside Down spores
  const spores = useMemo<SporeConfig[]>(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 94}%`,
        top: `${(i * 29 + 11) % 92}%`,
        size: 2 + (i % 3),
        duration: 8 + (i % 5) * 2.2,
        delay: (i % 6) * 0.7,
        driftX: i % 2 === 0 ? 18 : -18,
      })),
    []
  );

  const { eyebrow, title, subtitle, maxBeats, steveBeats } = STRANGER_THINGS_CONTENT;

  return (
    <section
      id="chapter-2"
      className="relative w-full overflow-hidden bg-[#06040a] text-slate-100 border-t border-red-500/10"
    >
      {/* ================= ATMOSPHERIC BACKGROUND LAYERS ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 15% 18%, rgba(185,28,28,0.22) 0%, transparent 65%), radial-gradient(ellipse 70% 45% at 88% 58%, rgba(29,78,216,0.2) 0%, transparent 65%), radial-gradient(ellipse 65% 40% at 30% 88%, rgba(153,27,27,0.18) 0%, transparent 65%), linear-gradient(180deg, #050811 0%, #09050c 18%, #07060f 55%, #050509 100%)',
        }}
      />

      {/* Subtle 80s CRT Scanlines & Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 st-scanlines opacity-20" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-70" />

      {/* Floating Upside Down Spores */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {spores.map((spore) => (
            <motion.span
              key={spore.id}
              style={{
                left: spore.left,
                top: spore.top,
                width: spore.size,
                height: spore.size,
              }}
              animate={{
                y: [0, -34, 0],
                x: [0, spore.driftX, 0],
                opacity: [0.12, 0.52, 0.12],
              }}
              transition={{
                duration: spore.duration,
                delay: spore.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-slate-200/75 shadow-[0_0_8px_rgba(239,68,68,0.45)]"
            />
          ))}
        </div>
      )}

      {/* ================= CHAPTER OPENING HEADER ================= */}
      <div
        style={{ paddingTop: 'max(4.5rem, env(safe-area-inset-top))' }}
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center pb-8 sm:pb-12"
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.34em] text-red-400/85">
            {eyebrow}
          </span>

          {/* Subtle Stranger Things Red Title Bars */}
          <div className="mt-5 mb-5 flex flex-col items-center">
            <span className="block w-44 sm:w-64 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.8)] mb-3" />
            <h2 className="st-title text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.08em] leading-[1.08]">
              {title}
            </h2>
            <span className="block w-44 sm:w-64 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.8)] mt-3" />
          </div>

          <p className="max-w-xl mx-auto font-display font-normal text-[1.02rem] sm:text-lg text-slate-200/90 leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>

      {/* ================= MAX MAYFIELD STORY BEATS (BOTH SUPPLIED IMAGES) ================= */}
      <div className="relative z-10">
        {maxBeats.map((beat, idx) => (
          <MaxBeatSection key={beat.id} beat={beat} index={idx} />
        ))}
      </div>

      {/* ================= STEVE HARRINGTON SCENES (VIDEO + NIGHT CAR PHOTO) ================= */}
      <div className="relative z-10 pt-4">
        <div className="h-px w-24 mx-auto mb-6 bg-gradient-to-r from-transparent via-sky-400/55 to-transparent" />
        {steveBeats.map((beat, idx) => (
          <SteveBeatSection
            key={beat.id}
            beat={beat}
            isLast={idx === steveBeats.length - 1}
          />
        ))}
      </div>
    </section>
  );
};
