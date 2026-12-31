import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/menu';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-[#2C1E18] text-[#FAF7F2] tracking-[0.01em]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FAF7F2]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-serif text-[32px] font-semibold tracking-tight text-[#FAF7F2] inline-block mb-4"
            >
              {STORE_INFO.brandName}
            </a>
            <p className="text-sm leading-[1.7] text-[#FAF7F2]/75 max-w-xs mb-6">
              Artisanal French patisserie in SoHo specializing in small-batch entremets, laminated viennoiserie, and bespoke celebration cakes.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={STORE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Velvet Crumb on Instagram"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#FAF7F2]/20 text-[#FAF7F2]/85 hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <Instagram className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Velvet Crumb on WhatsApp"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#FAF7F2]/20 text-[#FAF7F2]/85 hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${STORE_INFO.email}`}
                aria-label="Email Velvet Crumb"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#FAF7F2]/20 text-[#FAF7F2]/85 hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <Mail className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C5A059] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <a href="#menu" className="hover:text-[#FAF7F2] transition-colors">
                  Full Menu
                </a>
              </li>
              <li>
                <a href="#best-sellers" className="hover:text-[#FAF7F2] transition-colors">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#custom-orders" className="hover:text-[#FAF7F2] transition-colors">
                  Custom Cakes
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FAF7F2] transition-colors">
                  Visit &amp; Hours
                </a>
              </li>
            </ul>
          </div>

          {/* Store Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C5A059] mb-4">
              Hours
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              {STORE_INFO.hours.map((entry) => (
                <li key={entry.days} className="flex flex-col">
                  <span className="text-[#FAF7F2] font-medium">{entry.days}</span>
                  <span className="text-[#FAF7F2]/70 tabular-nums">{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C5A059] mb-4">
              Boutique
            </h3>
            <address className="not-italic space-y-3 text-sm text-[#FAF7F2]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 stroke-[1.6] text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {STORE_INFO.addressLine1}
                  <br />
                  {STORE_INFO.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 stroke-[1.6] text-[#C5A059] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${STORE_INFO.whatsappNumber}`}
                  className="hover:text-[#FAF7F2] tabular-nums transition-colors"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 stroke-[1.6] text-[#C5A059] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  {STORE_INFO.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <p>© {year} {STORE_INFO.brandName}. All rights reserved.</p>
          <p>Handcrafted daily in small batches · Pickup &amp; local delivery</p>
        </div>
      </div>
    </footer>
  );
}
