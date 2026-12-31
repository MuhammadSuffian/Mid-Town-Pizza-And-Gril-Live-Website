import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES } from '../data/menuData';
import type { MenuCategoryId } from '../types/menu';
import { buildQuickChatWhatsAppUrl } from '../utils/whatsapp';
import { MidtownLogoBadge, WhatsAppIcon } from './Icons';

interface FooterProps {
  onSelectCategoryAndScroll: (category: MenuCategoryId) => void;
}

export function Footer({ onSelectCategoryAndScroll }: FooterProps) {
  const quickChatUrl = buildQuickChatWhatsAppUrl();

  return (
    <footer className="bg-[#121216] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <MidtownLogoBadge className="h-10 w-auto shrink-0" />
              <div>
                <span className="block font-display font-extrabold text-lg text-white leading-tight">
                  Midtown Pizza &amp; Grill
                </span>
                <span className="block text-xs font-semibold text-[#FFC107]">
                  {BUSINESS_INFO.tagline}
                </span>
              </div>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Main Kallar Syedan City&apos;s premier destination for freshly
              baked Kabab Crust &amp; Crown Crust pizzas, crispy Zinger burgers,
              creamy Alfredo pasta, spicy wings, and unbeatable family deals.
            </p>
            <p className="text-xs font-semibold text-white/80">
              Dine-In · Take Away · Free Home Delivery
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a href="#home" className="hover:text-[#FFC107] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-[#FFC107] transition-colors">
                  Hot Deals
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FFC107] transition-colors">
                  Full Menu
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#FFC107] transition-colors">
                  Why Midtown
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#FFC107] transition-colors">
                  Location &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              Menu Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {CATEGORIES.filter((c) => c.id !== 'all').map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryAndScroll(category.id)}
                    className="hover:text-[#FFC107] transition-colors cursor-pointer"
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              Visit &amp; Order
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-white/70">
              <MapPin className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.addressFull}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-white/70">
              <Clock className="w-4 h-4 text-[#FFC107] shrink-0" />
              <span className="tabular-nums">Daily: {BUSINESS_INFO.hoursDisplay}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-[#FFC107] shrink-0" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-bold text-white hover:text-[#FFC107] tabular-nums transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <a
              href={quickChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© Midtown Pizza &amp; Grill, Kallar Syedan. All rights reserved.</p>
          <p>All prices listed in Pakistani Rupees (Rs.)</p>
        </div>
      </div>
    </footer>
  );
}
