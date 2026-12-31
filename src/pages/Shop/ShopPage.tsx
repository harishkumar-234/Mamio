import React, { useMemo, useRef, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { productsService } from '../../services/api';
import { ProductCategory } from '../../data/products/products';
import { MAMIO_CHARACTERS, CharacterId } from '../../data/characters/characters';
import { ProductCard } from '../../components/products/ProductCard';
import { WoodSignHeading } from '../../components/common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { useStoryScrollEffects } from '../../hooks/useStoryScrollEffects';
import { usePageMeta } from '../../hooks/usePageMeta';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Character Bars',
  'Botanical Blends',
  'Gift Sets',
];

export const ShopPage: React.FC = () => {
  usePageMeta(
    'Our Soap Shop',
    'Browse the MAMIO kids’ soap sample catalog by category or favorite Mamio Town character.'
  );

  const allProducts = productsService.getAll();
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [characterFilter, setCharacterFilter] = useState<'all' | CharacterId>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const pageRef = useRef<HTMLDivElement | null>(null);
  useStoryScrollEffects(pageRef, [category, characterFilter, sortBy]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allProducts.filter((product) => {
      if (category !== 'All' && product.category !== category) return false;
      if (characterFilter !== 'all' && product.characterId !== characterFilter) return false;
      if (
        q &&
        !product.name.toLowerCase().includes(q) &&
        !product.shortDescription.toLowerCase().includes(q) &&
        !product.subtitle.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
  }, [allProducts, category, characterFilter, search, sortBy]);

  return (
    <div ref={pageRef} className="min-h-screen relative overflow-hidden surface-storybook-sky pt-28">
      <StorybookSkyBackdrop showRainbow />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-16">
        <WoodSignHeading
          title="Our Soap Collection"
          subtitle="Choose your favourite Mamio friend! (Sample Frontend Storefront)"
          showHearts
        />

        {/* Sunlit Cloud Filter Bar */}
        <div className="mt-10 story-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#087DEB]" />
              <label htmlFor="shop-search" className="sr-only">
                Search soaps
              </label>
              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search soaps, friends, or botanicals..."
                className="w-full rounded-full border-2 border-[#C6F0FF] bg-[#F5FCFF] pl-11 pr-4 py-2.5 text-sm font-semibold text-[#14335B] focus:border-[#087DEB] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
                    category === cat
                      ? 'bg-gradient-to-b from-[#3CB5FF] to-[#087DEB] text-white shadow-[0_3px_0_#0552A8]'
                      : 'bg-[#EDF9FF] text-[#14335B] hover:bg-[#DCF6FF]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#087DEB]" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-full border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-2 text-xs font-extrabold text-[#14335B] focus:border-[#087DEB] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-[#E6F4FF] pt-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] shrink-0 mr-1">
              By Friend:
            </span>
            <button
              type="button"
              onClick={() => setCharacterFilter('all')}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                characterFilter === 'all'
                  ? 'bg-[#FFE15A] text-[#5B2B04]'
                  : 'bg-[#EDF9FF] text-[#14335B] hover:bg-[#DCF6FF]'
              }`}
            >
              All Friends
            </button>
            {MAMIO_CHARACTERS.map((char) => (
              <button
                key={char.id}
                type="button"
                onClick={() => setCharacterFilter(char.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                  characterFilter === char.id
                    ? 'bg-[#FFE15A] text-[#5B2B04]'
                    : 'bg-[#EDF9FF] text-[#14335B] hover:bg-[#DCF6FF]'
                }`}
              >
                <img src={char.image} alt="" className="h-4 w-4 object-contain" />
                {char.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10">
          {filteredProducts.length === 0 ? (
            <div className="story-card rounded-3xl p-14 text-center">
              <h2 className="font-display text-3xl font-bold text-[#14335B]">
                No matching soaps found
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#36547A]">
                Try clearing your search or selecting another friend from Mamio Town.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setCharacterFilter('all');
                  setSearch('');
                }}
                className="mt-6 btn-story-blue"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div data-scroll-stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <div data-scroll-item key={product.id}>
                  <ProductCard product={product} index={idx} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <MeadowDivider />
    </div>
  );
};
