import { useState } from 'react';
import { Minus, Plus, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  formatRupees,
  buildSingleOrderWhatsAppUrl,
} from '../data/bakeryData';
import { BakeryImage } from './BakeryDecor';

export function ProductCard({ product, onAddToCart }) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0].id
  );
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrement = () => setQuantity((q) => Math.min(20, q + 1));

  const whatsappUrl = buildSingleOrderWhatsAppUrl(
    product.name,
    selectedVariant.label,
    selectedVariant.price,
    quantity
  );

  return (
    <article className="group flex flex-col h-full overflow-hidden rounded-2xl border border-[#DAA544]/28 bg-[#2B1810] transition-all duration-300 hover:-translate-y-1 hover:border-[#F2B93B]/65 bakery-card-shadow">
      {/* Product image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#23140D]">
        <BakeryImage
          src={product.image}
          alt={product.name}
          positionClass={product.imagePosition ?? 'object-center'}
          fallbackTitle={product.name}
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2B1810]/90 via-[#2B1810]/30 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Quiet unboxed metadata line */}
        <p className="text-xs font-medium text-[#D8C3A5] tracking-wide mb-1.5">
          <span>{product.category}</span>
          {product.note && (
            <>
              <span aria-hidden="true" className="mx-1.5 text-[#DAA544]/70">
                ·
              </span>
              <span className="text-[#F2B93B]">{product.note}</span>
            </>
          )}
        </p>

        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-[#FBF3E4] leading-snug">
            {product.name}
          </h3>
          <div className="text-right shrink-0">
            <span className="block text-xl font-bold text-[#F2B93B] tabular-nums leading-tight">
              {formatRupees(selectedVariant.price)}
            </span>
            <span className="block text-xs text-[#D8C3A5] mt-0.5">
              {selectedVariant.label}
            </span>
          </div>
        </div>

        <p className="mt-2.5 text-sm text-[#D8C3A5] leading-relaxed">
          {product.description}
        </p>

        {/* Weight / Variant selector for brownies or multi-option items */}
        {product.variants.length > 1 && (
          <div className="mt-4">
            <p className="text-xs text-[#D8C3A5] mb-2">Choose weight:</p>
            <div
              role="group"
              aria-label={`Weight options for ${product.name}`}
              className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#1A0F0A]/80 p-1 border border-[#DAA544]/20"
            >
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`rounded-lg py-1.5 px-2 text-center transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#F2B93B] text-[#1A0F0A] font-semibold'
                        : 'text-[#ECDCC2] hover:text-[#F2B93B] hover:bg-[#3A2116]/60'
                    }`}
                  >
                    <span className="block text-xs leading-tight">
                      {variant.label}
                    </span>
                    <span
                      className={`block text-[11px] tabular-nums leading-tight mt-0.5 ${
                        isSelected ? 'text-[#1A0F0A]/90' : 'text-[#D8C3A5]'
                      }`}
                    >
                      {formatRupees(variant.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Controls pushed cleanly to the card bottom for aligned baselines */}
        <div className="mt-auto pt-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2.5">
            {/* Quantity stepper */}
            <div className="inline-flex items-center rounded-xl border border-[#DAA544]/30 bg-[#1A0F0A]/70 h-10">
              <button
                type="button"
                onClick={handleDecrement}
                aria-label={`Decrease quantity of ${product.name}`}
                className="flex h-full w-9 items-center justify-center text-[#ECDCC2] hover:text-[#F2B93B] transition-colors cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-semibold text-[#FBF3E4] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrement}
                aria-label={`Increase quantity of ${product.name}`}
                className="flex h-full w-9 items-center justify-center text-[#ECDCC2] hover:text-[#F2B93B] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Add to Order Bag */}
            <button
              type="button"
              onClick={() => {
                onAddToCart(
                  product,
                  selectedVariant.id,
                  selectedVariant.label,
                  selectedVariant.price,
                  quantity
                );
                setQuantity(1);
              }}
              className="flex-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#DAA544]/45 bg-[#3A2116] px-3 text-sm font-semibold text-[#FBF3E4] hover:border-[#F2B93B] hover:text-[#F2B93B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span>Add to Bag</span>
            </button>
          </div>

          {/* Direct WhatsApp Order Now button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full h-11 items-center justify-center gap-2 rounded-xl bg-[#F2B93B] px-4 text-sm font-semibold text-[#1A0F0A] hover:bg-[#F9D876] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            <span>
              Order Now · {formatRupees(selectedVariant.price * quantity)}
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
