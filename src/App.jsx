import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { SpecialBrowniesSection } from './components/SpecialBrowniesSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { HowToOrder } from './components/HowToOrder';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OrderDrawer } from './components/OrderDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleAddToCart = (product, variantId, variantLabel, price, quantity) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variantId
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          variantId,
          variantLabel,
          unitPrice: price,
          quantity,
          image: product.image,
          imagePosition: product.imagePosition,
        },
      ];
    });
    setToast(`Added ${quantity} × ${product.name} (${variantLabel}) to bag`);
  };

  const handleUpdateQty = (productId, variantId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId, variantId) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#1A0F0A] text-[#FBF3E4] flex flex-col">
      <Navbar cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <MenuSection onAddToCart={handleAddToCart} />
        <SpecialBrowniesSection />
        <AboutSection />
        <WhyChooseUs />
        <Gallery />
        <HowToOrder />
        <ContactSection />
      </main>

      <Footer />

      <OrderDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onQuickAdd={handleAddToCart}
      />

      <WhatsAppButton />

      {/* Subtle add-to-bag confirmation toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-xl border border-[#F2B93B]/60 bg-[#2B1810] px-4 py-2.5 text-sm font-medium text-[#FBF3E4] shadow-xl whitespace-nowrap max-w-[92vw] truncate animate-fade-slide"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
