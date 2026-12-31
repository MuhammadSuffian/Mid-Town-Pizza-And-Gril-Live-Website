import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { FOOD_IMAGES, MENU_ITEMS } from '../data/menuData';
import type { MenuItem } from '../types/menu';
import { buildSingleItemWhatsAppUrl, formatPKR } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';
import { WhatsAppIcon } from './Icons';

interface SpotlightBannerProps {
  onAddToCart: (item: MenuItem, variantLabel?: string, price?: number) => void;
}

export function SpotlightBanner({ onAddToCart }: SpotlightBannerProps) {
  const kababPizza = MENU_ITEMS.find((i) => i.id === 'pizza-kabab-crust')!;
  const mexicanRoll = MENU_ITEMS.find((i) => i.id === 'roll-mexican')!;

  const kababBuyUrl = buildSingleItemWhatsAppUrl({
    name: 'Kabab Crust Pizza',
    variantLabel: 'Extra Large',
    price: 2499,
  });

  const rollBuyUrl = buildSingleItemWhatsAppUrl({
    name: 'Mid Special Mexican Roll',
    price: 499,
  });

  return (
    <section
      aria-label="Midtown Signature Spotlights"
      className="py-16 lg:py-20 bg-[#140B0D] dark:bg-[#10090B] text-white relative overflow-hidden"
    >
      {/* Subtle brand red ambient radial backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(200,16,46,0.32),transparent_55%),radial-gradient(circle_at_85%_30%,rgba(255,179,0,0.16),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold text-[#FFC107] mb-2">
            Signature Kitchen Spotlights
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white [text-wrap:balance]">
            Two Kallar Syedan Legends You Have to Try Tonight
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Spotlight 1: Extra Large Kabab Crust Pizza */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="group rounded-2xl overflow-hidden bg-[#1D1215] border border-white/10 grid grid-cols-1 sm:grid-cols-12 items-stretch"
          >
            <div className="sm:col-span-5 min-h-[220px] overflow-hidden">
              <FoodImage
                src={FOOD_IMAGES.kababCrust}
                alt="Extra Large Kabab Crust Pizza"
                category="pizzas"
                className="w-full h-full"
                imageClassName="group-hover:scale-105"
              />
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#FFC107]">
                  Extra Large Pizza · Chef&apos;s Special
                </p>
                <h3 className="mt-1 font-display font-black text-2xl text-white">
                  Kabab Crust Pizza
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  Our biggest crowd-stopper — smoky seekh kabab baked directly
                  into the golden crust with bubbling mozzarella and grilled
                  chicken.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="flex items-baseline justify-between mb-3.5">
                  <span className="text-xs text-white/65">Extra Large (XL)</span>
                  <span className="font-display font-black text-2xl text-[#FFC107] tabular-nums">
                    {formatPKR(2499)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onAddToCart(kababPizza, 'Extra Large', 2499)}
                    className="h-10 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to Cart</span>
                  </button>
                  <a
                    href={kababBuyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Buy Now</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Spotlight 2: Mid Special Mexican Roll */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="group rounded-2xl overflow-hidden bg-[#1D1215] border border-white/10 grid grid-cols-1 sm:grid-cols-12 items-stretch"
          >
            <div className="sm:col-span-5 min-h-[220px] overflow-hidden">
              <FoodImage
                src={FOOD_IMAGES.rollsWraps}
                alt="Mid Special Mexican Roll"
                category="rolls-wraps"
                className="w-full h-full"
                imageClassName="group-hover:scale-105"
              />
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#FFC107]">
                  House Signature · Grilled Fresh
                </p>
                <h3 className="mt-1 font-display font-black text-2xl text-white">
                  Mid Special Mexican Roll
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  Char-marked tortilla stuffed with juicy spiced grilled
                  chicken, crisp bell peppers, melted cheese, and creamy garlic
                  chipotle dressing.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="flex items-baseline justify-between mb-3.5">
                  <span className="text-xs text-white/65">Full Portion</span>
                  <span className="font-display font-black text-2xl text-[#FFC107] tabular-nums">
                    {formatPKR(499)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onAddToCart(mexicanRoll, undefined, 499)}
                    className="h-10 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to Cart</span>
                  </button>
                  <a
                    href={rollBuyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Buy Now</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
