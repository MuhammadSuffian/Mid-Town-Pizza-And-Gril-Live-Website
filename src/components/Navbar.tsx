import React, { useEffect, useState } from 'react';
import { Clock, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/menuData';
import { formatPKR, getStoreOpenStatusPKT } from '../utils/whatsapp';
import { MidtownLogoBadge } from './Icons';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartBumpKey: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#deals', label: 'Hot Deals' },
  { href: '#menu', label: 'Full Menu' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#location', label: 'Location & Contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  cartCount,
  cartSubtotal,
  cartBumpKey,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [storeStatus, setStoreStatus] = useState(() => getStoreOpenStatusPKT());

  useEffect(() => {
    const interval = setInterval(() => {
      setStoreStatus(getStoreOpenStatusPKT());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B0B0D]/95 backdrop-blur-md border-b border-[#EAEAEA] dark:border-[#26262C] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-lg"
          aria-label="Midtown Pizza & Grill Home"
        >
          <MidtownLogoBadge className="h-9 w-auto shrink-0" />
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#1A1A1A] dark:text-white whitespace-nowrap shrink-0">
            Midtown Pizza &amp; Grill
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#555555] dark:text-[#A8A8B3]"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#C8102E] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#C8102E] dark:after:bg-[#E51937] after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Live PKT Status, Theme Switcher, Cart CTA & Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Dynamic PKT Open/Closed Status (accessible text + icon, no fake pulsing dot) */}
          <div
            className="hidden xl:flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 pr-1"
            title={`Operating Hours: ${BUSINESS_INFO.hoursDisplay} PKT (Currently ${storeStatus.pktTimeFormatted} PKT)`}
          >
            <Clock
              className={`w-3.5 h-3.5 shrink-0 ${
                storeStatus.isOpen
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
              aria-hidden="true"
            />
            <span
              className={
                storeStatus.isOpen
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }
            >
              {storeStatus.label}
            </span>
          </div>

          {/* Day / Night Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-lg flex items-center justify-center border border-[#EAEAEA] dark:border-[#26262C] bg-[#F8F9FA] dark:bg-[#16161A] text-[#1A1A1A] dark:text-[#FFC107] hover:border-[#C8102E] dark:hover:border-[#E51937] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
            aria-label={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            title={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>

          {/* Primary Action: Cart Button with Live Badge & Quick Total */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative h-10 px-3.5 sm:px-4 rounded-lg bg-[#C8102E] hover:bg-[#A50D26] dark:bg-[#E51937] dark:hover:bg-[#C8102E] text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8102E] dark:focus-visible:ring-offset-[#0B0B0D]"
            aria-label={`Open order cart, ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">
              {cartCount > 0 ? (
                <span className="tabular-nums">{formatPKR(cartSubtotal)}</span>
              ) : (
                'Order Cart'
              )}
            </span>
            <motion.span
              key={cartBumpKey}
              initial={cartBumpKey > 0 ? { scale: 1.45 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
              className="min-w-[20px] h-5 px-1.5 rounded-md bg-[#FFB300] text-[#1A1A1A] font-display font-extrabold text-xs flex items-center justify-center tabular-nums"
            >
              {cartCount}
            </motion.span>
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center border border-[#EAEAEA] dark:border-[#26262C] bg-[#F8F9FA] dark:bg-[#16161A] text-[#1A1A1A] dark:text-white hover:border-[#C8102E] transition-colors cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-[#EAEAEA] dark:border-[#26262C] bg-white dark:bg-[#16161A]"
          >
            <div className="px-4 py-4 space-y-1">
              <div className="flex items-center justify-between px-3 py-2 mb-2 text-xs text-[#555555] dark:text-[#A8A8B3] border-b border-[#EAEAEA] dark:border-[#26262C]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Clock
                    className={`w-3.5 h-3.5 ${
                      storeStatus.isOpen
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  />
                  <span
                    className={
                      storeStatus.isOpen
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }
                  >
                    {storeStatus.label}
                  </span>
                </span>
                <span className="tabular-nums">{BUSINESS_INFO.hoursDisplay}</span>
              </div>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1A1A1A] dark:text-white hover:bg-[#F8F9FA] dark:hover:bg-[#222228] hover:text-[#C8102E] dark:hover:text-[#E51937] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 mt-2 border-t border-[#EAEAEA] dark:border-[#26262C] flex items-center justify-between px-3 py-2 text-xs text-[#555555] dark:text-[#A8A8B3]">
                <span>Free Home Delivery</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-bold text-[#C8102E] dark:text-[#FFC107] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
