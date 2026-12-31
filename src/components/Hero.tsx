import React from 'react';
import { ArrowRight, Bike, Clock, Flame, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { BUSINESS_INFO, FOOD_IMAGES } from '../data/menuData';
import { buildSingleItemWhatsAppUrl, formatPKR } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';
import { WhatsAppIcon } from './Icons';

interface HeroProps {
  onQuickAddKababCrust: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Bike,
    title: 'Free Home Delivery',
    subtitle: 'Fast doorstep delivery across Main Kallar Syedan City',
  },
  {
    icon: Flame,
    title: 'Fresh Taste Daily',
    subtitle: 'Hand-stretched dough, real mozzarella & flame-grilled patties',
  },
  {
    icon: Clock,
    title: 'Late Night Cravings',
    subtitle: 'Open every day from 10:00 AM straight through to 02:00 AM',
  },
  {
    icon: WhatsAppIcon,
    title: 'Instant WhatsApp Ordering',
    subtitle: 'Zero waiting or sign-ups — your order goes straight to our kitchen',
  },
];

export function Hero({ onQuickAddKababCrust }: HeroProps) {
  const xlKababWhatsAppUrl = buildSingleItemWhatsAppUrl({
    name: 'Kabab Crust Pizza',
    variantLabel: 'Extra Large',
    price: 2499,
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white dark:bg-[#0B0B0D] transition-colors duration-300"
    >
      {/* Subtle warm radial glow behind hero imagery */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#C8102E]/[0.06] dark:bg-[#E51937]/[0.12] blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Balanced 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Copy, Trust Strip & Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#C8102E] dark:text-[#FFC107] mb-3">
              Main Kallar Syedan City · {BUSINESS_INFO.tagline}
            </p>

            <h1 className="font-display font-black text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.04] tracking-tight text-[#1A1A1A] dark:text-white [text-wrap:balance]">
              Freshly Fired.{' '}
              <span className="text-[#C8102E] dark:text-[#E51937]">
                Boldly Grilled.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#555555] dark:text-[#A8A8B3] leading-relaxed max-w-xl">
              Serving Fresh Taste Daily in Kallar Syedan — Hot Pizzas, Juicy
              Burgers, Creamy Pasta &amp; Unbeatable Deals.
            </p>

            {/* Clean unboxed trust strip with typographic separators */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-[#1A1A1A] dark:text-white/90">
              <span>Free Home Delivery</span>
              <span className="text-[#C8102E] dark:text-[#FFC107]" aria-hidden="true">
                ·
              </span>
              <span>Dine-In &amp; Take Away</span>
              <span className="text-[#C8102E] dark:text-[#FFC107]" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">Open {BUSINESS_INFO.hoursDisplay}</span>
            </div>

            {/* Dual High-Contrast CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#A50D26] dark:bg-[#E51937] dark:hover:bg-[#C8102E] text-white font-display font-bold text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8102E]"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#deals"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border-2 border-[#FFB300] dark:border-[#FFC107] bg-[#FFB300]/10 hover:bg-[#FFB300] text-[#1A1A1A] dark:text-[#FFC107] dark:hover:text-[#1A1A1A] font-display font-bold text-base transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFB300]"
              >
                <span>View Hot Deals</span>
              </a>
            </div>

            {/* Quick Phone & Local Rating Proof Row */}
            <div className="mt-8 pt-6 border-t border-[#EAEAEA] dark:border-[#26262C] flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <div>
                <div className="flex items-center gap-1 text-[#F59E0B] font-display font-extrabold text-base">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="tabular-nums">5.0</span>
                  <span className="text-[#1A1A1A] dark:text-white ml-1">
                    Local Favorite
                  </span>
                </div>
                <p className="text-xs text-[#555555] dark:text-[#A8A8B3]">
                  Butt Plaza, Qasim Market, Pindi Road
                </p>
              </div>
              <div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-display font-extrabold text-base text-[#C8102E] dark:text-[#E51937] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-[#555555] dark:text-[#A8A8B3]">
                  Call or Order Direct on WhatsApp
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex"
          >
            <div className="relative w-full min-h-[320px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden shadow-lg border border-[#EAEAEA] dark:border-[#26262C] group">
              <FoodImage
                src={FOOD_IMAGES.kababCrust}
                alt="Midtown Pizza & Grill Extra Large Kabab Crust Pizza with melted mozzarella cheese pull"
                category="pizzas"
                eager
                className="w-full h-full"
                imageClassName="group-hover:scale-105"
              />

              {/* Measured bottom contrast scrim for crisp overlay readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              {/* Top-left subtle signature callout */}
              <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md text-white px-3.5 py-2 rounded-xl border border-white/15">
                <span className="block text-[11px] font-semibold text-[#FFC107] tracking-wide">
                  House Bestseller
                </span>
                <span className="font-display font-extrabold text-sm">
                  Free Home Delivery
                </span>
              </div>

              {/* Bottom Feature Bar */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#FFC107]">
                    Chef&apos;s Signature · Extra Large
                  </p>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                    Kabab Crust Pizza
                  </h2>
                  <p className="font-display font-extrabold text-lg text-[#FFC107] tabular-nums">
                    {formatPKR(2499)}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={onQuickAddKababCrust}
                    className="px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/25 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Add to Cart
                  </button>
                  <a
                    href={xlKababWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Buy Now</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Service Highlights Strip */}
        <div
          id="why-us"
          className="mt-12 lg:mt-16 pt-10 border-t border-[#EAEAEA] dark:border-[#26262C]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] flex items-start gap-4 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#C8102E]/10 dark:bg-[#E51937]/15 text-[#C8102E] dark:text-[#FFC107] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-base text-[#1A1A1A] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#555555] dark:text-[#A8A8B3] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
