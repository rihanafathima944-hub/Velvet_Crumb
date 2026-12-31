import { Check, Plus } from 'lucide-react';
import type { MenuItem } from '../types';
import { SmartImage } from './SmartImage';

interface BestSellersProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  recentlyAddedId: string | null;
}

export function BestSellers({
  items,
  onAddToCart,
  recentlyAddedId,
}: BestSellersProps) {
  return (
    <section
      id="best-sellers"
      className="bg-[#F3EDE3]/60 border-b border-[#2C1E18]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#7D5D20] mb-3">
              House Favorites
            </p>
            <h2 className="font-serif text-[32px] md:text-[40px] font-semibold tracking-[-0.01em] leading-[1.12] text-[#2C1E18]">
              Most ordered this week
            </h2>
          </div>
          <a
            href="#menu"
            className="text-sm font-medium text-[#544038] hover:text-[#2C1E18] border-b border-[#C5A059] pb-1 self-start md:self-auto whitespace-nowrap shrink-0 transition-colors"
          >
            Browse full menu
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <article
                key={item.id}
                className="group flex flex-col h-full bg-[#FAF7F2] rounded-sm overflow-hidden border border-[#2C1E18]/10 hover:border-[#C5A059]/70 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F3EDE3]">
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

                  <p className="text-sm leading-[1.6] text-[#544038] mb-4 flex-1">
                    {item.tastingNote || item.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#2C1E18]/8 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[17px] font-semibold text-[#2C1E18] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>
                      {item.servings && (
                        <span className="text-xs text-[#6F5B52]">
                          {item.servings}
                        </span>
                      )}
                    </div>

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
        </div>
      </div>
    </section>
  );
}
