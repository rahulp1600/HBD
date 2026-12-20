import React from 'react';
import { CHAPTERS } from '../data/chapters';

interface ChapterNavProps {
  activeChapterId: string;
}

export const ChapterNav: React.FC<ChapterNavProps> = ({ activeChapterId }) => {
  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Story chapters"
      className="fixed right-4 sm:right-7 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-4"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeChapterId;
        const isImplemented = true;

        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => isImplemented && handleJump(chapter.id)}
            disabled={!isImplemented}
            className={`group flex items-center gap-3 text-right transition-opacity ${
              isImplemented ? 'cursor-pointer' : 'cursor-default opacity-35'
            }`}
            title={`${chapter.number} — ${chapter.world}`}
          >
            <span
              className={`text-[10px] font-display uppercase tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? 'opacity-100 text-amber-200 translate-x-0'
                  : 'opacity-0 group-hover:opacity-80 text-slate-300 translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-2.5 h-2.5 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.75)]'
                  : 'w-1.5 h-1.5 bg-slate-400/50 group-hover:bg-slate-200'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};
