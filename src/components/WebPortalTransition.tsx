import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface SporeSpec {
  id: number;
  x: number;
  y: number;
  size: number;
  driftX: number;
  driftY: number;
}

export const WebPortalTransition: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // 1) Crack draws downward through the center
  const crackLength = useTransform(scrollYProgress, [0.12, 0.38], [0, 1]);
  const crackOpacity = useTransform(scrollYProgress, [0.1, 0.25, 0.72, 0.86], [0, 1, 0.9, 0]);

  // 2) Left & right dark halves tear apart horizontally to open the rift
  const leftSplitX = useTransform(scrollYProgress, [0.34, 0.76], ['0%', '-52%']);
  const rightSplitX = useTransform(scrollYProgress, [0.34, 0.76], ['0%', '52%']);

  // 3) Glowing ember/crimson interior behind the tear
  const glowOpacity = useTransform(scrollYProgress, [0.18, 0.44, 0.74, 0.88], [0, 0.9, 0.65, 0]);
  const glowScaleX = useTransform(scrollYProgress, [0.22, 0.68], [0.06, 1.35]);

  // 4) Spores spilling outward as the rift opens
  const sporeOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.76, 0.88], [0, 0.85, 0.6, 0]);
  const sporeSpread = useTransform(scrollYProgress, [0.3, 0.78], [0, 1]);

  // 5) Brief clean Hawkins wordmark inside the opened rift
  const titleOpacity = useTransform(scrollYProgress, [0.42, 0.56, 0.7, 0.82], [0, 1, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0.42, 0.82], [0.92, 1.06]);

  const spores = useMemo<SporeSpec[]>(
    () =>
      Array.from({ length: 20 }, (_, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        return {
          id: i,
          x: 50 + dir * ((i * 3) % 6),
          y: 12 + ((i * 17) % 76),
          size: 2 + (i % 3),
          driftX: dir * (18 + (i % 5) * 14),
          driftY: (i % 3 === 0 ? -1 : 1) * (10 + (i % 4) * 8),
        };
      }),
    []
  );

  // Jagged organic vertical lightning-like rift crack path (viewBox 0 0 400 900)
  const riftPath =
    'M 200 0 L 194 75 L 210 148 L 186 226 L 214 312 L 182 396 L 218 474 L 188 562 L 212 648 L 192 732 L 208 815 L 200 900';

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-24 bg-gradient-to-b from-[#050811] via-[#1c0608] to-[#06040a]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[120vh] bg-[#06040a] pointer-events-none select-none overflow-x-clip z-20"
    >
      {/* Sticky full-viewport rift stage */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#06040a]">
        {/* Glowing Crimson Upside Down Interior Revealed Behind the Split */}
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            style={{ scaleX: glowScaleX }}
            className="w-full h-full origin-center"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  'radial-gradient(ellipse 52% 72% at 50% 50%, rgba(220,38,38,0.68) 0%, rgba(127,29,29,0.42) 38%, rgba(6,4,10,0.96) 78%)',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Spores spilling outward from the tear */}
        <motion.div
          style={{ opacity: sporeOpacity }}
          className="absolute inset-0 overflow-hidden"
        >
          {spores.map((s) => (
            <SporeParticle key={s.id} spore={s} progress={sporeSpread} />
          ))}
        </motion.div>

        {/* HAWKINS title glowing inside the opened rift */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <div className="text-center">
            <span className="block w-20 h-px mx-auto mb-3 bg-gradient-to-r from-transparent via-red-400/90 to-transparent shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
            <span
              className="block font-cinema text-3xl sm:text-5xl tracking-[0.28em] uppercase text-red-50 pl-[0.28em]"
              style={{
                textShadow:
                  '0 0 18px rgba(239,68,68,0.95), 0 0 42px rgba(153,27,27,0.85), 0 4px 18px rgba(0,0,0,0.9)',
              }}
            >
              Hawkins
            </span>
            <span className="block w-20 h-px mx-auto mt-3 bg-gradient-to-r from-transparent via-red-400/90 to-transparent shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
          </div>
        </motion.div>

        {/* LEFT dark curtain pulling away */}
        <motion.div
          style={{ x: leftSplitX }}
          className="absolute inset-y-0 left-0 w-[50.5%] bg-[#050811] border-r border-red-900/40"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(90deg, #050811 65%, rgba(127,29,29,0.18) 100%)',
            }}
          />
        </motion.div>

        {/* RIGHT dark curtain pulling away */}
        <motion.div
          style={{ x: rightSplitX }}
          className="absolute inset-y-0 right-0 w-[50.5%] bg-[#050811] border-l border-red-900/40"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(270deg, #050811 65%, rgba(127,29,29,0.18) 100%)',
            }}
          />
        </motion.div>

        {/* Jagged Glowing Rift Seam Cracking Down the Center */}
        <motion.svg
          viewBox="0 0 400 900"
          preserveAspectRatio="none"
          style={{ opacity: crackOpacity }}
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-24 sm:w-36 h-full overflow-visible"
        >
          {/* Outer ember red glow */}
          <motion.path
            d={riftPath}
            fill="none"
            stroke="#dc2626"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
            style={{ pathLength: crackLength, filter: 'blur(6px)' }}
          />
          {/* Inner sharp crimson fracture */}
          <motion.path
            d={riftPath}
            fill="none"
            stroke="#ef4444"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: crackLength }}
          />
          {/* Hot pale-amber/white core hairline */}
          <motion.path
            d={riftPath}
            fill="none"
            stroke="#fee2e2"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: crackLength }}
          />
        </motion.svg>

        {/* Subtle Film Grain */}
        <div className="absolute inset-0 film-grain opacity-50 pointer-events-none" />
      </div>
    </div>
  );
};

interface SporeParticleProps {
  spore: SporeSpec;
  progress: ReturnType<typeof useTransform<number, number>>;
}

const SporeParticle: React.FC<SporeParticleProps> = ({ spore, progress }) => {
  const x = useTransform(progress, [0, 1], ['0vw', `${spore.driftX}vw`]);
  const y = useTransform(progress, [0, 1], ['0vh', `${spore.driftY}vh`]);

  return (
    <motion.span
      style={{
        left: `${spore.x}%`,
        top: `${spore.y}%`,
        width: spore.size,
        height: spore.size,
        x,
        y,
      }}
      className="absolute rounded-full bg-red-100/80 shadow-[0_0_8px_rgba(239,68,68,0.85)]"
    />
  );
};
