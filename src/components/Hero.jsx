import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND, IMAGES, buildGeneralWhatsAppUrl } from '../data/bakeryData';
import { BakeryImage, MiniHeartIcon } from './BakeryDecor';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#1A0F0A] subtle-grain pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle warm golden ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#F2B93B]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-80px] h-[340px] w-[340px] rounded-full bg-[#C98228]/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Editorial headline & primary CTAs */}
          <div className="lg:col-span-6 space-y-6 animate-fade-slide">
            <p className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#F2B93B]">
              <MiniHeartIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{BRAND.message}</span>
              <span aria-hidden="true" className="text-[#DAA544]/60">
                ·
              </span>
              <span className="text-[#D8C3A5]">{BRAND.tagline}</span>
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.03] text-[#FBF3E4] tracking-tight">
              Welcome to <span className="text-[#F2B93B]">The Cookie House</span>
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-[#ECDCC2] leading-snug">
              Freshly Baked Happiness in Every Bite!
            </p>

            <p className="max-w-xl text-base sm:text-lg text-[#D8C3A5] leading-relaxed">
              Homemade cookies, fudgy brownies and delicious treats, freshly prepared with love.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2B93B] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1A0F0A] hover:bg-[#F9D876] active:scale-[0.98] transition-all whitespace-nowrap bakery-glow"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.2} />
              </a>

              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DAA544]/55 bg-[#2B1810]/80 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FBF3E4] hover:border-[#F2B93B] hover:text-[#F2B93B] active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right column: Stacked cookies centerpiece + brownie photography accent */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Primary rustic cookies stack frame */}
              <div className="relative overflow-hidden rounded-3xl border border-[#DAA544]/40 bg-[#2B1810] p-2.5 bakery-card-shadow">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <BakeryImage
                    src={IMAGES.heroStack}
                    alt="Tall stack of freshly baked chocolate chip cookies tied in kraft parchment beside rich fudgy brownies"
                    positionClass="object-center"
                    fallbackTitle="Choco Chip Cookies"
                    className="transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Secondary overlapping brownie & chocolate thumbnail */}
              <div className="hidden sm:block absolute -bottom-8 -left-6 w-48 lg:w-56 overflow-hidden rounded-2xl border border-[#DAA544]/50 bg-[#2B1810] p-1.5 shadow-2xl shadow-black/70 animate-float-gentle">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <BakeryImage
                    src={IMAGES.fudgyBrownies}
                    alt="Rich homemade fudgy dark chocolate brownies dusted with cocoa powder"
                    fallbackTitle="Fudgy Brownies"
                  />
                </div>
                <div className="px-2 py-1.5 text-center">
                  <p className="font-display text-lg leading-none text-[#F2B93B]">
                    Warm Fudgy Brownies
                  </p>
                </div>
              </div>

              {/* Small mobile/tablet secondary strip below hero photo */}
              <div className="sm:hidden mt-4 grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-2xl border border-[#DAA544]/35 bg-[#2B1810] p-1.5">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <BakeryImage
                      src={IMAGES.fudgyBrownies}
                      alt="Homemade fudgy brownies"
                      fallbackTitle="Brownies"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#DAA544]/35 bg-[#2B1810] p-1.5">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <BakeryImage
                      src={IMAGES.chocolates}
                      alt="Homemade dark chocolate bars and kraft bakery box"
                      fallbackTitle="Chocolates"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
