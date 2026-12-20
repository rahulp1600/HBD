import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface BokehSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  driftY: number;
  driftX: number;
}

export const SummerTransition: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Warm background shift: Hawkins dark -> amber dusk -> sunlit summer cream
  const warmBgOpacity = useTransform(scrollYProgress, [0.22, 0.56, 0.88], [0, 0.65, 1]);

  // #3: Organic golden film-burn light leaks sweeping across frame
  const burnLeftOpacity = useTransform(scrollYProgress, [0.18, 0.42, 0.62, 0.78], [0, 0.9, 0.45, 0]);
  const burnLeftX = useTransform(scrollYProgress, [0.18, 0.78], ['-18%', '12%']);

  const burnCenterOpacity = useTransform(scrollYProgress, [0.34, 0.54, 0.76], [0, 0.85, 0]);
  const burnCenterScale = useTransform(scrollYProgress, [0.34, 0.76], [0.7, 1.45]);

  // #4: Spores warming & blooming into golden sunlit bokeh
  const sporeFadeOut = useTransform(scrollYProgress, [0.1, 0.35, 0.52], [0.65, 0.85, 0]);
  const bokehFadeIn = useTransform(scrollYProgress, [0.32, 0.56, 0.86], [0, 0.88, 0.35]);
  const driftProgress = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  // Brief glowing summer chapter stamp
  const titleOpacity = useTransform(scrollYProgress, [0.4, 0.54, 0.68, 0.82], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.4, 0.82], [16, -12]);

  const particles = useMemo<BokehSpec[]>(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 8) % 90}%`,
        top: `${(i * 19 + 14) % 76}%`,
        size: 10 + (i % 4) * 10,
        driftY: -22 - (i % 5) * 12,
        driftX: (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 8),
      })),
    []
  );

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-28 bg-gradient-to-b from-[#06040a] via-[#d99566] to-[#f8efe6]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[115vh] bg-[#06040a] pointer-events-none select-none overflow-x-clip z-20"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#06040a]">
        {/* Base warm summer horizon fade rising over Hawkins night */}
        <motion.div
          style={{ opacity: warmBgOpacity }}
          className="absolute inset-0"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(180deg, #1f1722 0%, #8c5a4d 28%, #e2a778 58%, #f8efe6 92%, #f8efe6 100%)',
            }}
          />
        </motion.div>

        {/* #3: Golden Film-Burn Light Leak sweeping from the left edge */}
        <motion.div
          style={{ opacity: burnLeftOpacity, x: burnLeftX }}
          className="absolute -inset-y-10 -left-[18%] w-[75%] blur-3xl"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 40% 48%, rgba(251,146,60,0.88) 0%, rgba(217,119,6,0.52) 40%, rgba(254,215,170,0) 76%)',
            }}
          />
        </motion.div>

        {/* #3: Warm central analog film-burn flare */}
        <motion.div
          style={{ opacity: burnCenterOpacity, scale: burnCenterScale }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-[85vw] max-w-[900px] h-[65vh] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,247,237,0.92) 0%, rgba(253,186,116,0.68) 32%, rgba(234,88,12,0.28) 60%, transparent 78%)',
            }}
          />
        </motion.div>

        {/* #4: Remaining Hawkins spores fading out */}
        <motion.div style={{ opacity: sporeFadeOut }} className="absolute inset-0">
          {particles.map((p) => (
            <span
              key={`spore-${p.id}`}
              style={{
                left: p.left,
                top: p.top,
                width: 2 + (p.id % 3),
                height: 2 + (p.id % 3),
              }}
              className="absolute rounded-full bg-slate-200/80 shadow-[0_0_6px_rgba(239,68,68,0.45)]"
            />
          ))}
        </motion.div>

        {/* #4: Warm sunlit golden bokeh blooming upward */}
        <motion.div style={{ opacity: bokehFadeIn }} className="absolute inset-0">
          {particles.map((p) => (
            <BokehOrb key={`bokeh-${p.id}`} spec={p} progress={driftProgress} />
          ))}
        </motion.div>

        {/* Subtle analog chapter reveal wordmark */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <div className="text-center">
            <span className="block w-16 h-px mx-auto mb-3 bg-gradient-to-r from-transparent via-amber-100/90 to-transparent" />
            <span
              className="block font-serif italic font-medium text-3xl sm:text-5xl lg:text-6xl tracking-wide text-amber-50"
              style={{
                textShadow:
                  '0 4px 28px rgba(120,53,15,0.45), 0 0 24px rgba(251,191,36,0.4)',
              }}
            >
              Cousins Beach
            </span>
            <span className="block w-16 h-px mx-auto mt-3 bg-gradient-to-r from-transparent via-amber-100/90 to-transparent" />
          </div>
        </motion.div>

        {/* Subtle Film Grain */}
        <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />
      </div>
    </div>
  );
};

interface BokehOrbProps {
  spec: BokehSpec;
  progress: ReturnType<typeof useTransform<number, number>>;
}

const BokehOrb: React.FC<BokehOrbProps> = ({ spec, progress }) => {
  const y = useTransform(progress, [0, 1], [0, spec.driftY]);
  const x = useTransform(progress, [0, 1], [0, spec.driftX]);
  const scale = useTransform(progress, [0, 0.6, 1], [0.5, 1.15, 1]);

  return (
    <motion.span
      style={{
        left: spec.left,
        top: spec.top,
        width: spec.size,
        height: spec.size,
        x,
        y,
        scale,
        background:
          'radial-gradient(circle, rgba(255,251,235,0.85) 0%, rgba(253,186,116,0.42) 55%, rgba(251,146,60,0) 78%)',
      }}
      className="absolute rounded-full"
    />
  );
};
