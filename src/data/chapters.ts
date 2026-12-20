export interface MediaAsset {
  type: 'image' | 'video';
  imageSrc: string;
  videoSrc?: string;
  alt: string;
}

export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  world: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'chapter-1', number: '01', label: 'New York', world: 'Spider-Man' },
  { id: 'chapter-2', number: '02', label: 'Hawkins', world: 'Stranger Things' },
  { id: 'chapter-3', number: '03', label: 'Cousins Beach', world: 'Conrad & Note' },
  { id: 'aishuu-gallery', number: '04', label: 'For Aishuu', world: '3D Gallery' },
  { id: 'chapter-4', number: '05', label: 'Finale', world: 'Birthday Cake' },
];

export const CHAPTER_ONE_CONTENT = {
  greeting: 'Hi Aishuu',
  scrollPrompt: 'Scroll daaa',
  greetingTriggerTime: 8.7, // seconds — exact moment Spider-Man raises his hand to wave
  heroMedia: {
    type: 'video',
    imageSrc: '/images/spidey-swing-cutout.png',
    videoSrc: '/videos/spidey-intro.mp4',
    alt: 'Spider-Man swinging toward the viewer above the New York City skyline at dusk',
  } as MediaAsset,
};
