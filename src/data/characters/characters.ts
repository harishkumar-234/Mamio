import { MAMIO_ASSETS } from '../assets';

export type CharacterId = 'raul' | 'chiyan' | 'bubble' | 'rollo' | 'chumbo' | 'bumper';

export interface MamioCharacter {
  id: CharacterId;
  slug: CharacterId;
  name: string;
  title: string;
  image: string;
  worldName: string;
  worldTheme: string;
  environmentSummary: string;
  worldHighlights: string[];
  /** Vibrant sunlit Luminous Prism environment palette around the protected character */
  environmentPalette: {
    backdropFrom: string;
    backdropVia: string;
    backdropTo: string;
    accent: string;
    glow: string;
    threePrimary: string;
    threeSecondary: string;
    threeLight: string;
  };
  townCoordinates: [number, number, number];
  featuredProductSlug: string;
}

/**
 * The six official protected Mamio characters.
 * Names, titles, and visual artwork are strictly preserved from original assets.
 */
export const MAMIO_CHARACTERS: MamioCharacter[] = [
  {
    id: 'raul',
    slug: 'raul',
    name: 'RAUL',
    title: 'The Little Helper',
    image: MAMIO_ASSETS.characters.raul,
    worldName: 'Raul’s Sunlit Helper Courtyard',
    worldTheme: 'A welcoming helper-themed environment',
    environmentSummary:
      'Set beside warm golden archways, sunlit coral blooms, and sparkling soap-bubble fountains, Raul’s corner of Mamio Town celebrates kindness, readiness, and everyday helpfulness.',
    worldHighlights: [
      'Sunlit golden welcome gates and cheerful star signposts',
      'Blossom courtyards brimming with buoyant iridescent soap bubbles',
      'Cheerful helper station overlooking Mamio Town Square',
    ],
    environmentPalette: {
      backdropFrom: '#FF477E',
      backdropVia: '#FF7096',
      backdropTo: '#FFB84D',
      accent: '#FF477E',
      glow: 'rgba(255, 71, 126, 0.34)',
      threePrimary: '#4C1D42',
      threeSecondary: '#FFCA28',
      threeLight: '#FFE6B8',
    },
    townCoordinates: [-6.5, 0, 2.2],
    featuredProductSlug: 'mamio-little-helper-gentle-bar',
  },
  {
    id: 'chiyan',
    slug: 'chiyan',
    name: 'CHIYAN',
    title: 'The Adventure Leader',
    image: MAMIO_ASSETS.characters.chiyan,
    worldName: 'Chiyan’s Starlight Skyway',
    worldTheme: 'An adventurous journey-themed environment',
    environmentSummary:
      'Soaring crystal viaducts, star-crowned archways, and radiant azure clouds frame Chiyan’s scenic lookout where every adventure across Mamio Town begins.',
    worldHighlights: [
      'Star-crowned lookout archways along the grand skyway',
      'Sparkling sapphire reflection pools catching rainbow sunlight',
      'Scenic expedition bridge connecting every corner of town',
    ],
    environmentPalette: {
      backdropFrom: '#087DEB',
      backdropVia: '#2563EB',
      backdropTo: '#7C3AED',
      accent: '#087DEB',
      glow: 'rgba(8, 125, 235, 0.36)',
      threePrimary: '#1D3E8A',
      threeSecondary: '#00C2FF',
      threeLight: '#D8F5FF',
    },
    townCoordinates: [-2.2, 0, -2.5],
    featuredProductSlug: 'mamio-starlight-adventure-soap',
  },
  {
    id: 'bubble',
    slug: 'bubble',
    name: 'BUBBLE',
    title: 'The Wonder Finder',
    image: MAMIO_ASSETS.characters.bubble,
    worldName: 'Bubble’s Iridescent Conservatory',
    worldTheme: 'A wonder and discovery-themed environment',
    environmentSummary:
      'A radiant crystal-glass pavilion surrounded by drifting rainbow soap bubbles and pastel orchid blooms, inviting playful curiosity at every turn.',
    worldHighlights: [
      'Crystal-domed bubble conservatory catching prism sunbeams',
      'Floating iridescent pearl bubbles rising from marble basins',
      'Orchid-pink and aurora-lavender wonder gardens in constant bloom',
    ],
    environmentPalette: {
      backdropFrom: '#F20A75',
      backdropVia: '#A855F7',
      backdropTo: '#38BDF8',
      accent: '#F20A75',
      glow: 'rgba(242, 10, 117, 0.36)',
      threePrimary: '#5B2182',
      threeSecondary: '#FF7BB0',
      threeLight: '#FFE4F1',
    },
    townCoordinates: [2.4, 0, -2.2],
    featuredProductSlug: 'mamio-wonder-bubbles-bath-bar',
  },
  {
    id: 'rollo',
    slug: 'rollo',
    name: 'ROLLO',
    title: 'The Brave Explorer',
    image: MAMIO_ASSETS.characters.rollo,
    worldName: 'Rollo’s Emerald Trailhead',
    worldTheme: 'An exploration-themed environment',
    environmentSummary:
      'Framed by sunlit emerald canopies, gilded compass plazas, and dewy botanical terraces, Rollo’s trailhead leads straight into Mamio’s lush Ingredient Garden.',
    worldHighlights: [
      'Carved golden compass plaza at the gateway to the gardens',
      'Sun-drenched emerald terraces with fresh botanical foliage',
      'Crystal lantern trails guiding young explorers across the valley',
    ],
    environmentPalette: {
      backdropFrom: '#059669',
      backdropVia: '#10B981',
      backdropTo: '#0EA5E9',
      accent: '#10B981',
      glow: 'rgba(66, 213, 45, 0.34)',
      threePrimary: '#0E5E4F',
      threeSecondary: '#42D52D',
      threeLight: '#D1FAE5',
    },
    townCoordinates: [6.4, 0, 2.0],
    featuredProductSlug: 'mamio-botanical-explorer-bar',
  },
  {
    id: 'chumbo',
    slug: 'chumbo',
    name: 'CHUMBO',
    title: 'The Caring Companion',
    image: MAMIO_ASSETS.characters.chumbo,
    worldName: 'Chumbo’s Sunshine Gathering Square',
    worldTheme: 'A caring community-themed environment',
    environmentSummary:
      'Golden morning light, pearl-white colonnades, and joyful plaza fountains define Chumbo’s welcoming square where neighbors meet and share stories.',
    worldHighlights: [
      'Sunlit pearl colonnades circling the community bubble fountain',
      'Warm buttercup-gold streetlamps sparkling across the square',
      'Welcoming town-square terraces built for family togetherness',
    ],
    environmentPalette: {
      backdropFrom: '#F59E0B',
      backdropVia: '#FF9E2C',
      backdropTo: '#EC4899',
      accent: '#F59E0B',
      glow: 'rgba(255, 184, 0, 0.42)',
      threePrimary: '#7C4D12',
      threeSecondary: '#FFCA28',
      threeLight: '#FFF4D2',
    },
    townCoordinates: [-4.2, 0, 5.2],
    featuredProductSlug: 'mamio-caring-companion-shea-bar',
  },
  {
    id: 'bumper',
    slug: 'bumper',
    name: 'BUMPER',
    title: 'The Helping Hero',
    image: MAMIO_ASSETS.characters.bumper,
    worldName: 'Bumper’s Teamwork Terrace',
    worldTheme: 'A helping and teamwork-themed environment',
    environmentSummary:
      'Radiant tangerine-sunrise terraces, glowing heart-etched banners, and sky-blue walkways celebrate cooperation and friendly teamwork across Mamio Town.',
    worldHighlights: [
      'Elevated sunrise plaza overlooking Mamio’s crystal walkways',
      'Warm coral-gold beacon towers illuminating town celebrations',
      'Joyful teamwork pavilions surrounded by floating bubbles',
    ],
    environmentPalette: {
      backdropFrom: '#F97316',
      backdropVia: '#FB7185',
      backdropTo: '#8B5CF6',
      accent: '#F97316',
      glow: 'rgba(249, 115, 22, 0.36)',
      threePrimary: '#7C2D12',
      threeSecondary: '#FB923C',
      threeLight: '#FFEDD5',
    },
    townCoordinates: [4.2, 0, 5.2],
    featuredProductSlug: 'mamio-helping-hero-aloe-bar',
  },
];

export function getCharacterBySlug(slug: string | undefined): MamioCharacter | undefined {
  return MAMIO_CHARACTERS.find((c) => c.slug === slug);
}
