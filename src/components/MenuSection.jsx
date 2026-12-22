import { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/bakeryData';
import { HeartDivider } from './BakeryDecor';
import { ProductCard } from './ProductCard';

export function MenuSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative bg-[#23140D] py-16 sm:py-24 border-t border-[#DAA544]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#F2B93B] tracking-wide mb-2">
            Freshly Baked Daily
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FBF3E4] leading-tight">
            Our Homemade Menu
          </h2>
          <HeartDivider className="mt-3 mb-4" />
          <p className="text-base text-[#D8C3A5] leading-relaxed">
            Pick your favorite cookies, brownies, cupcakes, or chocolates. Choose a weight or quantity and order straight on WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#DAA544]/25 bg-[#1A0F0A]/80 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#F2B93B] text-[#1A0F0A] shadow-sm'
                      : 'text-[#ECDCC2] hover:text-[#F2B93B] hover:bg-[#2B1810]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
