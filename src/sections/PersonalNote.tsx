import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface NoteParagraph {
  text: string;
  emphasis?: boolean;
  quote?: boolean;
}

const NOTE_PARAGRAPHS: NoteParagraph[] = [
  {
    text: 'So, I was thinking about what to write here, and honestly, there are quite a few things I wanted to say.',
  },
  {
    text: "One thing I've always appreciated about you is how patiently you listen to all my random stories. 😂 Be it something completely silly, some random thought running through my head, or something that happened during my day, I could just come and tell you about it.",
  },
  {
    text: "And you know what? I really appreciated that.",
    emphasis: true,
  },
  {
    text: "Another thing I remember is how you'd always encourage me, even when I shared the smallest achievements. You never made those little things feel insignificant. You'd appreciate them, cheer me on and make me feel good about the progress I was making.",
  },
  {
    text: "Also, remember how I'd overthink literally every little thing? 😂 Your usual response was,",
  },
  {
    text: '"Arey Rahul, overthink cheyaku ra, just go with the flow!"',
    quote: true,
  },
  {
    text: "Well, funny enough, I'm actually trying to do that now. I've started taking things a little easier, worrying less about every small detail and just letting things happen. And honestly, it's been helping me.",
  },
  {
    text: "I don't know if you realise how much these little things matter, but they genuinely do.",
    emphasis: true,
  },
  {
    text: "I guess that's what makes someone a good friend. Not necessarily doing something extraordinary, but being patient, listening, encouraging and making someone feel comfortable enough to be themselves.",
  },
  {
    text: 'So, thank you for being that kind of friend.',
    emphasis: true,
  },
  {
    text: "And today, it's your turn to be celebrated!",
  },
  {
    text: 'I hope you keep achieving everything you work towards, find happiness in the little things, meet wonderful people and create countless beautiful memories.',
  },
];

export const PersonalNote: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="personal-note"
      className="relative w-full overflow-hidden bg-[#f6eadc] text-stone-800"
    >
      {/* Warm sunlit cream paper atmosphere blending directly from Conrad */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 40% at 50% 12%, rgba(253,186,116,0.28) 0%, transparent 70%), radial-gradient(ellipse 70% 45% at 80% 70%, rgba(186,230,253,0.22) 0%, transparent 70%), linear-gradient(180deg, #f6eadc 0%, #fcf7f1 18%, #fdf9f4 58%, #f6eadc 100%)',
        }}
      />

      {/* Subtle warm film grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-30" />

      <div
        style={{
          paddingTop: 'max(5rem, env(safe-area-inset-top))',
          paddingBottom: 'max(5.5rem, env(safe-area-inset-bottom))',
        }}
        className="relative z-10 max-w-2xl mx-auto px-6 sm:px-10"
      >
        {/* Minimal Letter Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="block w-14 h-px mx-auto mb-5 bg-amber-600/50" />
          <span className="font-display text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber-800/70">
            A Note From Rahul
          </span>
          <h2 className="mt-4 font-serif italic font-semibold text-4xl sm:text-5xl text-stone-800 leading-tight">
            Hey Aishuuu!
          </h2>
        </motion.div>

        {/* Full Heartfelt Letter — Nothing Cut Down */}
        <div className="space-y-6 sm:space-y-7">
          {NOTE_PARAGRAPHS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              {item.quote ? (
                <blockquote className="my-2 pl-5 py-2 border-l-2 border-amber-500/80">
                  <p className="font-serif italic font-semibold text-2xl sm:text-[1.75rem] leading-snug text-amber-900">
                    {item.text}
                  </p>
                </blockquote>
              ) : (
                <p
                  className={
                    item.emphasis
                      ? 'font-serif italic font-bold text-[1.45rem] sm:text-[1.7rem] leading-relaxed text-stone-900'
                      : 'font-display font-normal text-[1.04rem] sm:text-[1.12rem] leading-[1.8] text-stone-800'
                  }
                >
                  {item.text}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Closing Line */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-14 pt-8 border-t border-amber-700/20 text-center"
        >
          <p className="font-serif italic font-bold text-2xl sm:text-3xl text-stone-900">
            Keep being yourself, Aishuu. 🎀
          </p>
          <span className="mt-3 block font-handwritten font-bold text-2xl sm:text-3xl text-amber-800">
            — Rahul
          </span>
        </motion.div>
      </div>
    </section>
  );
};
