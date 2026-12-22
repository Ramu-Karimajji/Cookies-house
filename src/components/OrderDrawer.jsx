import { useEffect } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import {
  PRODUCTS,
  formatRupees,
  buildCartWhatsAppUrl,
} from '../data/bakeryData';
import { BakeryImage } from './BakeryDecor';

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onQuickAdd,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const quickPicks = PRODUCTS.slice(0, 3);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="relative flex h-full w-full max-w-md flex-col border-l border-[#DAA544]/30 bg-[#1A0F0A] text-[#FBF3E4] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DAA544]/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F2B93B]" />
            <h2 className="font-display text-3xl font-bold leading-none text-[#FBF3E4]">
              Your Order Bag
            </h2>
            {totalItems > 0 && (
              <span className="text-sm text-[#D8C3A5] tabular-nums">
                ({totalItems})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DAA544]/25 text-[#ECDCC2] hover:border-[#F2B93B] hover:text-[#F2B93B] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DAA544]/30 bg-[#2B1810] text-[#F2B93B]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <p className="text-lg font-semibold text-[#FBF3E4]">
                  Your bag is empty
                </p>
                <p className="mt-1 text-sm text-[#D8C3A5]">
                  Add freshly baked cookies, brownies, or cupcakes to send your order on WhatsApp.
                </p>
              </div>

              <div className="pt-4 border-t border-[#DAA544]/15 text-left space-y-2.5">
                <p className="text-xs font-medium text-[#F2B93B]">
                  Quick Add Favorites
                </p>
                {quickPicks.map((product) => {
                  const first = product.variants[0];
                  return (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#DAA544]/20 bg-[#2B1810] p-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                          <BakeryImage
                            src={product.image}
                            alt={product.name}
                            positionClass={product.imagePosition}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#FBF3E4]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#D8C3A5] tabular-nums">
                            {first.label} · {formatRupees(first.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onQuickAdd(product, first.id, first.label, first.price, 1)
                        }
                        className="rounded-lg bg-[#F2B93B] px-3 py-1.5 text-xs font-semibold text-[#1A0F0A] hover:bg-[#F9D876] whitespace-nowrap cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-3.5 rounded-2xl border border-[#DAA544]/25 bg-[#2B1810] p-3"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#23140D]">
                    <BakeryImage
                      src={item.image}
                      alt={item.productName}
                      positionClass={item.imagePosition}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-[#FBF3E4]">
                          {item.productName}
                        </h3>
                        <p className="text-xs text-[#D8C3A5]">
                          {item.variantLabel} · {formatRupees(item.unitPrice)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-[#D8C3A5] hover:text-[#F2B93B] transition-colors cursor-pointer p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#DAA544]/30 bg-[#1A0F0A]/70 h-8">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.productId, item.variantId, -1)
                          }
                          aria-label={`Decrease quantity of ${item.productName}`}
                          className="flex h-full w-7 items-center justify-center text-[#ECDCC2] hover:text-[#F2B93B] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.productId, item.variantId, 1)
                          }
                          aria-label={`Increase quantity of ${item.productName}`}
                          className="flex h-full w-7 items-center justify-center text-[#ECDCC2] hover:text-[#F2B93B] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#F2B93B] tabular-nums">
                        {formatRupees(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs text-[#D8C3A5] hover:text-[#F2B93B] underline underline-offset-4 cursor-pointer"
                >
                  Clear all items
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer CTA */}
        <div className="border-t border-[#DAA544]/20 bg-[#23140D] px-5 py-4 space-y-3">
          {items.length > 0 && (
            <div className="flex items-center justify-between text-base">
              <span className="text-[#ECDCC2]">Estimated Total</span>
              <span className="text-xl font-bold text-[#F2B93B] tabular-nums">
                {formatRupees(subtotal)}
              </span>
            </div>
          )}

          <a
            href={buildCartWhatsAppUrl(items)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F2B93B] px-5 text-sm sm:text-base font-semibold text-[#1A0F0A] hover:bg-[#F9D876] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} />
            <span>
              {items.length > 0
                ? 'Confirm Order on WhatsApp'
                : 'Chat With Us on WhatsApp'}
            </span>
          </a>
          <p className="text-center text-xs text-[#D8C3A5]">
            Opens WhatsApp with your selected items &amp; total pre-filled.
          </p>
        </div>
      </div>
    </div>
  );
}
