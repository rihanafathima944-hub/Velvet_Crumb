import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Best Sellers', href: '#best-sellers' },
  { label: 'Custom Orders', href: '#custom-orders' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#2C1E18]/12'
          : 'bg-[#FAF7F2] border-b border-[#2C1E18]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          className="font-serif text-[26px] font-semibold tracking-tight text-[#2C1E18] whitespace-nowrap shrink-0 leading-none"
        >
          Velvet Crumb
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#544038]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#2C1E18] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Cart action + Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
            className="inline-flex items-center gap-2.5 px-4 py-2 min-h-[40px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75] text-[#C5A059]" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-sm bg-[#C5A059] text-[#2C1E18] text-xs font-semibold tabular-nums leading-none"
              aria-hidden="true"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-[#2C1E18] hover:bg-[#2C1E18]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden bg-[#FAF7F2] border-t border-[#2C1E18]/10 px-6 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#2C1E18]/8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center py-3.5 text-base font-medium text-[#2C1E18] hover:text-[#7D5D20] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
