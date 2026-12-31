import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, STORE_INFO } from '../data/menu';
import { SmartImage } from './SmartImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-[#FAF7F2] border-b border-[#2C1E18]/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div className="my-auto">
              <p className="text-xs font-medium tracking-[0.14em] text-[#7D5D20] mb-5">
                SoHo Patisserie · Est. 2019
              </p>

              <h1 className="font-serif text-[#2C1E18] font-semibold tracking-[-0.015em] leading-[1.06] text-[clamp(2.5rem,4.5vw,4.25rem)] mb-6">
                Handcrafted desserts, shaped by patience.
              </h1>

              <p className="text-[16px] leading-[1.68] text-[#544038] max-w-md mb-9">
                {STORE_INFO.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[46px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75] text-[#C5A059]" aria-hidden="true" />
                </a>

                <a
                  href="#custom-orders"
                  className="inline-flex items-center justify-center px-7 py-3.5 min-h-[46px] rounded-sm border border-[#2C1E18]/25 text-[#2C1E18] text-sm font-medium hover:border-[#C5A059] hover:text-[#7D5D20] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  Custom Cakes
                </a>
              </div>
            </div>

            {/* Quiet unboxed provenance note */}
            <div className="pt-10 lg:pt-12 mt-8 border-t border-[#2C1E18]/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6F5B52]">
              <span>Baked fresh each morning</span>
              <span aria-hidden="true">·</span>
              <span>Eggless &amp; gluten-free options</span>
              <span aria-hidden="true">·</span>
              <span>Same-day pickup</span>
            </div>
          </div>

          {/* Editorial Photography Column */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[500px] overflow-hidden rounded-sm bg-[#F3EDE3] border border-[#2C1E18]/8">
              <SmartImage
                src={HERO_IMAGE}
                alt="Velvet Crumb patisserie spread featuring a dark chocolate mirror-glaze entremet cake with gold leaf, flaky golden croissants, and rose macarons on warm travertine marble"
                loading="eager"
                label="Velvet Crumb Patisserie"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
