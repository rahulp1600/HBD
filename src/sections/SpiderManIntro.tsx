import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { CHAPTER_ONE_CONTENT } from '../data/chapters';
import { ScrollIndicator } from '../components/ScrollIndicator';

interface SpiderManIntroProps {
  onScrollNext?: () => void;
}

const BGM_SRC = '/audio/spidey-bgm.m4a';
const BGM_DURATION = 15; // seconds total
const BGM_FADE_START = 13.5; // smooth fade-out over the last 1.5s

export const SpiderManIntro: React.FC<SpiderManIntroProps> = ({ onScrollNext }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientVideoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const bgmDoneRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);

  // Only mount the blurred ambient duplicate video on tablet/desktop to save mobile RAM & decode
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
    if (isDesktop) {
      ambientVideoRef.current?.play().catch(() => {});
    }
  }, [isDesktop]);

  // Try starting the 15s Spider-Man BGM; if browser blocks autoplay, unlock on first tap/click
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAudio = () => {
      if (bgmDoneRef.current || soundMuted) return;
      audio.volume = 0.85;
      audio
        .play()
        .then(() => {
          setSoundPlaying(true);
        })
        .catch(() => {
          // Autoplay blocked until first user gesture
          setSoundPlaying(false);
        });
    };

    startAudio();

    const unlock = () => {
      if (!bgmDoneRef.current && audio.paused && !soundMuted) {
        startAudio();
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [soundMuted]);

  // Fade out smoothly from 13.5s -> 15s, then pause & stop
  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.currentTime >= BGM_DURATION) {
      audio.pause();
      audio.volume = 0;
      bgmDoneRef.current = true;
      setSoundPlaying(false);
      return;
    }

    if (audio.currentTime >= BGM_FADE_START) {
      const remaining = Math.max(0, BGM_DURATION - audio.currentTime);
      const ratio = remaining / (BGM_DURATION - BGM_FADE_START);
      audio.volume = Math.max(0, Math.min(0.85, ratio * 0.85));
    } else if (audio.volume !== 0.85) {
      audio.volume = 0.85;
    }
  };

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundPlaying && !audio.paused) {
      audio.pause();
      setSoundMuted(true);
      setSoundPlaying(false);
    } else {
      setSoundMuted(false);
      if (bgmDoneRef.current || audio.currentTime >= BGM_DURATION) {
        audio.currentTime = 0;
        bgmDoneRef.current = false;
      }
      audio.volume = 0.85;
      audio
        .play()
        .then(() => setSoundPlaying(true))
        .catch(() => {});
    }
  };

  // Trigger "Hi Aishuu" exactly when Spider-Man raises his hand to wave
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.currentTime >= CHAPTER_ONE_CONTENT.greetingTriggerTime && !showGreeting) {
      setShowGreeting(true);
    }
    if (video.currentTime >= CHAPTER_ONE_CONTENT.greetingTriggerTime + 0.45 && !showScrollCue) {
      setShowScrollCue(true);
    }
  };

  const handleVideoEnded = () => {
    setShowGreeting(true);
    setShowScrollCue(true);
  };

  const handleReplay = () => {
    setShowGreeting(false);
    setShowScrollCue(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    if (ambientVideoRef.current) {
      ambientVideoRef.current.currentTime = 0;
      ambientVideoRef.current.play().catch(() => {});
    }
    if (audioRef.current && !soundMuted) {
      bgmDoneRef.current = false;
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.85;
      audioRef.current
        .play()
        .then(() => setSoundPlaying(true))
        .catch(() => {});
    }
  };

  // Scroll-driven cinematic transition
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const dissolveOpacity = useTransform(scrollYProgress, [0.35, 0.95], [0, 1]);

  const { greeting, scrollPrompt, heroMedia } = CHAPTER_ONE_CONTENT;

  return (
    <section
      id="chapter-1"
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] overflow-hidden bg-[#050811] flex flex-col justify-between select-none"
    >
      {/* Hidden 15-second Spider-Man Intro BGM */}
      <audio
        ref={audioRef}
        src={BGM_SRC}
        preload="auto"
        onTimeUpdate={handleAudioTimeUpdate}
      />

      {/* ================= FULL-SCREEN VIDEO ================= */}
      <motion.div
        style={{
          scale: shouldReduceMotion ? 1 : mediaScale,
          y: shouldReduceMotion ? 0 : mediaY,
        }}
        className="absolute inset-0 pointer-events-none"
      >
        {heroMedia.type === 'video' && heroMedia.videoSrc ? (
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#050811]">
            {/* Ambient blurred full-bleed sky fill (desktop/tablet only) */}
            {isDesktop && (
              <video
                ref={ambientVideoRef}
                src={heroMedia.videoSrc}
                autoPlay
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-3xl opacity-55 brightness-75 saturate-125"
              />
            )}

            {/* Crisp centerpiece video: full-bleed on mobile, uncropped & feathered on desktop */}
            <video
              ref={videoRef}
              src={heroMedia.videoSrc}
              autoPlay
              muted
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleVideoEnded}
              className="relative z-10 w-full h-full object-cover object-center md:object-contain md:w-auto md:max-w-[92vw] video-feather-x"
            />
          </div>
        ) : (
          <img
            src={heroMedia.imageSrc}
            alt={heroMedia.alt}
            className="w-full h-full object-cover object-center"
          />
        )}

        {/* Very subtle bottom vignette for Scroll daaa legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-[28dvh]"
          style={{
            background:
              'linear-gradient(0deg, rgba(5,8,17,0.85) 0%, rgba(5,8,17,0.35) 55%, rgba(5,8,17,0) 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Film Grain */}
      <div className="absolute inset-0 film-grain pointer-events-none z-10" />

      {/* Minimal Top-Right Controls: Sound Toggle + Replay */}
      <div
        style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
        className="relative z-30 flex items-center justify-end gap-2 px-4 sm:px-8 sm:pt-6"
      >
        <button
          type="button"
          onClick={toggleSound}
          className={`flex items-center gap-1.5 h-9 px-3 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/15 transition active:scale-95 ${
            soundPlaying ? 'text-amber-200' : 'text-slate-100/80'
          }`}
          title={soundPlaying ? 'Mute intro music' : 'Play intro music'}
          aria-label={soundPlaying ? 'Mute intro music' : 'Play intro music'}
        >
          {soundPlaying ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          {!soundPlaying && !soundMuted && !bgmDoneRef.current && (
            <span className="text-[10px] font-display uppercase tracking-[0.18em]">
              Tap for sound
            </span>
          )}
        </button>

        {heroMedia.type === 'video' && (
          <button
            type="button"
            onClick={handleReplay}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/15 text-slate-100/80 hover:text-amber-200 transition active:scale-95"
            title="Replay"
            aria-label="Replay video"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* ================= "Hi Aishuu" BESIDE SPIDER-MAN WHEN HE WAVES ================= */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        <AnimatePresence>
          {showGreeting && (
            <motion.div
              initial={{ opacity: 0, scale: 0.65, rotate: -14 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="absolute top-[9%] right-[5%] sm:top-[18%] sm:right-[9%] md:right-[12%] lg:right-[14%] text-right"
            >
              <span className="comic-greeting block text-[3.25rem] sm:text-[4.75rem] md:text-[5.5rem] lg:text-[6.25rem] leading-[0.95]">
                {greeting}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ================= BOTTOM: "Scroll daaa" ================= */}
      <motion.div
        style={{
          opacity: textOpacity,
          paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
        }}
        className="relative z-30 flex justify-center sm:pb-9"
      >
        <AnimatePresence>
          {showScrollCue && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <ScrollIndicator label={scrollPrompt} onClick={onScrollNext} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Smooth Darkness Dissolve on Scroll Toward Next Section */}
      <motion.div
        style={{ opacity: dissolveOpacity }}
        className="absolute inset-0 bg-[#050811] pointer-events-none z-[25]"
      />
    </section>
  );
};
