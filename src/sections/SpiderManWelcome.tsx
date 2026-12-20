import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const SPIDEY_WELCOME_CONTENT = {
  heading: 'HEY, YOU!',
  message:
    "Well, well, look who's here! Got a little birthday surprise waiting for you. Sit back, enjoy the ride and don't skip anything, okay?",
  signOff: '— Your friendly neighborhood Spidey 🕷️',
};

export const SpiderManWelcome: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="spidey-welcome"
      className="relative w-full min-h-[100dvh] overflow-hidden bg-[#050811] text-slate-100 flex items-center"
    >
      {/* Subtle Dusk-to-Night Atmospheric Backdrop (matches the video ending & leads into the rift) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 28% 38%, rgba(220,38,38,0.16) 0%, transparent 65%), radial-gradient(ellipse 60% 45% at 78% 62%, rgba(37,99,235,0.16) 0%, transparent 65%), linear-gradient(180deg, #050811 0%, #091022 48%, #050811 100%)',
        }}
      />

      {/* Subtle Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-65" />

      {/* Content Grid: Hanging Spidey (left on desktop, top on mobile) + Welcome Message */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 pb-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-12">
        {/* Hanging Upside-Down Spider-Man Column */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start relative">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { y: -140, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 75, damping: 16, mass: 1.1 }}
            className="relative flex flex-col items-center"
          >
            {/* Subtle gentle pendulum sway once hanging */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: [-1.4, 1.4, -1.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center' }}
              className="relative flex flex-col items-center"
            >
              {/* Taut Silk Web Line Anchored to the Top Edge */}
              <div
                aria-hidden="true"
                className="w-[1.5px] h-[22vh] sm:h-[26vh] -mt-20 sm:-mt-28 -mb-14 sm:-mb-20 bg-gradient-to-b from-transparent via-slate-200/75 to-white/95"
              />

              {/* Crisp 100% Transparent Hanging Spider-Man Cutout */}
              <img
                src="/images/spideyyy1.png"
                alt="Spider-Man hanging upside down on a web"
                className="relative z-10 w-[210px] sm:w-[270px] lg:w-[320px] h-auto object-contain select-none"
                style={{
                  filter:
                    'drop-shadow(0 24px 40px rgba(0,0,0,0.85)) drop-shadow(0 0 28px rgba(220,38,38,0.18))',
                }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Welcome Message Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <span className="comic-greeting inline-block text-[2.75rem] sm:text-6xl lg:text-[4.5rem] leading-none -rotate-2 mb-5 sm:mb-6">
            {SPIDEY_WELCOME_CONTENT.heading}
          </span>

          <p
            className="max-w-xl mx-auto lg:mx-0 font-spidey text-[1.45rem] sm:text-[1.7rem] lg:text-[1.9rem] leading-[1.45] tracking-wide text-white/95"
            style={{ textShadow: '0 2px 14px rgba(0,0,0,0.85)' }}
          >
            {SPIDEY_WELCOME_CONTENT.message}
          </p>

          <p className="mt-5 font-display font-medium text-sm sm:text-base tracking-wide text-amber-200/95">
            {SPIDEY_WELCOME_CONTENT.signOff}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
