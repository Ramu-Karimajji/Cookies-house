import { MessageCircle } from 'lucide-react';
import {
  PRODUCTS,
  formatRupees,
  buildSingleOrderWhatsAppUrl,
} from '../data/bakeryData';
import { BakeryImage, HeartDivider } from './BakeryDecor';

export function SpecialBrowniesSection() {
  const brownies = PRODUCTS.filter((p) => p.featuredBrownie);

  return (
    <section className="relative bg-[#1A0F0A] py-16 sm:py-24 border-t border-[#DAA544]/15 overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[720px] rounded-full bg-[#F2B93B]/6 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#F2B93B] tracking-wide mb-2">
            Signature Collection
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FBF3E4] leading-tight">
            Our Special Brownies
          </h2>
          <HeartDivider className="mt-3 mb-4" />
          <p className="text-base text-[#D8C3A5] leading-relaxed">
            Baked slow with rich dark cocoa for glossy crackly tops and fudgy centers. Available in 250g, 500g, and 1kg celebration boxes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brownies.map((brownie) => {
            const starterVariant = brownie.variants[0];
            const oneKgVariant = brownie.variants[brownie.variants.length - 1];
            return (
              <article
                key={brownie.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DAA544]/35 bg-[#2B1810] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F2B93B] hover:shadow-[0_18px_40px_-16px_rgba(242,185,59,0.35)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#23140D]">
                  <BakeryImage
                    src={brownie.image}
                    alt={brownie.name}
                    positionClass={brownie.imagePosition ?? 'object-center'}
                    fallbackTitle={brownie.name}
                    className="transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1810]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-3xl font-bold text-[#FBF3E4] leading-tight">
                    {brownie.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#D8C3A5] leading-relaxed">
                    {brownie.description}
                  </p>

                  {/* Clean tabular pricing breakdown */}
                  <div className="mt-4 pt-4 border-t border-[#DAA544]/20 space-y-1.5">
                    {brownie.variants.map((variant) => (
                      <div
                        key={variant.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[#ECDCC2]">{variant.label}</span>
                        <span className="font-semibold text-[#F2B93B] tabular-nums">
                          {formatRupees(variant.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={buildSingleOrderWhatsAppUrl(
                      brownie.name,
                      starterVariant.label,
                      starterVariant.price,
                      1
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${brownie.name} starting from ${formatRupees(starterVariant.price)} up to ${formatRupees(oneKgVariant.price)} on WhatsApp`}
                    className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#F2B93B]/60 bg-[#1A0F0A]/70 text-sm font-semibold text-[#F2B93B] hover:bg-[#F2B93B] hover:text-[#1A0F0A] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
