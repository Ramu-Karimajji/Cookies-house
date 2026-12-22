import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { BRAND } from '../data/bakeryData';
import { CookieHouseLogo } from './BakeryDecor';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#1A0F0A]/95 backdrop-blur-md border-b border-[#DAA544]/25 shadow-lg shadow-black/30'
          : 'bg-[#1A0F0A]/85 backdrop-blur-sm border-b border-[#DAA544]/15'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-[#FBF3E4] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <CookieHouseLogo className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
            <span className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-wide leading-none text-[#FBF3E4]">
              {BRAND.name}
            </span>
          </a>

          {/* Zone 2: Primary navigation links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#ECDCC2]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#F2B93B] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#F2B93B] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2B93B] px-4 py-2 text-sm font-semibold text-[#1A0F0A] hover:bg-[#F9D876] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer bakery-glow"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={2.2} />
              <span>Order Now</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-[#1A0F0A] px-1.5 text-xs font-bold text-[#F2B93B] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DAA544]/35 text-[#FBF3E4] hover:border-[#F2B93B] hover:text-[#F2B93B] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DAA544]/20 bg-[#23140D] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#FBF3E4] hover:bg-[#3A2116] hover:text-[#F2B93B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
