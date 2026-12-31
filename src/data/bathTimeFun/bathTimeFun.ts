import { MAMIO_ASSETS } from '../assets';

export interface BathTimeFunCard {
  id: string;
  number: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  cardBg: string;
  ribbonBg: string;
  btnClass: string;
}

/**
 * 10 Bath Time Fun gallery cards.
 * To replace any card with a new custom photo, place your image in public/assets/
 * and update the `image` path below.
 */
export const BATH_TIME_FUN_CARDS: BathTimeFunCard[] = [
  {
    id: 'btf-01',
    number: '01',
    title: 'Raul’s Bubbly Morning',
    tag: 'Little Helper',
    caption: 'Raul kicks off bath time with cheerful lather and sparkling bubbles.',
    image: MAMIO_ASSETS.characters.raul,
    cardBg: 'from-[#FFD2DD] via-[#FFEBF0] to-[#FFF6F8]',
    ribbonBg: 'bg-gradient-to-b from-[#FF3B5C] to-[#D9163B]',
    btnClass: 'bg-gradient-to-b from-[#FF4D6D] to-[#D9163B] shadow-[0_4px_0_#9E0B26]',
  },
  {
    id: 'btf-02',
    number: '02',
    title: 'Chiyan’s Starlight Steam',
    tag: 'Adventure Leader',
    caption: 'Chiyan puffs frothy soap clouds across the sunny tracks of Mamio Town.',
    image: MAMIO_ASSETS.characters.chiyan,
    cardBg: 'from-[#BEE6FF] via-[#E1F4FF] to-[#F5FBFF]',
    ribbonBg: 'bg-gradient-to-b from-[#1E96FF] to-[#0867D2]',
    btnClass: 'bg-gradient-to-b from-[#33A1FF] to-[#0867D2] shadow-[0_4px_0_#054494]',
  },
  {
    id: 'btf-03',
    number: '03',
    title: 'Bubble’s Rainbow Dome',
    tag: 'Wonder Finder',
    caption: 'Iridescent soap bubbles shimmer and drift everywhere Bubble travels.',
    image: MAMIO_ASSETS.characters.bubble,
    cardBg: 'from-[#FBCFE8] via-[#FCE7F3] to-[#FFF5FA]',
    ribbonBg: 'bg-gradient-to-b from-[#FF2E93] to-[#D60B6C]',
    btnClass: 'bg-gradient-to-b from-[#FF47A1] to-[#D60B6C] shadow-[0_4px_0_#96054A]',
  },
  {
    id: 'btf-04',
    number: '04',
    title: 'Rollo’s Garden Splash',
    tag: 'Brave Explorer',
    caption: 'Rollo explores lush botanical paths filled with aloe and fresh cucumber.',
    image: MAMIO_ASSETS.characters.rollo,
    cardBg: 'from-[#C8F7C5] via-[#E7FDE5] to-[#F5FFF4]',
    ribbonBg: 'bg-gradient-to-b from-[#3BD135] to-[#1D9A24]',
    btnClass: 'bg-gradient-to-b from-[#51DF4A] to-[#1D9A24] shadow-[0_4px_0_#136818]',
  },
  {
    id: 'btf-05',
    number: '05',
    title: 'Chumbo’s Smile Express',
    tag: 'Caring Companion',
    caption: 'Chumbo brings the whole neighborhood together for joyful evening washes.',
    image: MAMIO_ASSETS.characters.chumbo,
    cardBg: 'from-[#FFF0A6] via-[#FFF8D6] to-[#FFFDF0]',
    ribbonBg: 'bg-gradient-to-b from-[#FFB703] to-[#E68A00]',
    btnClass: 'bg-gradient-to-b from-[#FFCA28] to-[#E68A00] shadow-[0_4px_0_#A66200]',
  },
  {
    id: 'btf-06',
    number: '06',
    title: 'Bumper’s Kindness Crew',
    tag: 'Helping Hero',
    caption: 'Bumper delivers warm towels, giggles, and gentle bubbles after playtime.',
    image: MAMIO_ASSETS.characters.bumper,
    cardBg: 'from-[#FFD9B3] via-[#FFF0E0] to-[#FFF9F2]',
    ribbonBg: 'bg-gradient-to-b from-[#FF7B1C] to-[#DF5507]',
    btnClass: 'bg-gradient-to-b from-[#FF8C33] to-[#DF5507] shadow-[0_4px_0_#9A3904]',
  },
  {
    id: 'btf-07',
    number: '07',
    title: 'Mamio Town Island Map',
    tag: 'Small Town, Big Hearts',
    caption: 'A sunny bird’s-eye glimpse of Mamio Town’s star plaza, waterfall, and trails.',
    image: MAMIO_ASSETS.exploreMap,
    cardBg: 'from-[#BCE8FF] via-[#E4F7FF] to-[#F5FCFF]',
    ribbonBg: 'bg-gradient-to-b from-[#0EA5E9] to-[#0369A1]',
    btnClass: 'bg-gradient-to-b from-[#38BDF8] to-[#0284C7] shadow-[0_4px_0_#075985]',
  },
  {
    id: 'btf-08',
    number: '08',
    title: 'The Official Mamio Wave',
    tag: 'Brand Emblem',
    caption: 'Glossy bubbles, fresh leaves, and ocean-blue splashes from the Mamio seal.',
    image: MAMIO_ASSETS.logo,
    cardBg: 'from-[#F5D0FE] via-[#FAF5FF] to-[#E0F2FE]',
    ribbonBg: 'bg-gradient-to-b from-[#A855F7] to-[#7E22CE]',
    btnClass: 'bg-gradient-to-b from-[#C084FC] to-[#7E22CE] shadow-[0_4px_0_#581C87]',
  },
  {
    id: 'btf-09',
    number: '09',
    title: 'Bubble Race Adventure',
    tag: 'Playtime Moment',
    caption: 'Chiyan and Bubble race iridescent foam clouds down Friendship Road.',
    image: MAMIO_ASSETS.characters.bubble,
    cardBg: 'from-[#FECDD3] via-[#FFF1F2] to-[#FEF3C7]',
    ribbonBg: 'bg-gradient-to-b from-[#FB7185] to-[#E11D48]',
    btnClass: 'bg-gradient-to-b from-[#FDA4AF] via-[#F43F5E] to-[#E11D48] shadow-[0_4px_0_#9F1239]',
  },
  {
    id: 'btf-10',
    number: '10',
    title: 'Happy Splash Finale',
    tag: 'Small Bath, Big Happiness',
    caption: 'Wrapping up every day with sparkling hands, soft smiles, and Mamio cheer.',
    image: MAMIO_ASSETS.exploreMap,
    cardBg: 'from-[#BBF7D0] via-[#ECFDF5] to-[#E0F2FE]',
    ribbonBg: 'bg-gradient-to-b from-[#10B981] to-[#047857]',
    btnClass: 'bg-gradient-to-b from-[#34D399] to-[#059669] shadow-[0_4px_0_#065F46]',
  },
];
