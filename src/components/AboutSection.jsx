import { BRAND, IMAGES } from '../data/bakeryData';
import { BakeryImage, HeartDivider, MiniHeartIcon } from './BakeryDecor';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#23140D] py-16 sm:py-24 border-t border-[#DAA544]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Bakery story photograph */}
          <div className="lg:col-span-6 flex">
            <div className="w-full overflow-hidden rounded-3xl border border-[#DAA544]/35 bg-[#2B1810] p-2.5 bakery-card-shadow">
              <div className="aspect-[4/3] lg:h-full lg:aspect-auto w-full overflow-hidden rounded-2xl">
                <BakeryImage
                  src={IMAGES.chocolates}
                  alt="Homemade dark chocolate bars, kraft bakery gift boxes, and a wooden whisk on a cocoa table"
                  positionClass="object-center"
                  fallbackTitle="Homemade Bakery Kitchen"
                  className="transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Story copy */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#F2B93B] tracking-wide">
              <MiniHeartIcon className="h-3.5 w-3.5 shrink-0" />
              <span>About {BRAND.name}</span>
            </p>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#FBF3E4] leading-tight">
              Baked with Love, Served with Happiness
            </h2>

            <HeartDivider className="!justify-start" />

            <p className="text-base sm:text-lg text-[#ECDCC2] leading-relaxed">
              Welcome to The Cookie House! We believe every bite should bring happiness. From freshly baked cookies to rich, fudgy brownies, every treat is lovingly homemade using carefully selected ingredients. Our goal is to bring homemade goodness and sweetness to every celebration.
            </p>

            <p className="text-sm sm:text-base text-[#D8C3A5] leading-relaxed">
              Whether it is a comforting evening tea, a birthday gift box, or a weekend chocolate craving, every batch is mixed, baked, and hand-packed fresh in our home kitchen—never mass-produced.
            </p>

            {/* Quiet brand details row */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#DAA544]/20">
              <div>
                <p className="font-display text-3xl text-[#F2B93B] leading-none">
                  Small
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#D8C3A5]">
                  Batch Baking
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#F2B93B] leading-none">
                  Fresh
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#D8C3A5]">
                  Made to Order
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#F2B93B] leading-none">
                  Warm
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#D8C3A5]">
                  Gift Packaging
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
