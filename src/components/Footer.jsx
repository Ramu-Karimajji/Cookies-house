import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildGeneralWhatsAppUrl } from '../data/bakeryData';
import { CookieHouseLogo, HeartDivider } from './BakeryDecor';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#150B07] border-t border-[#DAA544]/25 pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-[#FBF3E4]"
            >
              <CookieHouseLogo className="h-9 w-9 shrink-0" />
              <span className="font-display text-3xl font-bold leading-none">
                {BRAND.name}
              </span>
            </a>
            <p className="font-display text-2xl text-[#F2B93B]">
              {BRAND.tagline}
            </p>
            <p className="max-w-sm text-sm text-[#D8C3A5] leading-relaxed">
              Homemade cookies, rich fudgy brownies, soft cupcakes, and handcrafted chocolates—freshly baked with love for every sweet moment.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#F2B93B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#ECDCC2]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F2B93B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#F2B93B] mb-4">
              Connect &amp; Order
            </h3>
            <ul className="space-y-3 text-sm text-[#ECDCC2]">
              <li>
                <a
                  href={`tel:${BRAND.phoneDisplay}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#F2B93B] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#F2B93B]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F2B93B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#F2B93B]" />
                  <span>Order on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F2B93B] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#F2B93B]" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <HeartDivider className="my-4" />

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#D8C3A5]">
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <p>{BRAND.message}</p>
        </div>
      </div>
    </footer>
  );
}
