import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartDrawer, MobileCartBar } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { FullMenuSection } from './components/FullMenuSection';
import { Hero } from './components/Hero';
import { HotDealsSection } from './components/HotDealsSection';
import { WhatsAppIcon } from './components/Icons';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { SpotlightBanner } from './components/SpotlightBanner';
import { MENU_ITEMS } from './data/menuData';
import type { CartItem, MenuCategoryId, MenuItem } from './types/menu';
import { buildQuickChatWhatsAppUrl, formatPKR } from './utils/whatsapp';

const THEME_STORAGE_KEY = 'midtown_theme';
const CART_STORAGE_KEY = 'midtown_cart';

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage read failures
  }
  return 'light';
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Ignore invalid storage data
  }
  return [];
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Sync Tailwind dark class & persist theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleAddToCart = useCallback(
    (item: MenuItem, variantLabel?: string, price?: number) => {
      const unitPrice = price ?? item.price ?? 0;
      const cartKey = variantLabel ? `${item.id}::${variantLabel}` : item.id;

      setCart((prev) => {
        const existing = prev.find((entry) => entry.cartKey === cartKey);
        if (existing) {
          return prev.map((entry) =>
            entry.cartKey === cartKey
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [
          ...prev,
          {
            cartKey,
            itemId: item.id,
            name: item.name,
            category: item.category,
            variantLabel,
            unitPrice,
            quantity: 1,
            image: item.image,
          },
        ];
      });

      setCartBumpKey((prev) => prev + 1);
      const label = variantLabel ? `${item.name} (${variantLabel})` : item.name;
      showToast(`Added ${label} — ${formatPKR(unitPrice)}`);
    },
    [showToast]
  );

  const handleQuickAddKababCrust = useCallback(() => {
    const kababPizza = MENU_ITEMS.find((i) => i.id === 'pizza-kabab-crust');
    if (kababPizza) {
      handleAddToCart(kababPizza, 'Extra Large', 2499);
    }
  }, [handleAddToCart]);

  const handleUpdateQuantity = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleSelectCategoryAndScroll = useCallback(
    (category: MenuCategoryId) => {
      setActiveCategory(category);
      const menuEl = document.getElementById('menu');
      if (menuEl) {
        menuEl.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  const { cartCount, cartSubtotal } = useMemo(() => {
    return cart.reduce(
      (acc, item) => ({
        cartCount: acc.cartCount + item.quantity,
        cartSubtotal: acc.cartSubtotal + item.unitPrice * item.quantity,
      }),
      { cartCount: 0, cartSubtotal: 0 }
    );
  }, [cart]);

  const quickChatUrl = buildQuickChatWhatsAppUrl();

  return (
    <div
      className={`min-h-screen flex flex-col bg-white dark:bg-[#0B0B0D] text-[#1A1A1A] dark:text-white transition-colors duration-300 ${
        cartCount > 0 ? 'pb-16 md:pb-0' : ''
      }`}
    >
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        cartBumpKey={cartBumpKey}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <Hero onQuickAddKababCrust={handleQuickAddKababCrust} />
        <HotDealsSection onAddToCart={handleAddToCart} />
        <FullMenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddToCart={handleAddToCart}
        />
        <SpotlightBanner onAddToCart={handleAddToCart} />
        <LocationSection />
      </main>

      <Footer onSelectCategoryAndScroll={handleSelectCategoryAndScroll} />

      {/* Slide-Out Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Mobile Sticky Cart Bar */}
      <MobileCartBar
        itemCount={cartCount}
        subtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Floating WhatsApp Quick-Chat Button */}
      <div
        className={`fixed right-4 sm:right-6 z-40 group transition-all duration-200 ${
          cartCount > 0 ? 'bottom-20 md:bottom-6' : 'bottom-5 sm:bottom-6'
        }`}
      >
        <a
          href={quickChatUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Midtown Pizza & Grill"
          className="relative flex items-center gap-2.5 h-13 px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
        >
          <WhatsAppIcon className="w-6 h-6 shrink-0" />
          <span className="hidden sm:inline font-display font-bold text-sm whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* Sleek Toast Notification on Add to Cart */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className={`fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] shadow-xl border border-white/10 dark:border-black/10 flex items-center gap-2.5 text-xs sm:text-sm font-semibold max-w-[92vw] ${
              cartCount > 0 ? 'bottom-20 md:bottom-6' : 'bottom-6'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-[#25D366] dark:text-emerald-600 shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
