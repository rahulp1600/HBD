import React, { useEffect, useState } from 'react';
import { ChapterNav } from './components/ChapterNav';
import { SoundtrackManager } from './components/SoundtrackManager';
import { WebPortalTransition } from './components/WebPortalTransition';
import { SummerTransition } from './components/SummerTransition';
import { SpiderManIntro } from './sections/SpiderManIntro';
import { SpiderManWelcome } from './sections/SpiderManWelcome';
import { StrangerThingsChapter } from './sections/StrangerThingsChapter';
import { SummerChapter } from './sections/SummerChapter';
import { PersonalNote } from './sections/PersonalNote';
import { AishuuGallery } from './sections/AishuuGallery';
import { BirthdayFinale } from './sections/BirthdayFinale';

export const App: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState('chapter-1');

  useEffect(() => {
    const sections = [
      'chapter-1',
      'spidey-welcome',
      'chapter-2',
      'chapter-3',
      'personal-note',
      'aishuu-gallery',
      'chapter-4',
    ]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { threshold: 0.25 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToWelcome = () => {
    const next = document.getElementById('spidey-welcome');
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative bg-[#050811] text-slate-100 overflow-x-clip">
      <ChapterNav activeChapterId={activeChapter} />
      <SoundtrackManager activeSectionId={activeChapter} />

      {/* 01. OPENING VIDEO + 15s BGM: SPIDER-MAN SWINGS & WAVES -> HI AISHUU / SCROLL DAAA */}
      <SpiderManIntro onScrollNext={scrollToWelcome} />

      {/* 02. HANGING SPIDER-MAN (spideyyy1) WELCOME MESSAGE */}
      <SpiderManWelcome />

      {/* 03. UPSIDE DOWN RIFT TEAR TRANSITION */}
      <WebPortalTransition />

      {/* 04. STRANGER THINGS — MAX MAYFIELD & STEVE HARRINGTON */}
      <StrangerThingsChapter />

      {/* 05. FILM-BURN + SPORES-TO-GOLDEN-BOKEH TRANSITION */}
      <SummerTransition />

      {/* 06. CONRAD CAMEO (COUSINS BEACH) */}
      <SummerChapter />

      {/* 07. RAHUL'S PERSONAL NOTE (FULL HEARTFELT LETTER) */}
      <PersonalNote />

      {/* 08. AISHUU'S 3D POLAROID GALLERY (5 PHOTOS + FLIP NOTES) */}
      <AishuuGallery />

      {/* 09. GRAND FINALE (ALL 4 CHARACTERS + CAKE + MAKE A WISH) */}
      <BirthdayFinale onReplayAll={scrollToTop} />
    </main>
  );
};

export default App;
