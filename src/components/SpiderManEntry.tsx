import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { movieSound } from '../utils/sound';

type ScenePhase = 'intro' | 'swing' | 'webshot' | 'hero' | 'entering';

interface SpiderManEntryProps {
  onEnterComplete: () => void;
}

const WELCOME_LINE =
  "Hey! Looks like someone's birthday mission just started. Hang tight — your friends hid a whole movie behind this web.";

export const SpiderManEntry: React.FC<SpiderManEntryProps> = ({ onEnterComplete }) => {
  const [phase, setPhase] = useState<ScenePhase>('intro');
  const [typedText, setTypedText] = useState('');
  const [soundOn, setSoundOn] = useState(true);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [runId, setRunId] = useState(0);

  // Orchestrate the 4-beat opening movie sequence
  useEffect(() => {
    setPhase('intro');
    setTypedText('');

    const t1 = setTimeout(() => {
      setPhase('swing');
      movieSound.playSwingWhoosh();
    }, 550);

    const t2 = setTimeout(() => {
      setPhase('webshot');
      movieSound.playThwip();
    }, 2400);

    const t3 = setTimeout(() => {
      setPhase('hero');
      movieSound.playHeroLanding();
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [runId]);

  // Typewriter dialogue once Spider-Man lands in hero pose
  useEffect(() => {
    if (phase !== 'hero') return;
    let index = 0;
    setTypedText('');
    const interval = setInterval(() => {
      index++;
      setTypedText(WELCOME_LINE.slice(0, index));
      if (index >= WELCOME_LINE.length) {
        clearInterval(interval);
      }
    }, 24);
    return () => clearInterval(interval);
  }, [phase]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    setMouseOffset({ x, y });
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    movieSound.enabled = next;
  };

  const handleEnterClick = () => {
    if (phase === 'entering') return;
    setPhase('entering');
    movieSound.playThwip();
    setTimeout(() => movieSound.playEnterMovie(), 140);
    setTimeout(() => {
      onEnterComplete();
    }, 950);
  };

  const handleReplay = () => {
    setRunId((id) => id + 1);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100dvh] bg-[#05070B] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* ================= LAYER 1: NYC NIGHT SKYLINE & ATMOSPHERE ================= */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mouseOffset.x * -0.4}px, ${mouseOffset.y * -0.4}px, 0) scale(1.04)`,
        }}
      >
        {/* Deep Night Gradient + Red/Blue Spider-Verse Rim Glows */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(220,38,38,0.22),transparent_55%),radial-gradient(circle_at_20%_75%,rgba(37,99,235,0.24),transparent_55%),linear-gradient(180deg,#04060A_0%,#0B101D_65%,#05070B_100%)]" />

        {/* Halftone & Film Grain */}
        <div className="absolute inset-0 bg-halftone opacity-50" />
        <div className="absolute inset-0 film-grain opacity-70" />

        {/* Procedural NYC Skyline Silhouettes */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-[38vh] sm:h-[44vh] opacity-90"
        >
          <defs>
            <linearGradient id="cityFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#111827" />
              <stop offset="100%" stopColor="#05070B" />
            </linearGradient>
          </defs>
          {/* Back skyline */}
          <path
            d="M0,420 L0,250 L65,250 L65,170 L130,170 L130,235 L195,235 L195,120 L255,120 L255,210 L315,210 L315,85 L350,40 L385,85 L385,205 L465,205 L465,145 L540,145 L540,260 L620,260 L620,105 L690,105 L690,220 L770,220 L770,150 L845,150 L845,75 L880,25 L915,75 L915,190 L1000,190 L1000,130 L1080,130 L1080,245 L1170,245 L1170,115 L1255,115 L1255,215 L1340,215 L1340,160 L1440,160 L1440,420 Z"
            fill="#0A0F1A"
          />
          {/* Front skyline */}
          <path
            d="M0,420 L0,300 L90,300 L90,215 L175,215 L175,280 L270,280 L270,185 L360,185 L360,295 L450,295 L450,225 L560,225 L560,310 L655,310 L655,195 L750,195 L750,275 L865,275 L865,165 L955,165 L955,290 L1050,290 L1050,210 L1150,210 L1150,285 L1265,285 L1265,195 L1375,195 L1375,270 L1440,270 L1440,420 Z"
            fill="url(#cityFade)"
          />
          {/* Subtle lit city windows */}
          <g fill="#FBBF24" opacity="0.28">
            <rect x="205" y="140" width="6" height="8" />
            <rect x="220" y="140" width="6" height="8" />
            <rect x="205" y="160" width="6" height="8" />
            <rect x="335" y="110" width="5" height="9" />
            <rect x="350" y="128" width="5" height="9" />
            <rect x="640" y="130" width="7" height="7" />
            <rect x="660" y="145" width="7" height="7" />
            <rect x="875" y="95" width="6" height="10" />
            <rect x="890" y="115" width="6" height="10" />
            <rect x="1195" y="140" width="6" height="8" />
            <rect x="1215" y="155" width="6" height="8" />
          </g>
        </svg>
      </div>

      {/* ================= TOP HUD BAR ================= */}
      <header className="relative z-40 flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs tracking-widest text-slate-200 uppercase">
            NEW YORK // TONIGHT
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReplay}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-mono text-slate-200 transition active:scale-95"
            title="Replay Opening"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">REPLAY</span>
          </button>

          <button
            onClick={toggleSound}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 transition active:scale-95"
            aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-red-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>
        </div>
      </header>

      {/* ================= LAYER 2: INTRO TITLE CARD ================= */}
      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-30 flex flex-col items-center justify-center pointer-events-none px-4 text-center"
          >
            <span className="font-mono text-xs tracking-[0.35em] text-red-400 uppercase mb-2">
              SOMEONE SPECIAL MADE THIS FOR YOU
            </span>
            <h1 className="font-comic text-5xl sm:text-7xl tracking-wider text-white drop-shadow-[0_0_25px_rgba(239,68,68,0.5)]">
              WELCOME TO THE SURPRISE
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= LAYER 3: SWINGING SPIDER-MAN CUTOUT ================= */}
      <AnimatePresence>
        {(phase === 'swing' || phase === 'webshot') && (
          <motion.div
            key={`swing-${runId}`}
            initial={{ x: '-45vw', y: '-18vh', rotate: 28, scale: 0.72, opacity: 0 }}
            animate={
              phase === 'swing'
                ? {
                    x: ['-45vw', '0vw', '18vw'],
                    y: ['-12vh', '4vh', '-6vh'],
                    rotate: [28, -4, -18],
                    scale: [0.75, 1.02, 0.92],
                    opacity: [0, 1, 1],
                  }
                : {
                    x: '32vw',
                    y: '-25vh',
                    rotate: -30,
                    scale: 0.85,
                    opacity: 0,
                  }
            }
            transition={{
              duration: phase === 'swing' ? 1.75 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none"
          >
            {/* Dynamic Web Line Anchored Above */}
            <div className="relative flex flex-col items-center">
              <div className="w-[2px] h-[38vh] -mb-6 bg-gradient-to-b from-transparent via-white/80 to-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />

              {/* Clean Transparent Swinging Spider-Man Cutout */}
              <img
                src="/images/spidey-swing-cutout.png"
                alt="Spider-Man swinging across New York"
                className="w-[210px] xs:w-[240px] sm:w-[290px] h-auto object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.85)]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= LAYER 4: WEB-SHOT ACROSS SCREEN ================= */}
      <AnimatePresence>
        {(phase === 'webshot' || phase === 'hero' || phase === 'entering') && (
          <div className="fixed inset-0 z-25 pointer-events-none">
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              {/* Main diagonal silk strand shot across the viewport */}
              <motion.path
                d="M 880 140 L 70 820"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth={phase === 'webshot' ? 5 : 2}
                strokeLinecap="round"
                strokeDasharray={1200}
                fill="none"
                initial={{ strokeDashoffset: 1200, opacity: 0 }}
                animate={{
                  strokeDashoffset: 0,
                  opacity: phase === 'webshot' ? 0.95 : 0.28,
                }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              />
              {/* Secondary tension web strands */}
              <motion.path
                d="M 880 140 L 160 240"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="2"
                strokeDasharray={1000}
                fill="none"
                initial={{ strokeDashoffset: 1000, opacity: 0 }}
                animate={{
                  strokeDashoffset: 0,
                  opacity: phase === 'webshot' ? 0.7 : 0.16,
                }}
                transition={{ duration: 0.32, delay: 0.05 }}
              />
              <motion.path
                d="M 880 140 L 820 920"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.5"
                strokeDasharray={1000}
                fill="none"
                initial={{ strokeDashoffset: 1000, opacity: 0 }}
                animate={{
                  strokeDashoffset: 0,
                  opacity: phase === 'webshot' ? 0.65 : 0.15,
                }}
                transition={{ duration: 0.35, delay: 0.08 }}
              />
            </svg>

            {/* Comic "THWIP!" Impact Badge */}
            {phase === 'webshot' && (
              <motion.div
                initial={{ scale: 0, rotate: -18, opacity: 0 }}
                animate={{ scale: [0, 1.25, 1], rotate: [-18, -8, -10], opacity: 1 }}
                exit={{ scale: 1.4, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="fixed top-[22%] right-[12%] sm:right-[22%] px-4 py-1.5 bg-red-600 border-2 border-white shadow-[4px_4px_0px_#000] rounded-lg"
              >
                <span className="font-comic text-2xl sm:text-4xl tracking-wider text-white">
                  THWIP!!
                </span>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* ================= LAYER 5: HERO LANDING (Spider-Man_Red_and_Blue.webp) & WELCOME ================= */}
      <main className="relative z-30 flex-1 flex flex-col lg:flex-row items-center justify-center max-w-6xl w-full mx-auto px-4 sm:px-8 pb-8 pt-2 gap-6 lg:gap-10">
        <AnimatePresence>
          {(phase === 'hero' || phase === 'entering') && (
            <>
              {/* Hero Spider-Man Character */}
              <motion.div
                key={`hero-${runId}`}
                initial={{ y: -90, scale: 0.88, opacity: 0 }}
                animate={
                  phase === 'entering'
                    ? { scale: 1.35, opacity: 0, filter: 'blur(6px)' }
                    : { y: 0, scale: 1, opacity: 1 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 18,
                }}
                className="relative w-[240px] xs:w-[270px] sm:w-[340px] lg:w-[400px] shrink-0 flex items-center justify-center"
              >
                {/* Red/Blue Hero Aura */}
                <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-red-600/30 via-transparent to-blue-600/30 blur-3xl pointer-events-none" />

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  style={{
                    transform: `translate3d(${mouseOffset.x * 0.55}px, ${mouseOffset.y * 0.55}px, 0)`,
                  }}
                  className="relative w-full"
                >
                  <img
                    src="/images/spidey-hero-cutout.png"
                    alt="Spider-Man crouched on a ledge"
                    className="w-full h-auto object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.9)]"
                  />
                </motion.div>
              </motion.div>

              {/* Dialogue Bubble + Interactive Enter CTA */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={
                  phase === 'entering'
                    ? { opacity: 0, scale: 1.1 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full max-w-lg flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                {/* Comic-Cinema Speech Card */}
                <div className="relative w-full rounded-2xl bg-[#0F172A]/90 border-2 border-white/20 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-red-600 text-white font-comic tracking-wider text-sm">
                      SPIDER-MAN
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      FRIENDLY NEIGHBORHOOD INTRO
                    </span>
                  </div>

                  <p className="font-body text-base sm:text-lg text-slate-100 leading-relaxed min-h-[76px]">
                    {typedText}
                    <span className="inline-block w-2 h-5 ml-1 bg-red-500 animate-pulse align-middle" />
                  </p>
                </div>

                {/* Click to Enter Button */}
                <motion.button
                  onClick={handleEnterClick}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white font-display font-bold text-sm sm:text-base tracking-wide shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_45px_rgba(220,38,38,0.75)] border border-white/25 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>SHOOT WEB TO ENTER</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <span className="mt-3 font-mono text-[11px] text-slate-400">
                  TAP TO BEGIN THE JOURNEY
                </span>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </main>

      {/* ================= ENTERING CAMERA-PULL WEB FLASH ================= */}
      <AnimatePresence>
        {phase === 'entering' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75 }}
            className="fixed inset-0 z-50 bg-white pointer-events-none flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 3.5, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-32 h-32 rounded-full border-8 border-red-600"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
