import React, { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { HOT_DEALS } from '../data/menuData';
import type { MenuItem } from '../types/menu';
import { buildSingleItemWhatsAppUrl, formatPKR } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';
import { HotDealsFlameIcon, WhatsAppIcon } from './Icons';

interface HotDealsSectionProps {
  onAddToCart: (item: MenuItem, variantLabel?: string, price?: number) => void;
}

function DealCard({
  deal,
  index,
  onAddToCart,
}: {
  deal: MenuItem;
  index: number;
  onAddToCart: HotDealsSectionProps['onAddToCart'];
}) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    deal.defaultVariantId ?? deal.variants?.[0]?.id ?? ''
  );

  const activeVariant = deal.variants?.find((v) => v.id === selectedVariantId);
  const currentPrice = activeVariant ? activeVariant.price : (deal.price ?? 0);
  const variantLabel = activeVariant?.label;

  const isStandout = deal.id === 'deal-party' || deal.id === 'deal-pizza-wow-double';

  const buyNowUrl = buildSingleItemWhatsAppUrl({
    name: deal.name,
    variantLabel,
    price: currentPrice,
    dealContents: deal.dealContents,
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      className={`group flex flex-col rounded-2xl overflow-hidden border transition-all duration-200 hover:-translate-y-1 ${
        isStandout
          ? 'bg-[#1A1214] dark:bg-[#1C1518] text-white border-[#C8102E] shadow-md'
          : 'bg-white dark:bg-[#16161A] text-[#1A1A1A] dark:text-white border-[#EAEAEA] dark:border-[#26262C] shadow-sm hover:shadow-md'
      }`}
    >
      {/* Deal Photo */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden">
        <FoodImage
          src={deal.image}
          alt={deal.name}
          category="deals"
          className="w-full h-full"
          imageClassName="group-hover:scale-105"
          objectPosition={deal.imagePosition}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        {/* Price tag overlay in Midtown Gold */}
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
          <div>
            {deal.tag && (
              <span className="block text-xs font-semibold text-[#FFC107]">
                {deal.tag}
              </span>
            )}
            <h3 className="font-display font-extrabold text-xl text-white leading-tight">
              {deal.name}
            </h3>
          </div>
          <motion.span
            key={currentPrice}
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="px-3 py-1 rounded-lg bg-[#FFB300] text-[#1A1A1A] font-display font-black text-base sm:text-lg tabular-nums shrink-0 shadow-sm"
          >
            {formatPKR(currentPrice)}
          </motion.span>
        </div>
      </div>

      {/* Deal Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Interactive Size Selector for Pizza Wow Double */}
        {deal.variants && deal.variants.length > 0 && (
          <div className="mb-4">
            <span
              className={`block text-xs font-semibold mb-2 ${
                isStandout
                  ? 'text-white/75'
                  : 'text-[#555555] dark:text-[#A8A8B3]'
              }`}
            >
              Choose Pizza Size
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/25 dark:bg-black/40 border border-white/10">
              {deal.variants.map((variant) => {
                const isSelected = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`px-2 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#FFB300] text-[#1A1A1A] shadow-sm'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {variant.shortLabel ?? variant.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Itemized Deal Breakdown */}
        {deal.dealContents && (
          <ul className="space-y-2 mb-5 flex-1">
            {deal.dealContents.map((line) => (
              <li
                key={line}
                className={`flex items-start gap-2.5 text-sm ${
                  isStandout
                    ? 'text-white/90'
                    : 'text-[#333333] dark:text-[#D4D4DC]'
                }`}
              >
                <Check className="w-4 h-4 text-[#FFB300] shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Action Buttons */}
        <div className="pt-3 border-t border-black/10 dark:border-white/10 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(deal, variantLabel, currentPrice)}
            className={`h-10 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              isStandout
                ? 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
                : 'bg-[#F8F9FA] dark:bg-[#222228] hover:bg-[#EAEAEA] dark:hover:bg-[#2D2D35] text-[#1A1A1A] dark:text-white border border-[#EAEAEA] dark:border-[#2E2E36]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Add to Cart</span>
          </button>
          <a
            href={buyNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-3 rounded-xl bg-[#C8102E] hover:bg-[#A50D26] dark:bg-[#E51937] dark:hover:bg-[#C8102E] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Buy Now</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function HotDealsSection({ onAddToCart }: HotDealsSectionProps) {
  return (
    <section
      id="deals"
      className="py-16 lg:py-20 bg-[#F8F9FA] dark:bg-[#111115] border-y border-[#EAEAEA] dark:border-[#26262C] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8102E] dark:text-[#FFC107] mb-2">
              <HotDealsFlameIcon className="w-4 h-4" />
              <span>Unbeatable Value Combos</span>
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#1A1A1A] dark:text-white [text-wrap:balance]">
              Midtown Hot Deals &amp; Pizza Wow Double
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#555555] dark:text-[#A8A8B3] max-w-md">
            Built for families, friends, and late-night hangouts in Kallar Syedan.
            Free home delivery included on every deal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOT_DEALS.map((deal, idx) => (
            <DealCard
              key={deal.id}
              deal={deal}
              index={idx}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
