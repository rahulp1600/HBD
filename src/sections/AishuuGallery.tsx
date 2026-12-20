import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, PanInfo } from 'framer-motion';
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
  zIndex: number;
  floatDelay: number;
  floatDur: number;
}

const SLOTS: SpatialSlot[] = [
  { dx: -12, dy: -10, dz: 110, mx: 0, my: -14, mz: 60, rotY: 3, rotZ: -2, zIndex: 25, floatDelay: 0, floatDur: 6.2 },
  { dx: -278, dy: -46, dz: -25, mx: -98, my: -98, mz: -36, rotY: 18, rotZ: -5, zIndex: 18, floatDelay: 0.9, floatDur: 7.4 },
  { dx: 270, dy: -36, dz: 15, mx: 98, my: -80, mz: -18, rotY: -17, rotZ: 4, zIndex: 21, floatDelay: 1.7, floatDur: 6.8 },
  { dx: -195, dy: 120, dz: -110, mx: -88, my: 118, mz: -80, rotY: 12, rotZ: 4.5, zIndex: 14, floatDelay: 2.3, floatDur: 7.9 },
  { dx: 198, dy: 114, dz: -85, mx: 88, my: 122, mz: -62, rotY: -13, rotZ: -3.5, zIndex: 16, floatDelay: 1.2, floatDur: 7.1 },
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
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const cardWrapRefs = useRef<(HTMLDivElement | null)[]>([]);

  const photos = AISHUU_GALLERY.photos;
  const count = photos.length;

  const [mode, setMode] = useState<LayoutMode>('space');
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [sparks, setSparks] = useState<TapSpark[]>([]);

  // Mirror React state in refs for zero-stale-closure rAF + window pointer listeners
  const modeRef = useRef<LayoutMode>('space');
  const focusedRef = useRef<number | null>(null);
  modeRef.current = mode;
  focusedRef.current = focusedIndex;

  // Deterministic drag & momentum physics refs
  const draggingRef = useRef(false);
  const startPointerRef = useRef({ x: 0, y: 0 });
  const lastPointerRef = useRef({ x: 0, y: 0, t: 0 });
  const totalMoveRef = useRef(0);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const orbitAngleRef = useRef(0);
  const orbitVelocityRef = useRef(0);
  const currentCamRef = useRef({ rx: 0, ry: 0 });
  const sparkIdRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Reset flip whenever photo changes or closes
  useEffect(() => {
    setIsFlipped(false);
  }, [focusedIndex]);

  // Keyboard support in lightbox
  useEffect(() => {
    if (focusedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusedIndex(null);
      if (e.key === 'ArrowRight') {
        setFocusedIndex((prev) => (prev === null ? null : (prev + 1) % count));
      }
      if (e.key === 'ArrowLeft') {
        setFocusedIndex((prev) => (prev === null ? null : (prev - 1 + count) % count));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusedIndex, count]);

  // Attach global pointermove/up/cancel so dragging NEVER breaks if pointer leaves the stage
  useEffect(() => {
    const onWindowMove = (e: PointerEvent) => {
      if (!draggingRef.current || focusedRef.current !== null) return;
      const now = performance.now();
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      const dt = Math.max(1, now - lastPointerRef.current.t);

      totalMoveRef.current = Math.hypot(
        e.clientX - startPointerRef.current.x,
        e.clientY - startPointerRef.current.y
      );
      lastPointerRef.current = { x: e.clientX, y: e.clientY, t: now };

      if (modeRef.current === 'orbit') {
        const deltaDeg = dx * 0.42;
        orbitAngleRef.current += deltaDeg;
        // Smooth flick momentum velocity (deg per frame approx)
        orbitVelocityRef.current = Math.max(-6, Math.min(6, (deltaDeg / dt) * 16));
        dragOffsetRef.current.y = Math.max(-16, Math.min(16, dragOffsetRef.current.y - dy * 0.12));
      } else {
        dragOffsetRef.current.x = Math.max(-28, Math.min(28, dragOffsetRef.current.x + dx * 0.16));
        dragOffsetRef.current.y = Math.max(-16, Math.min(16, dragOffsetRef.current.y - dy * 0.1));
      }
    };

    const onWindowEnd = () => {
      draggingRef.current = false;
    };

    window.addEventListener('pointermove', onWindowMove, { passive: true });
    window.addEventListener('pointerup', onWindowEnd, { passive: true });
    window.addEventListener('pointercancel', onWindowEnd, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onWindowMove);
      window.removeEventListener('pointerup', onWindowEnd);
      window.removeEventListener('pointercancel', onWindowEnd);
    };
  }, []);

  // Single 60fps camera orbit + real-time zIndex update (so front-most orbit cards ALWAYS win clicks!)
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const rig = rigRef.current;
      if (!rig) return;

      if (modeRef.current === 'orbit') {
        if (!draggingRef.current && focusedRef.current === null) {
          // Decay flick momentum smoothly back into gentle auto-spin
          orbitAngleRef.current += orbitVelocityRef.current;
          orbitVelocityRef.current *= 0.94;
          if (!shouldReduceMotion && Math.abs(orbitVelocityRef.current) < 0.15) {
            orbitAngleRef.current += 0.15;
          }
          dragOffsetRef.current.y *= 0.94;
        }
        const targetRy = orbitAngleRef.current;
        const targetRx = -4 + dragOffsetRef.current.y;
        currentCamRef.current.ry += (targetRy - currentCamRef.current.ry) * 0.14;
        currentCamRef.current.rx += (targetRx - currentCamRef.current.rx) * 0.1;

        // Dynamically sort zIndex by live world Z depth so front cards are always clickable
        for (let i = 0; i < count; i++) {
          const wrap = cardWrapRefs.current[i];
          if (!wrap) continue;
          const worldAngle = (((i * 360) / count) + currentCamRef.current.ry) * (Math.PI / 180);
          wrap.style.zIndex = String(20 + Math.round(Math.cos(worldAngle) * 15));
        }
      } else {
        const t = now * 0.00038;
        const idleY = shouldReduceMotion || focusedRef.current !== null ? 0 : Math.sin(t) * 10;
        const idleX = shouldReduceMotion || focusedRef.current !== null ? 0 : Math.cos(t * 0.72) * 4.5;

        if (!draggingRef.current) {
          dragOffsetRef.current.x *= 0.94;
          dragOffsetRef.current.y *= 0.94;
        }

        const targetRy = idleY + dragOffsetRef.current.x;
        const targetRx = idleX + dragOffsetRef.current.y;
        currentCamRef.current.ry += (targetRy - currentCamRef.current.ry) * 0.08;
        currentCamRef.current.rx += (targetRx - currentCamRef.current.rx) * 0.08;

        for (let i = 0; i < count; i++) {
          const wrap = cardWrapRefs.current[i];
          if (!wrap) continue;
          wrap.style.zIndex = String(SLOTS[i % SLOTS.length].zIndex);
        }
      }

      rig.style.transform = `rotateX(${currentCamRef.current.rx.toFixed(2)}deg) rotateY(${currentCamRef.current.ry.toFixed(2)}deg)`;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, shouldReduceMotion]);

  const spawnSpark = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = ++sparkIdRef.current;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setSparks((prev) => [...prev.slice(-6), { id, x, y }]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 620);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (focusedRef.current !== null) return;
    draggingRef.current = true;
    totalMoveRef.current = 0;
    const now = performance.now();
    startPointerRef.current = { x: e.clientX, y: e.clientY };
    lastPointerRef.current = { x: e.clientX, y: e.clientY, t: now };
    orbitVelocityRef.current = 0;
    spawnSpark(e.clientX, e.clientY);
  };

  const handleCardActivate = (idx: number) => {
    // Only ignore if the pointer actually moved significantly (real drag/spin)
    if (totalMoveRef.current > 10) return;
    setFocusedIndex(idx);
  };

  const switchMode = (nextMode: LayoutMode) => {
    setMode(nextMode);
    modeRef.current = nextMode;
    draggingRef.current = false;
    dragOffsetRef.current = { x: 0, y: 0 };
    orbitVelocityRef.current = 0;
    if (nextMode === 'space') {
      // Gently reset camera angle so all 5 space cards re-center smoothly
      currentCamRef.current.ry = currentCamRef.current.ry % 360;
      if (currentCamRef.current.ry > 180) currentCamRef.current.ry -= 360;
      if (currentCamRef.current.ry < -180) currentCamRef.current.ry += 360;
    }
  };

  const stepFocus = (delta: number) => {
    setFocusedIndex((prev) => {
      if (prev === null) return null;
      return (((prev + delta) % count) + count) % count;
    });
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
      Array.from({ length: 20 }, (_, i) => ({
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
      className="relative w-full overflow-hidden bg-[#0c0810] text-slate-100 select-none"
    >
      {/* Velvet twilight glow seamlessly blending from warm paper note */}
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
        {/* Header + Mode Toggle (isolated above stage at z-30 so buttons ALWAYS click!) */}
        <div className="relative z-30 text-center mb-5 sm:mb-7">
          <div className="inline-flex items-center gap-2 text-amber-300/85 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.28em]">
              {AISHUU_GALLERY.eyebrow}
            </span>
          </div>
          <h2 className="font-serif italic font-semibold text-4xl sm:text-5xl lg:text-6xl text-amber-50">
            {AISHUU_GALLERY.title}
          </h2>
          <p className="mt-2 font-display text-xs sm:text-sm text-amber-100/75">
            {AISHUU_GALLERY.subtitle}
          </p>

          {/* Interactive View Toggle: 3D Space vs Spinning Orbit Ring */}
          <div className="mt-5 inline-flex items-center p-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
            <button
              type="button"
              onClick={() => switchMode('space')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-display uppercase tracking-[0.2em] transition cursor-pointer ${
                mode === 'space'
                  ? 'bg-amber-300 text-stone-950 font-semibold shadow-sm'
                  : 'text-amber-100/80 hover:text-amber-50'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>3D Space</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('orbit')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-display uppercase tracking-[0.2em] transition cursor-pointer ${
                mode === 'orbit'
                  ? 'bg-amber-300 text-stone-950 font-semibold shadow-sm'
                  : 'text-amber-100/80 hover:text-amber-50'
              }`}
            >
              <Orbit className="w-3 h-3" />
              <span>Orbit Ring</span>
            </button>
          </div>
        </div>

        {/* ================= 3D SPATIAL STAGE ================= */}
        <div
          ref={stageRef}
          style={{
            perspective: isMobile ? '900px' : '1200px',
            touchAction: mode === 'orbit' ? 'none' : 'pan-y',
          }}
          onPointerDown={handleStagePointerDown}
          className="relative z-10 w-full h-[450px] sm:h-[530px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Tap Sparkle Ripples */}
          <AnimatePresence>
            {sparks.map((s) => (
              <motion.span
                key={s.id}
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0.85 }}
                animate={{ scale: 2.1, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.58, ease: 'easeOut' }}
                style={{ left: s.x - 16, top: s.y - 16 }}
                className="pointer-events-none absolute z-40 w-8 h-8 rounded-full border border-amber-200/80 shadow-[0_0_16px_rgba(251,191,36,0.55)]"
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

            {/* All 5 Real Portraits Floating in 3D Space OR Spinning Orbit Ring */}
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
                      opacity: (isMobile ? slot.mz : slot.dz) < -40 ? 0.85 : 1,
                    };

              return (
                <motion.div
                  key={photo.id}
                  ref={(el) => {
                    cardWrapRefs.current[idx] = el;
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    zIndex: slot.zIndex,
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
                  <button
                    type="button"
                    onClick={() => handleCardActivate(idx)}
                    aria-label={`Open ${photo.alt}`}
                    style={{ backfaceVisibility: 'visible' }}
                    className="group relative w-[132px] sm:w-[192px] p-2 sm:p-2.5 pb-6 sm:pb-7 rounded-md bg-[#faf5ef] shadow-[0_26px_60px_rgba(0,0,0,0.72)] ring-1 ring-amber-200/40 hover:ring-amber-300/95 hover:scale-[1.06] active:scale-[0.97] transition-all duration-200 focus:outline-none cursor-pointer"
                  >
                    <div className="w-full aspect-[3/4] overflow-hidden rounded-[3px] bg-stone-900 pointer-events-none">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        draggable={false}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-1.5 sm:bottom-2 inset-x-0 text-center font-handwritten font-bold text-xs sm:text-sm text-stone-600/90 tracking-wide">
                      {photo.label}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick-Pick 5-Photo Strip (100% instant tap access in BOTH modes!) */}
        <div className="relative z-30 mt-5 flex items-center justify-center gap-2.5 sm:gap-3">
          {photos.map((photo, idx) => {
            const isSelected = focusedIndex === idx;
            return (
              <button
                key={`pick-${photo.id}`}
                type="button"
                onClick={() => setFocusedIndex(idx)}
                aria-label={`Open photo ${idx + 1}: ${photo.alt}`}
                className={`w-12 h-16 sm:w-14 sm:h-[4.5rem] rounded-lg overflow-hidden border transition active:scale-95 shadow-md cursor-pointer focus:outline-none ${
                  isSelected
                    ? 'border-amber-300 ring-2 ring-amber-300/60 scale-105 opacity-100'
                    : 'border-amber-200/30 hover:border-amber-300 opacity-80 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  draggable={false}
                  className="w-full h-full object-cover object-top pointer-events-none"
                />
              </button>
            );
          })}
        </div>

        {/* Hint */}
        <p className="relative z-20 mt-4 text-center font-display text-[11px] uppercase tracking-[0.22em] text-amber-200/75">
          {mode === 'orbit'
            ? 'Swipe anywhere on the ring to spin  •  Tap any photo to flip'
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
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-5 sm:p-8"
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setFocusedIndex(null)}
              aria-label="Close photo"
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95 cursor-pointer"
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
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95 cursor-pointer"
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
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition active:scale-95 cursor-pointer"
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
                  <span className="font-display text-[11px] uppercase tracking-[0.26em] text-amber-800/80 mb-3">
                    Memory {focusedPhoto.label}
                  </span>
                  <p className="font-handwritten font-bold text-[1.85rem] sm:text-[2rem] text-stone-800 leading-snug">
                    {focusedPhoto.backNote}
                  </p>
                  <span className="mt-6 font-serif italic text-sm text-stone-500">
                    Tap to flip back
                  </span>
                </div>
              </motion.button>

              {/* Flip Button Hint + Caption */}
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-display uppercase tracking-[0.2em] text-amber-200 transition active:scale-95 cursor-pointer"
              >
                <RotateCw className="w-3 h-3" />
                <span>{isFlipped ? 'Show photo' : 'Tap card to flip note'}</span>
              </button>

              <p className="mt-3 text-center font-serif italic font-semibold text-xl sm:text-2xl text-amber-50 leading-snug">
                {focusedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
