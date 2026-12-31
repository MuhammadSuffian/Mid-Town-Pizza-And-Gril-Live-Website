import React, { useMemo, useState } from 'react';
import { Check, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { MenuCategoryId, MenuItem } from '../types/menu';
import { buildSingleItemWhatsAppUrl, formatPKR } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';
import { CategoryIcon, WhatsAppIcon } from './Icons';

interface FullMenuSectionProps {
  activeCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
  onAddToCart: (item: MenuItem, variantLabel?: string, price?: number) => void;
}

const CATEGORY_LABELS: Record<Exclude<MenuCategoryId, 'all'>, string> = {
  pizzas: 'Pizzas',
  burgers: 'Burgers',
  pasta: 'Pasta',
  'wings-fries': 'Wings & Fries',
  'rolls-wraps': 'Rolls & Wraps',
  deals: 'Hot Deals',
};

function MenuItemCard({
  item,
  onAddToCart,
}: {
  item: MenuItem;
  onAddToCart: FullMenuSectionProps['onAddToCart'];
}) {
  const firstEnabledVariant = item.variants?.find((v) => !v.disabled);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    item.defaultVariantId ?? firstEnabledVariant?.id ?? ''
  );

  const activeVariant = item.variants?.find((v) => v.id === selectedVariantId);
  const currentPrice = activeVariant ? activeVariant.price : (item.price ?? 0);
  const variantLabel = activeVariant?.label;

  const buyNowUrl = buildSingleItemWhatsAppUrl({
    name: item.name,
    variantLabel,
    price: currentPrice,
    dealContents: item.dealContents,
  });

  const isPizzaSizeGrid = item.category === 'pizzas';

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
    >
      {/* Food Image Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <FoodImage
          src={item.image}
          alt={item.name}
          category={item.category}
          className="w-full h-full"
          imageClassName="group-hover:scale-105"
          objectPosition={item.imagePosition}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
        {/* Price overlay on bottom-right for instant scan */}
        <motion.div
          key={currentPrice}
          initial={{ scale: 0.9, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.16 }}
          className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#1A1A1A]/90 backdrop-blur-sm text-[#FFC107] font-display font-extrabold text-sm sm:text-base tabular-nums border border-white/10"
        >
          {formatPKR(currentPrice)}
        </motion.div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Clean Unboxed Category / Special Kicker */}
        <div className="flex items-center gap-2 text-xs font-semibold text-[#555555] dark:text-[#A8A8B3] mb-1">
          <span>{CATEGORY_LABELS[item.category]}</span>
          {item.tag && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#C8102E] dark:text-[#FFC107]">{item.tag}</span>
            </>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1A1A1A] dark:text-white leading-snug">
          {item.name}
        </h3>

        {/* Description or Deal Contents */}
        <p className="mt-1.5 text-sm text-[#555555] dark:text-[#A8A8B3] leading-relaxed">
          {item.description}
        </p>

        {item.dealContents && (
          <ul className="mt-3 space-y-1">
            {item.dealContents.map((line) => (
              <li
                key={line}
                className="flex items-center gap-2 text-xs font-medium text-[#333333] dark:text-[#D4D4DC]"
              >
                <Check className="w-3.5 h-3.5 text-[#C8102E] dark:text-[#FFC107] shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Spacer pushes controls to align across cards */}
        <div className="flex-1" />

        {/* Interactive Size / Variant Selector */}
        {item.variants && item.variants.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[#EAEAEA] dark:border-[#26262C]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#555555] dark:text-[#A8A8B3]">
                {isPizzaSizeGrid ? 'Select Size' : 'Select Option'}
              </span>
              {activeVariant && (
                <span className="text-xs font-bold text-[#1A1A1A] dark:text-white tabular-nums">
                  {activeVariant.label} — {formatPKR(activeVariant.price)}
                </span>
              )}
            </div>
            <div
              className={`grid gap-1.5 p-1 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0B0D] border border-[#EAEAEA] dark:border-[#26262C] ${
                isPizzaSizeGrid
                  ? 'grid-cols-4'
                  : item.variants.length === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-2'
              }`}
              role="radiogroup"
              aria-label={`Choose size or variant for ${item.name}`}
            >
              {item.variants.map((variant) => {
                const isSelected = variant.id === selectedVariantId;
                const isDisabled = Boolean(variant.disabled);

                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={isDisabled}
                    role="radio"
                    aria-checked={isSelected}
                    title={
                      isDisabled
                        ? (variant.disabledReason ?? 'Not available')
                        : `${variant.label} — ${formatPKR(variant.price)}`
                    }
                    onClick={() => {
                      if (!isDisabled) setSelectedVariantId(variant.id);
                    }}
                    className={`h-9 px-2 rounded-lg text-xs font-bold transition-all duration-150 whitespace-nowrap ${
                      isDisabled
                        ? 'text-neutral-400 dark:text-neutral-600 line-through cursor-not-allowed opacity-55'
                        : isSelected
                          ? 'bg-[#C8102E] dark:bg-[#E51937] text-white shadow-sm cursor-pointer'
                          : 'text-[#555555] dark:text-[#A8A8B3] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E1E24] cursor-pointer'
                    }`}
                  >
                    {variant.shortLabel ?? variant.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dual Action Footer */}
        <div className="mt-4 pt-3 border-t border-[#EAEAEA] dark:border-[#26262C] grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(item, variantLabel, currentPrice)}
            className="h-10 px-3 rounded-xl bg-[#F8F9FA] dark:bg-[#222228] hover:bg-[#EAEAEA] dark:hover:bg-[#2D2D35] text-[#1A1A1A] dark:text-white border border-[#EAEAEA] dark:border-[#2E2E36] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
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

export function FullMenuSection({
  activeCategory,
  onSelectCategory,
  onAddToCart,
}: FullMenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.tag && item.tag.toLowerCase().includes(query)) ||
        (item.dealContents &&
          item.dealContents.some((c) => c.toLowerCase().includes(query)))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="menu"
      className="py-16 lg:py-20 bg-white dark:bg-[#0B0B0D] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#C8102E] dark:text-[#FFC107] mb-2">
              Official Menu · All Prices in Pakistani Rupees (Rs.)
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#1A1A1A] dark:text-white [text-wrap:balance]">
              Explore Our Full Menu
            </h2>
          </div>

          {/* Instant Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#555555] dark:text-[#A8A8B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Zinger, Tikka, Alfredo, Fries..."
              aria-label="Search Midtown Pizza & Grill menu"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#F8F9FA] dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] text-sm text-[#1A1A1A] dark:text-white placeholder:text-[#777777] dark:placeholder:text-[#787886] focus:outline-none focus:border-[#C8102E] dark:focus:border-[#E51937] focus:ring-2 focus:ring-[#C8102E]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center text-[#555555] dark:text-[#A8A8B3] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] min-w-max"
            role="tablist"
            aria-label="Menu categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#555555] dark:text-[#A8A8B3] hover:text-[#1A1A1A] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuCategoryBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#C8102E] dark:bg-[#E51937] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <CategoryIcon category={category.id} className="w-4 h-4 shrink-0" />
                    <span>{category.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Meta Line */}
        <div className="flex items-center justify-between text-xs font-medium text-[#555555] dark:text-[#A8A8B3] mb-6">
          <span className="tabular-nums">
            Showing {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'item' : 'items'}
            {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''}
          </span>
          {(activeCategory !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                setSearchQuery('');
              }}
              className="text-[#C8102E] dark:text-[#FFC107] font-semibold hover:underline cursor-pointer"
            >
              Show all items
            </button>
          )}
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={onAddToCart}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-16 px-6 text-center rounded-2xl bg-[#F8F9FA] dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C]">
            <p className="font-display font-bold text-lg text-[#1A1A1A] dark:text-white">
              No menu items matched “{searchQuery}”
            </p>
            <p className="mt-1 text-sm text-[#555555] dark:text-[#A8A8B3]">
              Try searching for Tikka, Zinger, Kabab Crust, Alfredo, Loaded Fries, or Mexican Roll.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#C8102E] hover:bg-[#A50D26] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
