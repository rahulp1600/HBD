export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
  backNote: string;
}

export const AISHUU_GALLERY = {
  eyebrow: 'Five Photos  •  Five Little Appreciations',
  title: 'For Aishuu',
  subtitle: 'Five frames worth keeping forever.',
  hint: 'Drag to orbit  •  Tap any photo to open & flip',
  photos: [
    {
      id: 'photo-1',
      src: '/images/aishuu-1.jpg',
      alt: 'Aishuu smiling in pink saree',
      label: '01 / 05',
      caption: 'That smile deserves its own frame.',
      backNote: 'Some pictures just make you stop scrolling. This is definitely one of them! 🤌',
    },
    {
      id: 'photo-2',
      src: '/images/aishuu-2.jpg',
      alt: 'Aishuu standing in pink saree',
      label: '02 / 05',
      caption: 'Picture-perfect, as always!',
      backNote: 'The outfit, the pose, the whole vibe. You absolutely nailed this one!',
    },
    {
      id: 'photo-3',
      src: '/images/aishuu-3.jpg',
      alt: 'Aishuu in red top and sunglasses',
      label: '03 / 05',
      caption: 'Too cool for Hawkins.',
      backNote: 'Okay, this picture has a different level of confidence.',
    },
    {
      id: 'photo-4',
      src: '/images/aishuu-4.jpg',
      alt: 'Aishuu smiling in olive shirt',
      label: '04 / 05',
      caption: 'That effortless smile!',
      backNote: 'Something about this picture just feels so natural. Definitely one of my favourites!',
    },
    {
      id: 'photo-5',
      src: '/images/aishuu-6.jpg',
      alt: 'Aishuu soft smile in white outfit',
      label: '05 / 05',
      caption: 'Ending on a pretty note.',
      backNote: 'Keep smiling and collecting beautiful moments, Aishuu! 🎀',
    },
  ] satisfies GalleryPhoto[],
};
