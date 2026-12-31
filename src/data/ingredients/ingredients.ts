export interface MamioIngredient {
  id: string;
  name: string;
  category: 'Base & Saponification' | 'Plant Butters & Oils' | 'Botanical Extracts' | 'Gentle Conditioning';
  role: string;
  story: string;
  originNote: string;
  accentColor: string;
  symbol: 'droplet' | 'sparkles' | 'leaf' | 'sun' | 'flower' | 'shield';
}

/**
 * Known Mamio soap ingredients.
 * Presented transparently without unsupported medical, therapeutic,
 * dermatological, organic, chemical-free, or hypoallergenic claims.
 */
export const MAMIO_INGREDIENTS: MamioIngredient[] = [
  {
    id: 'aqua',
    name: 'Aqua',
    category: 'Base & Saponification',
    role: 'Purified water base used during the traditional soap-making process.',
    story:
      'The quiet foundation of every bath-time bubble, helping blend our oils and botanicals into a smooth bar.',
    originNote: 'Listed by INCI name (Water).',
    accentColor: '#087DEB',
    symbol: 'droplet',
  },
  {
    id: 'sodium-hydroxide',
    name: 'Sodium Hydroxide',
    category: 'Base & Saponification',
    role: 'Essential saponification agent that transforms plant oils into solid soap.',
    story:
      'In traditional bar soap making, sodium hydroxide reacts with plant oils and butters to create soap and natural glycerin.',
    originNote: 'Standard soap-making saponifier; included transparently on our ingredient list.',
    accentColor: '#B7A4D8',
    symbol: 'sparkles',
  },
  {
    id: 'shea-butter',
    name: 'Shea Butter',
    category: 'Plant Butters & Oils',
    role: 'Rich plant butter valued for giving bar soap a creamy, smooth lather feel.',
    story:
      'Inspired by the comforting warmth of Mamio Town, shea butter contributes to a lush, velvety foam during bath time.',
    originNote: 'Plant-derived butter included in our soap base.',
    accentColor: '#E9D7A7',
    symbol: 'sun',
  },
  {
    id: 'coconut-oil',
    name: 'Coconut Oil',
    category: 'Plant Butters & Oils',
    role: 'Classic soap-making oil known for helping create airy, abundant cleansing bubbles.',
    story:
      'Coconut oil brings cheerful, buoyant lather to every bar so handwashing and bath time feel lively and fresh.',
    originNote: 'Plant oil commonly used for bar firmness and lather.',
    accentColor: '#D8F5FF',
    symbol: 'sparkles',
  },
  {
    id: 'olive-oil',
    name: 'Olive Oil',
    category: 'Plant Butters & Oils',
    role: 'Time-honored botanical oil included for a balanced, mild-feeling lather.',
    story:
      'Used in soap crafting for generations, olive oil balances the brisk bubbles of coconut oil with a soft, calm finish.',
    originNote: 'Traditional plant oil component.',
    accentColor: '#42D52D',
    symbol: 'leaf',
  },
  {
    id: 'glycerin',
    name: 'Glycerin',
    category: 'Gentle Conditioning',
    role: 'Humectant ingredient known for helping retain moisture and smooth bar texture.',
    story:
      'Glycerin helps keep each Mamio bar feeling sleek and pleasant as kids rinse away the day’s playtime adventures.',
    originNote: 'Common conditioning humectant in bar soaps.',
    accentColor: '#B7A4D8',
    symbol: 'droplet',
  },
  {
    id: 'aloe-vera-extract',
    name: 'Aloe Vera Extract',
    category: 'Botanical Extracts',
    role: 'Botanical plant extract incorporated into our kids’ bath bar formula.',
    story:
      'Drawn from the leafy side of the Ingredient Garden, aloe vera extract adds a cool, garden-fresh character to bath routines.',
    originNote: 'Botanical extract; refer to product packaging for final percentages.',
    accentColor: '#42D52D',
    symbol: 'leaf',
  },
  {
    id: 'cucumber-extract',
    name: 'Cucumber Extract',
    category: 'Botanical Extracts',
    role: 'Crisp plant extract chosen for a refreshing, clean bath-time character.',
    story:
      'Cool and crisp like morning dew on Mamio Town’s flower paths, cucumber extract adds a bright garden note to the formula.',
    originNote: 'Botanical plant extract.',
    accentColor: '#164D50',
    symbol: 'flower',
  },
  {
    id: 'green-gram-lentil',
    name: 'Green Gram Lentil Coarse Powder',
    category: 'Botanical Extracts',
    role: 'Traditional botanical powder offering light, tactile texture in selected bars.',
    story:
      'Inspired by time-tested household bathing traditions, finely milled green gram lentil powder adds subtle botanical texture.',
    originNote: 'Botanical powder; inspect product label for specific bar inclusion.',
    accentColor: '#E9D7A7',
    symbol: 'flower',
  },
  {
    id: 'vitamin-e-oil',
    name: 'Vitamin E Oil',
    category: 'Gentle Conditioning',
    role: 'Oil-soluble conditioning ingredient included to support bar freshness and oil stability.',
    story:
      'A golden drop from the Ingredient Garden, Vitamin E oil complements our blend of plant butters and botanical oils.',
    originNote: 'Tocopherol / Vitamin E oil component.',
    accentColor: '#E9D7A7',
    symbol: 'shield',
  },
];
