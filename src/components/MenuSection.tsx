import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { CATEGORIES, DIETARY_FILTERS } from '../data/menu';
import type { MenuCategory, MenuItem } from '../types';
import { SmartImage } from './SmartImage';

interface MenuSectionProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  recentlyAddedId: string | null;
}

export function MenuSection({
  items,
  onAddToCart,
  recentlyAddedId,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [activeDietary, setActiveDietary] = useState<string>('All');

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesDietary =
        activeDietary === 'All' || item.dietary.includes(activeDietary);
      return matchesCategory && matchesDietary;
    });
  }, [items, activeCategory, activeDietary]);

  const featuredFiltered = useMemo(
    () => filteredItems.filter((item) => Boolean(item.image)),
    [filteredItems]
  );

  const counterFiltered = useMemo(
    () => filteredItems.filter((item) => !item.image),
    [filteredItems]
  );

  const showBespokeCard =
    activeCategory === 'All' &&
    activeDietary === 'All' &&
    featuredFiltered.length === 11;

  const resetFilters = () => {
    setActiveCategory('All');
    setActiveDietary('All');
  };

  return (
    <section
      id="menu"
      className="bg-[#FAF7F2] border-b border-[#2C1E18]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#7D5D20] mb-3">
              Daily Selection
            </p>
            <h2 className="font-serif text-[32px] md:text-[42px] font-semibold tracking-[-0.01em] leading-[1.1] text-[#2C1E18]">
              The patisserie menu
            </h2>
          </div>

          {/* Subtle dietary filter */}
          <div
            role="group"
            aria-label="Filter by dietary preference"
            className="flex items-center gap-1 p-1 rounded-sm bg-[#F3EDE3] border border-[#2C1E18]/8 self-start lg:self-auto"
          >
            {DIETARY_FILTERS.map((diet) => {
              const selected = activeDietary === diet;
              return (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setActiveDietary(diet)}
                  aria-pressed={selected}
                  className={`px-3.5 py-1.5 min-h-[34px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#FAF7F2] text-[#2C1E18] shadow-xs'
                      : 'text-[#6F5B52] hover:text-[#2C1E18]'
                  }`}
                >
                  {diet === 'All' ? 'All Dietary' : diet}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-6 md:gap-8 overflow-x-auto pb-0 border-b border-[#2C1E18]/12 mb-12"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category as MenuCategory)}
                className={`relative pb-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#2C1E18]'
                    : 'text-[#6F5B52] hover:text-[#2C1E18]'
                }`}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={`block absolute left-0 right-0 bottom-[-1px] h-[2px] bg-[#C5A059] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center border border-[#2C1E18]/10 rounded-sm bg-[#F3EDE3]/40">
            <p className="font-serif text-2xl text-[#2C1E18] mb-2">
              No desserts match this combination
            </p>
            <p className="text-sm text-[#544038] mb-6">
              Try clearing your dietary preference or switching categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 min-h-[40px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-xs font-medium hover:bg-[#3F2C24] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Signature Photographed Grid */}
            {featuredFiltered.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-8 mb-16 ${
                  featuredFiltered.length === 1
                    ? 'md:grid-cols-2 lg:grid-cols-12'
                    : featuredFiltered.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {featuredFiltered.map((item) => {
                  const isAdded = recentlyAddedId === item.id;
                  const singleMode = featuredFiltered.length === 1;
                  return (
                    <article
                      key={item.id}
                      className={`group flex flex-col h-full bg-[#FAF7F2] rounded-sm overflow-hidden border border-[#2C1E18]/10 hover:border-[#C5A059]/70 transition-all duration-200 ${
                        singleMode ? 'md:col-span-2 md:flex-row lg:col-span-8' : ''
                      }`}
                    >
                      <div
                        className={`overflow-hidden bg-[#F3EDE3] ${
                          singleMode
                            ? 'aspect-[4/3] md:w-1/2 md:aspect-auto'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          label={item.name}
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />
                      </div>

                      <div className="flex flex-col flex-1 p-6">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6F5B52] mb-2">
                          <span>{item.category}</span>
                          {item.dietary.length > 0 && (
                            <span className="truncate">{item.dietary.join(' · ')}</span>
                          )}
                        </div>

                        <h3 className="font-serif text-[23px] font-semibold leading-[1.2] text-[#2C1E18] mb-2">
                          {item.name}
                        </h3>

                        <p className="text-sm leading-[1.6] text-[#544038] mb-5 flex-1">
                          {item.description}
                        </p>

                        <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#2C1E18]/8 mt-auto">
                          <span className="text-[17px] font-semibold text-[#2C1E18] tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>

                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-sm text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                              isAdded
                                ? 'bg-[#7D5D20] text-[#FAF7F2]'
                                : 'bg-[#2C1E18] text-[#FAF7F2] hover:bg-[#3F2C24]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5 stroke-[2] text-[#C5A059]" aria-hidden="true" />
                                <span>Add to Cart</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}

                {/* Balanced 6th card on All view: editorial bespoke cake invitation */}
                {showBespokeCard && (
                  <article className="flex flex-col justify-between h-full bg-[#2C1E18] text-[#FAF7F2] rounded-sm p-8 border border-[#C5A059]/35">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] text-[#C5A059] mb-4">
                        Made to Order
                      </p>
                      <h3 className="font-serif text-[30px] font-semibold leading-[1.15] tracking-wide mb-4">
                        Commission a bespoke celebration cake
                      </h3>
                      <p className="text-sm leading-[1.68] text-[#FAF7F2]/80">
                        Tiered wedding cakes, birthday entremets, and engraved dark chocolate plaques crafted to your exact date, flavor, and dietary needs.
                      </p>
                    </div>

                    <div className="pt-8 mt-8 border-t border-[#FAF7F2]/15 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#FAF7F2]/70">
                        48-hour lead time
                      </span>
                      <a
                        href="#custom-orders"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#C5A059] hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                )}
              </div>
            )}

            {/* Patisserie Counter: Clean 2-column tasting list */}
            {counterFiltered.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#2C1E18]/15 mb-2">
                  <h3 className="font-serif text-[26px] font-semibold text-[#2C1E18]">
                    From the counter
                  </h3>
                  <span className="text-xs text-[#6F5B52] tabular-nums">
                    {counterFiltered.length}{' '}
                    {counterFiltered.length === 1 ? 'selection' : 'selections'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                  {counterFiltered.map((item) => {
                    const isAdded = recentlyAddedId === item.id;
                    return (
                      <article
                        key={item.id}
                        className="py-6 border-b border-[#2C1E18]/10 flex items-start justify-between gap-6"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6F5B52] mb-1">
                            <span>{item.category}</span>
                            {item.dietary.length > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{item.dietary.join(' · ')}</span>
                              </>
                            )}
                            {item.servings && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{item.servings}</span>
                              </>
                            )}
                          </div>

                          <h4 className="font-serif text-[21px] font-semibold text-[#2C1E18] leading-[1.25] mb-1.5">
                            {item.name}
                          </h4>

                          <p className="text-sm leading-[1.58] text-[#544038]">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2.5 shrink-0 pt-1">
                          <span className="text-[16px] font-semibold text-[#2C1E18] tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>

                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-1.5 min-h-[36px] rounded-sm text-xs font-medium border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                              isAdded
                                ? 'bg-[#7D5D20] border-[#7D5D20] text-[#FAF7F2]'
                                : 'border-[#2C1E18]/25 text-[#2C1E18] hover:border-[#2C1E18] hover:bg-[#2C1E18] hover:text-[#FAF7F2]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
