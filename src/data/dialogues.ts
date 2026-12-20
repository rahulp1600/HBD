export interface CharacterBeat {
  id: string;
  tag: string;
  character: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  imageScaleClass: string;
  accent: 'red' | 'blue';
  heading: string;
  lines: string[];
  memoryPlaceholder: {
    label: string;
    note: string;
  };
}

export interface SteveBeat {
  id: string;
  tag: string;
  character: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  mediaAlt: string;
  mediaPosition: 'left' | 'right';
  accent: 'blue' | 'red';
  heading: string;
  lines: string[];
  memoryPlaceholder: {
    label: string;
    note: string;
  };
}

export const STRANGER_THINGS_CONTENT = {
  eyebrow: 'Hawkins  •  School Memories',
  title: 'The Ones We Never Forgot',
  subtitle:
    'A trip back to the hallways, the inside jokes, and the moments that made college feel like a show worth rewatching.',
  maxBeats: [
    {
      id: 'max-intro',
      tag: 'Track 01  •  Max Mayfield',
      character: 'Max',
      imageSrc: '/images/max-smile.png',
      imageAlt: 'Max Mayfield smiling warmly',
      imagePosition: 'right',
      imageScaleClass: 'max-w-[290px] sm:max-w-[360px] lg:max-w-[430px]',
      accent: 'red',
      heading: "Hawkins' Very Own Captain!",
      lines: [
        'Loyola squad ki captain ante aa matram untadhi mari! 😂',
        'Max laage, full confidence and her own style!',
      ],
      memoryPlaceholder: {
        label: 'Hawkins Dispatch',
        note: 'Loyola squad rahul reporting for duty! 🫡',
      },
    },
    {
      id: 'max-laugh',
      tag: 'Track 02  •  Max Mayfield',
      character: 'Max',
      imageSrc: '/images/max-icecream.png',
      imageAlt: 'Max Mayfield laughing with an ice cream cone',
      imagePosition: 'left',
      imageScaleClass: 'max-w-[260px] sm:max-w-[320px] lg:max-w-[370px]',
      accent: 'blue',
      heading: 'Oka Funny Story Cheppana?',
      lines: [
        '9th class School first day Hindi class lo Pavani ni tease chesa tanu appudu nitho ah vishayam cheptunde! 😂',
        'Appudu first time nee voice vinna!',
      ],
      memoryPlaceholder: {
        label: 'Core Memory',
        note: 'Meeriddaru chatting chesthunte navvu aapukovadam na valla ayyedhi kaadhu! 😂',
      },
    },
  ] satisfies CharacterBeat[],
  steveBeats: [
    {
      id: 'steve-intro',
      tag: 'Track 03  •  Steve Harrington',
      character: 'Steve',
      mediaType: 'video',
      mediaSrc: '/videos/steve-intro.mp4',
      mediaAlt: 'Steve Harrington turning toward the camera with a grin',
      mediaPosition: 'right',
      accent: 'blue',
      heading: 'Alright, My Turn Now!',
      lines: [
        'Okay, Max cheppindhi chaalu anukunta! 😂',
        'Birthday kabatti, ivvala konchem extra attention and buildup isthunnam madam!',
      ],
      memoryPlaceholder: {
        label: 'On the Radio',
        note: "Steve's got the mic now.",
      },
    },
    {
      id: 'steve-car',
      tag: 'Track 04  •  Steve Harrington',
      character: 'Steve',
      mediaType: 'image',
      mediaSrc: '/images/steve-car.jpg',
      mediaAlt: 'Steve Harrington smiling in the car at night',
      mediaPosition: 'left',
      accent: 'red',
      heading: 'One Last Thing, Madam!',
      lines: [
        'Sare, jokes pakkana pedte',
        'Hope life brings you plenty of adventures, good people and unforgettable moments!',
      ],
      memoryPlaceholder: {
        label: 'Signing Off',
        note: 'Keep smiling and enjoy every little moment!',
      },
    },
  ] satisfies SteveBeat[],
};
