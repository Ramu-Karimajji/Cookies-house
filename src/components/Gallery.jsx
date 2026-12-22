import { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/bakeryData';
import { BakeryImage, HeartDivider } from './BakeryDecor';

export function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className="bg-[#23140D] py-16 sm:py-24 border-t border-[#DAA544]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#F2B93B] tracking-wide mb-2">
            Straight From Our Oven
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#FBF3E4] leading-tight">
            Bakery Gallery
          </h2>
          <HeartDivider className="mt-3 mb-4" />
          <p className="text-base text-[#D8C3A5] leading-relaxed">
            A glimpse of our rustic cookie stacks, fudgy walnut brownies, swirled cupcakes, and twine-tied gift boxes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`group relative overflow-hidden rounded-2xl border border-[#DAA544]/28 bg-[#2B1810] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F2B93B] ${
                item.span === 'wide'
                  ? 'sm:col-span-2 aspect-[16/10] sm:aspect-[16/9]'
                  : 'aspect-[4/3] sm:aspect-square'
              }`}
            >
              <BakeryImage
                src={item.image}
                alt={item.title}
                positionClass={item.imagePosition ?? 'object-center'}
                fallbackTitle={item.title}
                className="transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/90 via-[#1A0F0A]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                <div>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[#FBF3E4] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#ECDCC2]/90">
                    {item.caption}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2B93B]/90 text-[#1A0F0A] opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Clean lightbox preview */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#DAA544]/40 bg-[#2B1810] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A0F0A]/85 text-[#FBF3E4] hover:text-[#F2B93B] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[4/3] w-full bg-[#1A0F0A]">
              <BakeryImage
                src={selectedItem.image}
                alt={selectedItem.title}
                fallbackTitle={selectedItem.title}
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-display text-3xl font-bold text-[#FBF3E4]">
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#D8C3A5]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
