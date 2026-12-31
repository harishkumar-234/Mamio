import { CharacterId } from '../characters/characters';
import { MAMIO_ASSETS } from '../assets';

export type ProductCategory = 'Character Bars' | 'Botanical Blends' | 'Gift Sets';

export interface MamioProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  characterId?: CharacterId;
  characterImage?: string;
  price: number;
  priceLabel: string;
  isSamplePrice: true;
  netWeight: string;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  usageInstructions: string[];
  careInstructions: string[];
  badge?: string;
  accentGradient: string;
  featured: boolean;
}

const CORE_INGREDIENTS = [
  'Aqua',
  'Sodium Hydroxide',
  'Shea Butter',
  'Coconut Oil',
  'Olive Oil',
  'Glycerin',
  'Aloe Vera Extract',
  'Cucumber Extract',
  'Green Gram Lentil Coarse Powder',
  'Vitamin E Oil',
];

const STANDARD_USAGE = [
  'Wet hands or bath sponge thoroughly with lukewarm water.',
  'Work the Mamio bar into a creamy lather between palms before applying.',
  'Rinse cleanly with water and avoid direct contact with eyes.',
  'Recommended for children under adult supervision during bath time.',
];

const STANDARD_CARE = [
  'Place the bar on a well-draining soap dish between uses.',
  'Keep away from standing water to help the bar last longer.',
  'Store unopened bars in a cool, dry place away from direct sunlight.',
];

export const MAMIO_PRODUCTS: MamioProduct[] = [
  {
    id: 'prod-raul-01',
    slug: 'mamio-little-helper-gentle-bar',
    name: 'Raul’s Helper Bath Bar',
    subtitle: 'Shea Butter & Aloe Vera Kids’ Soap (Sample Product)',
    category: 'Character Bars',
    characterId: 'raul',
    characterImage: MAMIO_ASSETS.characters.raul,
    price: 249,
    priceLabel: '₹249 (Sample Price)',
    isSamplePrice: true,
    netWeight: '100 g (Sample Spec)',
    shortDescription:
      'Featuring Raul — The Little Helper. Crafted with shea butter, olive oil, and aloe vera extract for joyful daily handwashing and bath routines.',
    fullDescription:
      'Inspired by Raul’s sunlit helper courtyard in Mamio Town, this sample kids’ bath bar brings together plant oils, creamy shea butter, and botanical extracts in an easy-to-hold shape made for everyday family routines. All pricing and weight specifications shown here are temporary frontend placeholders.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    badge: 'Sample Catalog Item',
    accentGradient: 'from-[#FFE4F1] via-[#FFF4EC] to-[#E6F7FF]',
    featured: true,
  },
  {
    id: 'prod-chiyan-02',
    slug: 'mamio-starlight-adventure-soap',
    name: 'Chiyan’s Adventure Bath Bar',
    subtitle: 'Coconut Oil & Cucumber Extract Kids’ Soap (Sample Product)',
    category: 'Character Bars',
    characterId: 'chiyan',
    characterImage: MAMIO_ASSETS.characters.chiyan,
    price: 249,
    priceLabel: '₹249 (Sample Price)',
    isSamplePrice: true,
    netWeight: '100 g (Sample Spec)',
    shortDescription:
      'Featuring Chiyan — The Adventure Leader. Crisp cucumber extract and bubbly coconut oil lather for washing up after playtime.',
    fullDescription:
      'Celebrate bath time after big backyard adventures with Chiyan’s sample bath bar. Blending coconut oil for lively bubbles with cucumber extract and glycerin, this bar is presented with sample placeholder details ready for final backend catalog sync.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    badge: 'Fan Favorite (Sample)',
    accentGradient: 'from-[#DBEAFE] via-[#E6F7FF] to-[#EDE9FE]',
    featured: true,
  },
  {
    id: 'prod-bubble-03',
    slug: 'mamio-wonder-bubbles-bath-bar',
    name: 'Bubble’s Wonder Foam Bar',
    subtitle: 'Glycerin & Shea Butter Kids’ Soap (Sample Product)',
    category: 'Character Bars',
    characterId: 'bubble',
    characterImage: MAMIO_ASSETS.characters.bubble,
    price: 269,
    priceLabel: '₹269 (Sample Price)',
    isSamplePrice: true,
    netWeight: '100 g (Sample Spec)',
    shortDescription:
      'Featuring Bubble — The Wonder Finder. Rich glycerin and coconut oil blend designed around iridescent bath-time bubbles.',
    fullDescription:
      'Inspired by Bubble’s Iridescent Conservatory in Mamio Town, this sample bar pairs glycerin, shea butter, and botanical extracts to turn everyday washing into a bright moment of curiosity. Pricing and packaging specs are sample placeholders.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    badge: 'Bestseller (Sample)',
    accentGradient: 'from-[#FCE7F3] via-[#F3E8FF] to-[#E0F2FE]',
    featured: true,
  },
  {
    id: 'prod-rollo-04',
    slug: 'mamio-botanical-explorer-bar',
    name: 'Rollo’s Botanical Trail Bar',
    subtitle: 'Green Gram Lentil & Olive Oil Kids’ Soap (Sample Product)',
    category: 'Botanical Blends',
    characterId: 'rollo',
    characterImage: MAMIO_ASSETS.characters.rollo,
    price: 259,
    priceLabel: '₹259 (Sample Price)',
    isSamplePrice: true,
    netWeight: '100 g (Sample Spec)',
    shortDescription:
      'Featuring Rollo — The Brave Explorer. Traditional green gram lentil coarse powder paired with olive oil and aloe vera extract.',
    fullDescription:
      'From Rollo’s Emerald Trailhead comes a sample bath bar celebrating familiar plant ingredients: olive oil, aloe vera extract, cucumber extract, and green gram lentil coarse powder. Displayed with sample placeholder pricing.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    badge: 'Botanical Blend',
    accentGradient: 'from-[#DCFCE7] via-[#ECFDF5] to-[#E0F7FA]',
    featured: true,
  },
  {
    id: 'prod-chumbo-05',
    slug: 'mamio-caring-companion-shea-bar',
    name: 'Chumbo’s Caring Shea Bar',
    subtitle: 'Shea Butter & Vitamin E Oil Kids’ Soap (Sample Product)',
    category: 'Botanical Blends',
    characterId: 'chumbo',
    characterImage: MAMIO_ASSETS.characters.chumbo,
    price: 259,
    priceLabel: '₹259 (Sample Price)',
    isSamplePrice: true,
    netWeight: '100 g (Sample Spec)',
    shortDescription:
      'Featuring Chumbo — The Caring Companion. Creamy shea butter, olive oil, and Vitamin E oil crafted for calm evening baths.',
    fullDescription:
      'Rooted in the warm spirit of Chumbo’s Sunshine Gathering Square, this sample bar emphasizes creamy plant butters and conditioning Vitamin E oil. All price and weight details are frontend placeholders.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    accentGradient: 'from-[#FEF3C7] via-[#FFFBEB] to-[#FFE4F1]',
    featured: false,
  },
  {
    id: 'prod-bumper-06',
    slug: 'mamio-helping-hero-aloe-bar',
    name: 'Bumper’s Teamwork Aloe Bar',
    subtitle: 'Aloe Vera & Glycerin Kids’ Soap (Sample Product)',
    category: 'Character Bars',
    characterId: 'bumper',
    characterImage: MAMIO_ASSETS.characters.bumper,
    price: 249,
    priceLabel: '₹249 (Sample Price)',
    isSamplePrice: true,
    netWeight: '100 g (Sample Spec)',
    shortDescription:
      'Featuring Bumper — The Helping Hero. Fresh aloe vera extract and smooth glycerin for cheerful daily cleansing.',
    fullDescription:
      'Honoring Bumper’s helpful teamwork across Mamio Town, this sample soap combines aloe vera extract, coconut oil, and Vitamin E oil in a family-friendly bar. Displayed with sample placeholder pricing.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    accentGradient: 'from-[#FFEDD5] via-[#FFF1F2] to-[#EDE9FE]',
    featured: false,
  },
  {
    id: 'prod-town-box-07',
    slug: 'mamio-town-six-friends-discovery-box',
    name: 'Mamio Town Six Friends Collection',
    subtitle: 'Complete 6-Bar Discovery Gift Box (Sample Product)',
    category: 'Gift Sets',
    characterImage: MAMIO_ASSETS.logo,
    price: 1399,
    priceLabel: '₹1,399 (Sample Price)',
    isSamplePrice: true,
    netWeight: '6 × 100 g (Sample Spec)',
    shortDescription:
      'Bring home all six Mamio Town friends — Raul, Chiyan, Bubble, Rollo, Chumbo, and Bumper — in one keepsake sample gift box.',
    fullDescription:
      'The complete Mamio Town storybook experience for bath time. Includes all six character soap bars formulated with our transparent list of plant oils, butters, and botanical extracts. Presented with clearly marked sample pricing for this frontend demonstration.',
    ingredients: CORE_INGREDIENTS,
    usageInstructions: STANDARD_USAGE,
    careInstructions: STANDARD_CARE,
    badge: 'Complete 6-Friend Box',
    accentGradient: 'from-[#E0F2FE] via-[#F5F3FF] to-[#FCE7F3]',
    featured: true,
  },
];

export function getProductBySlug(slug: string | undefined): MamioProduct | undefined {
  return MAMIO_PRODUCTS.find((p) => p.slug === slug);
}
