import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  PanInfo,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Orbit, RotateCw, Sparkles, X } from 'lucide-react';
import { AISHUU_GALLERY } from '../data/gallery';

interface SpatialSlot {
  dx: number;
  dy: number;
  dz: number;
  mx: number;
  my: number;
  mz: number;
  rotY: number;
  rotZ: number;
  floatDelay: number;
  floatDur: number;
}

const SLOTS: SpatialSlot[] = [
  { dx: -12, dy: -10, dz: 115, mx: 0, my: -14, mz: 65, rotY: 3, rotZ: -2, floatDelay: 0, floatDur: 6.2 },
  { dx: -278, dy: -46, dz: -25, mx: -98, my: -96, mz: -36, rotY: 18, rotZ: -5, floatDelay: 0.9, floatDur: 7.4 },
  { dx: 270, dy: -36, dz: 15, mx: 98, my: -78, mz: -18, rotY: -17, rotZ: 4, floatDelay: 1.7, floatDur: 6.8 },
  { dx: -195, dy: 120, dz: -110, mx: -86, my: 116, mz: -80, rotY: 12, rotZ: 4.5, floatDelay: 2.3, floatDur: 7.9 },
  { dx: 198, dy: 114, dz: -85, mx: 88, my: 120, mz: -62, rotY: -13, rotZ: -3.5, floatDelay: 1.2, floatDur: 7.1 },
];

interface DustSpec {
  id: number;
  left: string;
  top: string;
  z: number;
  size: number;
  duration: number;
  delay: number;
}

interface TapSpark {
  id: number;
  x: number;
  y: number;
}

type LayoutMode = 'space' | 'orbit';

export const AishuuGallery: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);

  const photos = AISHUU_GALLERY.photos;
  const count = photos.length;

  const [mode, setMode] = useState<LayoutMode>('space');
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [sparks, setSparks] = useState<TapSpark[]>([]);

  // Scroll-linked entrance zoom (photos drift closer as you enter the room)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.55], [0.25, 1]);

  // Smooth 60fps camera orbit + drag state refs
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const orbitAngleRef = useRef(0);
  const currentCamRef = useRef({ rx: 0, ry: 0 });
  const sparkIdRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Reset flip when changing or closing photo
  useEffect(() => {
    setIsFlipped(false);
  }, [focusedIndex]);

  // Gentle continuous camera orbit (Space mode) or slow 360° carousel spin (Orbit mode)
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const rig = rigRef.current;
      if (!rig) return;

      if (mode === 'orbit') {
        if (!draggingRef.current && !shouldReduceMotion && focusedIndex === null) {
          orbitAngleRef.current += 0.14;
        }
        const targetRy = orbitAngleRef.current + dragOffsetRef.current.x * 2.2;
        const targetRx = -4 + dragOffsetRef.current.y * 0.4;
        currentCamRef.current.ry += (targetRy - currentCamRef.current.ry) * 0.08;
        currentCamRef.current.rx += (targetRx - currentCamRef.current.rx) * 0.08;
      } else {
        const t = now * 0.00038;
        const idleY = shouldReduceMotion || focusedIndex !== null ? 0 : Math.sin(t) * 11;
        const idleX = shouldReduceMotion || focusedIndex !== null ? 0 : Math.cos(t * 0.72) * 5;

        if (!draggingRef.current) {
          dragOffsetRef.current.x *= 0.94;
          dragOffsetRef.current.y *= 0.94;
        }

        const targetRy = idleY + dragOffsetRef.current.x;
        const targetRx = idleX + dragOffsetRef.current.y;
        currentCamRef.current.ry += (targetRy - currentCamRef.current.ry) * 0.06;
        currentCamRef.current.rx += (targetRx - currentCamRef.current.rx) * 0.06;
      }

      rig.style.transform = `rotateX(${currentCamRef.current.rx.toFixed(2)}deg) rotateY(${currentCamRef.current.ry.toFixed(2)}deg)`;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [focusedIndex, mode, shouldReduceMotion]);

  const spawnSpark = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = ++sparkIdRef.current;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setSparks((prev) => [...prev.slice(-8), { id, x, y }]);
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 650);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (focusedIndex !== null) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    spawnSpark(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || focusedIndex !== null) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 12) {
      dragMovedRef.current = true;
    }
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    if (mode === 'orbit') {
      orbitAngleRef.current += dx * 0.35;
      dragOffsetRef.current.y = Math.max(-18, Math.min(18, dragOffsetRef.current.y - dy * 0.14));
    } else {
      dragOffsetRef.current.x = Math.max(-26, Math.min(26, dragOffsetRef.current.x + dx * 0.15));
      dragOffsetRef.current.y = Math.max(-15, Math.min(15, dragOffsetRef.current.y - dy * 0.1));
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleCardClick = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    setFocusedIndex(idx);
  };

  const stepFocus = (delta: number) => {
    if (focusedIndex === null) return;
    setFocusedIndex((((focusedIndex + delta) % count) + count) % count);
  };

  const handleLightboxSwipe = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      stepFocus(1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      stepFocus(-1);
    }
  };

  const dust = useMemo<DustSpec[]>(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 94}%`,
        top: `${(i * 23 + 8) % 90}%`,
        z: -160 + (i % 5) * 85,
        size: 2.5 + (i % 4) * 1.8,
        duration: 6.5 + (i % 5) * 1.8,
        delay: (i % 6) * 0.5,
      })),
    []
  );

  const focusedPhoto = focusedIndex !== null ? photos[focusedIndex] : null;
  const orbitRadius = isMobile ? 148 : 295;

  return (
    <section
      id="aishuu-gallery"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0c0810] text-slate-100 select-none"
    >
      {/* Velvet twilight glow seamlessly blending from Conrad's warm beach light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 74% 52% at 50% 52%, rgba(251,146,60,0.2) 0%, rgba(190,24,93,0.1) 46%, transparent 78%), linear-gradient(180deg, #f6eadc 0%, #3a2326 9%, #140c16 24%, #0c0810 100%)',
        }}
      />

      {/* Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-45" />

      <div
        style={{
          paddingTop: 'max(6.5rem, env(safe-area-inset-top))',
          paddingBottom: 'max(5rem, env(safe-area-inset-bottom))',
        }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8"
      >
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-5 sm:mb-7"
        >
          <div className="inline-flex items-center gap-2 text-amber-300/85 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.28em]">
              {AISHUU_GALLERY.eyebrow}
            </span>
          </div>
          <h2 className="font-serif italic font-semibold text-4xl sm:text-5xl lg:text-6xl text-amber-50">
            {AISHUU_GALLERY.title}
          </h2>
          <p className="mt-2 font-body text-xs sm:text-sm text-amber-100/70 font-light">
            {AISHUU_GALLERY.subtitle}
          </p>

          {/* Interactive View Toggle: 3D Space vs Spinning Orbit Ring */}
          <div className="mt-5 inline-flex items-center p-1 rounded-full bg-white/8 border border-white/12 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setMode('space');
                dragOffsetRef.current = { x: 0, y: 0 };
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-display uppercase tracking-[0.2em] transition ${
                mode === 'space'
                  ? 'bg-amber-300/90 text-stone-950 font-semibold shadow-sm'
                  : 'text-amber-100/75 hover:text-amber-50'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>3D Space</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('orbit');
                dragOffsetRef.current = { x: 0, y: 0 };
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-display uppercase tracking-[0.2em] transition ${
                mode === 'orbit'
                  ? 'bg-amber-300/90 text-stone-950 font-semibold shadow-sm'
                  : 'text-amber-100/75 hover:text-amber-50'
              }`}
            >
              <Orbit className="w-3 h-3" />
              <span>Orbit Ring</span>
            </button>
          </div>
        </motion.div>

        {/* ================= 3D SPATIAL STAGE ================= */}
        <motion.div
          ref={stageRef}
          style={{
            scale: shouldReduceMotion ? 1 : stageScale,
            opacity: shouldReduceMotion ? 1 : stageOpacity,
            perspective: isMobile ? '900px' : '1200px',
            touchAction: 'pan-y',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative w-full h-[460px] sm:h-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Tap Sparkle Ripples */}
          <AnimatePresence>
            {sparks.map((s) => (
              <motion.span
                key={s.id}
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{ left: s.x - 16, top: s.y - 16 }}
                className="pointer-events-none absolute z-30 w-8 h-8 rounded-full border border-amber-200/80 shadow-[0_0_16px_rgba(251,191,36,0.6)]"
              />
            ))}
          </AnimatePresence>

          {/* Orbiting 3D Camera Rig */}
          <div
            ref={rigRef}
            className="relative w-full h-full flex items-center justify-center will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Multi-depth Floating Golden Dust */}
            {!shouldReduceMotion &&
              dust.map((d) => (
                <motion.span
                  key={d.id}
                  aria-hidden="true"
                  style={{
                    left: d.left,
                    top: d.top,
                    width: d.size,
                    height: d.size,
                    transform: `translateZ(${d.z}px)`,
                    background:
                      'radial-gradient(circle, rgba(255,247,237,0.95) 0%, rgba(253,186,116,0.35) 60%, transparent 100%)',
                  }}
                  animate={{ opacity: [0.16, 0.78, 0.16] }}
                  transition={{
                    duration: d.duration,
                    delay: d.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute rounded-full"
                />
              ))}

            {/* All 5 Real Portraits Floating in 3D Space OR Arranged in a Spinning Orbit Ring */}
            {photos.map((photo, idx) => {
              const slot = SLOTS[idx % SLOTS.length];
              const angleRad = ((idx * 360) / count) * (Math.PI / 180);

              const targetTransform =
                mode === 'orbit'
                  ? {
                      x: Math.sin(angleRad) * orbitRadius,
                      y: 0,
                      z: Math.cos(angleRad) * orbitRadius,
                      rotateY: (idx * 360) / count,
                      rotateZ: 0,
                      opacity: 1,
                    }
                  : {
                      x: isMobile ? slot.mx : slot.dx,
                      y: isMobile ? slot.my : slot.dy,
                      z: isMobile ? slot.mz : slot.dz,
                      rotateY: slot.rotY,
                      rotateZ: slot.rotZ,
                      opacity: (isMobile ? slot.mz : slot.dz) < -40 ? 0.82 : 1,
                    };

              const zVal = isMobile ? slot.mz : slot.dz;
              const explicitZIndex =
                mode === 'space' ? 20 + Math.round(zVal / 10) : 20 + Math.round(Math.cos(angleRad) * 10);

              return (
                <motion.div
                  key={photo.id}
                  style={{
                    transformStyle: 'preserve-3d',
                    zIndex: explicitZIndex,
                    pointerEvents: 'auto',
                  }}
                  initial={false}
                  animate={targetTransform}
                  transition={{
                    type: 'spring',
                    stiffness: 110,
                    damping: 20,
                    mass: 0.9,
                  }}
                  className="absolute"
                >
                  <motion.button
                    type="button"
                    onClick={(e) => handleCardClick(e, idx)}
                    aria-label={`Open ${photo.alt}`}
                    animate={
                      shouldReduceMotion || mode === 'orbit'
                        ? { y: 0 }
                        : { y: [-6, 6, -6] }
                    }
                    transition={{
                      duration: slot.floatDur,
                      delay: slot.floatDelay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.09 }}
                    whileTap={{ scale: 0.96 }}
                    className="group relative w-[132px] sm:w-[192px] p-2 sm:p-2.5 pb-6 sm:pb-7 rounded-md bg-[#faf5ef] shadow-[0_26px_60px_rgba(0,0,0,0.72)] ring-1 ring-amber-200/40 hover:ring-amber-300/90 hover:shadow-[0_30px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(251,191,36,0.3)] transition-shadow focus:outline-none cursor-pointer pointer-events-auto"
                  >
                    <div className="w-full aspect-[3/4] overflow-hidden rounded-[3px] bg-stone-900">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        draggable={false}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="absolute bottom-1.5 sm:bottom-2 inset-x-0 text-center font-handwritten font-bold text-xs sm:text-sm text-stone-600/85 tracking-wide">
                      {photo.label}
                    </span>
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick-pick 5-photo strip so ANY photo is 1 tap away in both 3D Space & Orbit Ring */}
        <div className="mt-4 flex items-center justify-center gap-2 sm:gap-2.5">
          {photos.map((photo, idx) => (
            <button
              key={`pick-${photo.id}`}
              type="button"
              onClick={() => setFocusedIndex(idx)}
              aria-label={`Open photo ${idx + 1}: ${photo.alt}`}
              className="w-11 h-14 sm:w-12 sm:h-16 rounded-md overflow-hidden border border-amber-200/30 hover:border-amber-300 opacity-75 hover:opacity-100 hover:scale-105 transition active:scale-95 shadow-md focus:outline-none"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>

        {/* Hint */}
        <p className="mt-3 text-center font-display text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-amber-200/65">
          {mode === 'orbit'
            ? 'Swipe horizontally to spin  •  Tap any photo to open & flip'
            : AISHUU_GALLERY.hint}
        </p>
      </div>

      {/* ================= FOCUSED POLAROID LIGHTBOX WITH 3D CARD FLIP ================= */}
      <AnimatePresence>
        {focusedPhoto && focusedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setFocusedIndex(null)}
            className="fixed inset-0 z-50 bg-black/84 backdrop-blur-md flex items-center justify-center p-5 sm:p-8"
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setFocusedIndex(null)}
              aria-label="Close photo"
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev / Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepFocus(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepFocus(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Swipeable & 3D-Flippable Polaroid */}
            <motion.div
              key={focusedPhoto.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleLightboxSwipe}
              initial={{ scale: 0.88, opacity: 0, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, rotate: -0.5 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 250, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center max-w-[330px] sm:max-w-[370px] w-full"
              style={{ perspective: '1200px' }}
            >
              <motion.button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                aria-label={isFlipped ? 'Flip back to photo' : 'Flip to read hidden note'}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full focus:outline-none cursor-pointer"
              >
                {/* FRONT: Real Polaroid Photo */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="w-full p-3 pb-10 rounded-lg bg-[#faf5ef] shadow-[0_32px_85px_rgba(0,0,0,0.9),0_0_50px_rgba(251,191,36,0.22)]"
                >
                  <div className="w-full aspect-[3/4] overflow-hidden rounded-[4px] bg-stone-900">
                    <img
                      src={focusedPhoto.src}
                      alt={focusedPhoto.alt}
                      draggable={false}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="mt-2.5 block text-center font-handwritten font-bold text-lg text-stone-600/90">
                    {focusedPhoto.label}
                  </span>
                </div>

                {/* BACK: Secret Handwritten Note */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 w-full h-full p-7 rounded-lg bg-[#f6ece0] shadow-[0_32px_85px_rgba(0,0,0,0.9),0_0_50px_rgba(251,191,36,0.22)] border border-amber-300/40 flex flex-col items-center justify-center text-center"
                >
                  <Sparkles className="w-5 h-5 text-amber-600/80 mb-4" />
                  <span className="font-display text-[10px] uppercase tracking-[0.28em] text-amber-800/70 mb-3">
                    Memory {focusedPhoto.label}
                  </span>
                  <p className="font-handwritten font-bold text-2xl sm:text-[1.7rem] text-stone-800 leading-snug">
                    {focusedPhoto.backNote}
                  </p>
                  <span className="mt-6 font-serif italic text-xs text-stone-500">
                    Tap to flip back
                  </span>
                </div>
              </motion.button>

              {/* Flip Button Hint + Caption */}
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 text-[10px] font-display uppercase tracking-[0.22em] text-amber-200 transition active:scale-95"
              >
                <RotateCw className="w-3 h-3" />
                <span>{isFlipped ? 'Show photo' : 'Tap card to flip note'}</span>
              </button>

              <p className="mt-3 text-center font-serif italic text-lg sm:text-xl text-amber-50/92 leading-snug">
                {focusedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
