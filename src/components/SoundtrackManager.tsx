import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

type TrackKey = 'none' | 'sky' | 'bottu';

interface SoundtrackManagerProps {
  activeSectionId: string;
}

const TARGET_VOLUME = 0.52;
const FADE_MS = 900;

const sectionToTrack = (id: string): TrackKey => {
  if (id === 'spidey-welcome' || id === 'chapter-2') return 'sky';
  if (
    id === 'chapter-3' ||
    id === 'personal-note' ||
    id === 'aishuu-gallery' ||
    id === 'chapter-4'
  ) {
    return 'bottu';
  }
  return 'none';
};

export const SoundtrackManager: React.FC<SoundtrackManagerProps> = ({ activeSectionId }) => {
  const skyRef = useRef<HTMLAudioElement>(null);
  const bottuRef = useRef<HTMLAudioElement>(null);
  const activeTrackRef = useRef<TrackKey>('none');
  const unlockedRef = useRef(false);
  const mutedRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  const [muted, setMuted] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<TrackKey>('none');

  const fadeTo = (target: TrackKey) => {
    const sky = skyRef.current;
    const bottu = bottuRef.current;
    if (!sky || !bottu) return;

    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    activeTrackRef.current = target;
    setCurrentTrack(target);

    if (mutedRef.current || !unlockedRef.current) {
      if (target === 'none' || mutedRef.current) {
        sky.pause();
        bottu.pause();
      }
      return;
    }

    const startPlay = (el: HTMLAudioElement) => {
      if (el.paused) {
        el.volume = 0;
        el.play().catch(() => {});
      }
    };

    if (target === 'sky') startPlay(sky);
    if (target === 'bottu') startPlay(bottu);

    const skyGoal = target === 'sky' ? TARGET_VOLUME : 0;
    const bottuGoal = target === 'bottu' ? TARGET_VOLUME : 0;

    const steps = 18;
    const stepMs = FADE_MS / steps;
    const skyStart = sky.volume;
    const bottuStart = bottu.volume;
    let step = 0;

    fadeTimerRef.current = window.setInterval(() => {
      step++;
      const t = Math.min(1, step / steps);
      sky.volume = Math.max(0, Math.min(1, skyStart + (skyGoal - skyStart) * t));
      bottu.volume = Math.max(0, Math.min(1, bottuStart + (bottuGoal - bottuStart) * t));

      if (t >= 1) {
        if (fadeTimerRef.current) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
        if (skyGoal === 0) sky.pause();
        if (bottuGoal === 0) bottu.pause();
      }
    }, stepMs);
  };

  // Unlock HTMLAudio on the very first user gesture anywhere on the page
  useEffect(() => {
    const unlock = () => {
      if (!unlockedRef.current) {
        unlockedRef.current = true;
        fadeTo(sectionToTrack(activeSectionId));
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSectionId]);

  // Crossfade whenever the active section changes
  useEffect(() => {
    const nextTrack = sectionToTrack(activeSectionId);
    if (nextTrack !== activeTrackRef.current) {
      fadeTo(nextTrack);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSectionId]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) {
        window.clearInterval(fadeTimerRef.current);
      }
    };
  }, []);

  const handleToggle = () => {
    unlockedRef.current = true;
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setMuted(nextMuted);

    const sky = skyRef.current;
    const bottu = bottuRef.current;
    if (nextMuted) {
      sky?.pause();
      bottu?.pause();
    } else {
      fadeTo(sectionToTrack(activeSectionId));
    }
  };

  // Only show the subtle floating music pill once past the opening video
  const showPill = currentTrack !== 'none';

  return (
    <>
      <audio ref={skyRef} src="/audio/sky.m4a" preload="metadata" loop />
      <audio ref={bottuRef} src="/audio/bottu-juttu.mp3" preload="metadata" loop />

      {showPill && (
        <button
          type="button"
          onClick={handleToggle}
          style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
          aria-label={muted ? 'Unmute background music' : 'Mute background music'}
          title={muted ? 'Unmute music' : 'Mute music'}
          className="fixed right-4 z-40 flex items-center gap-1.5 h-9 px-3 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-display uppercase tracking-[0.2em] text-amber-100/90 shadow-lg transition active:scale-95"
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5 text-slate-300" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-amber-300" />
          )}
          <span className="hidden sm:inline">
            {muted ? 'Music Off' : currentTrack === 'sky' ? 'Sky' : 'Bottu, Juttu'}
          </span>
        </button>
      )}
    </>
  );
};
