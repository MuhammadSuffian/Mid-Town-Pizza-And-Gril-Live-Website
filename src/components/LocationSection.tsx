import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS_INFO, PRINTED_MENU_PAGES } from '../data/menuData';
import { buildQuickChatWhatsAppUrl, getStoreOpenStatusPKT } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

export function LocationSection() {
  const [storeStatus, setStoreStatus] = useState(() => getStoreOpenStatusPKT());
  const [menuViewerOpen, setMenuViewerOpen] = useState(false);
  const [activePageIndex, setActivePageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStoreStatus(getStoreOpenStatusPKT());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const quickChatUrl = buildQuickChatWhatsAppUrl();

  const handlePrevPage = () => {
    setActivePageIndex((prev) =>
      prev === 0 ? PRINTED_MENU_PAGES.length - 1 : prev - 1
    );
  };

  const handleNextPage = () => {
    setActivePageIndex((prev) =>
      prev === PRINTED_MENU_PAGES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="location"
      className="py-16 lg:py-20 bg-[#F8F9FA] dark:bg-[#111115] border-t border-[#EAEAEA] dark:border-[#26262C] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold text-[#C8102E] dark:text-[#FFC107] mb-2">
            Visit Us or Order Direct
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#1A1A1A] dark:text-white [text-wrap:balance]">
            Location, Hours &amp; Direct Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Contact & Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#C8102E]/10 dark:bg-[#E51937]/15 text-[#C8102E] dark:text-[#FFC107] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1A1A1A] dark:text-white">
                    Restaurant Address
                  </h3>
                  <p className="mt-1 text-sm text-[#555555] dark:text-[#A8A8B3] leading-relaxed">
                    {BUSINESS_INFO.addressFull}
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#C8102E]/10 dark:bg-[#E51937]/15 text-[#C8102E] dark:text-[#FFC107] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1A1A1A] dark:text-white">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A] dark:text-white tabular-nums">
                    Monday – Sunday: 10:00 AM – 02:00 AM
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#555555] dark:text-[#A8A8B3]">
                    Status:{' '}
                    <span
                      className={
                        storeStatus.isOpen
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }
                    >
                      {storeStatus.label}
                    </span>{' '}
                    · Local time {storeStatus.pktTimeFormatted} PKT
                  </p>
                </div>
              </div>

              {/* Direct Phone & WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#C8102E]/10 dark:bg-[#E51937]/15 text-[#C8102E] dark:text-[#FFC107] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1A1A1A] dark:text-white">
                    Phone &amp; WhatsApp Orders
                  </h3>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block font-display font-black text-xl text-[#C8102E] dark:text-[#E51937] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-[#555555] dark:text-[#A8A8B3]">
                    Dine-In · Take Away · Free Home Delivery in Kallar Syedan
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#EAEAEA] dark:border-[#26262C] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={quickChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="h-11 px-4 rounded-xl bg-[#C8102E] hover:bg-[#A50D26] dark:bg-[#E51937] dark:hover:bg-[#C8102E] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Now</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActivePageIndex(0);
                  setMenuViewerOpen(true);
                }}
                className="w-full h-10 px-4 rounded-xl bg-[#F8F9FA] dark:bg-[#222228] hover:bg-[#EAEAEA] dark:hover:bg-[#2D2D35] border border-[#EAEAEA] dark:border-[#2E2E36] text-[#1A1A1A] dark:text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#C8102E] dark:text-[#FFC107]" />
                <span>View Official Printed Menu Booklet</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Embedded Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl overflow-hidden bg-white dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] shadow-sm flex flex-col"
          >
            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] bg-neutral-100 dark:bg-[#1C1C22]">
              <iframe
                title="Midtown Pizza & Grill Location — Pindi Road, Kallar Syedan, Rawalpindi"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="p-4 sm:p-5 bg-white dark:bg-[#16161A] border-t border-[#EAEAEA] dark:border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display font-bold text-sm text-[#1A1A1A] dark:text-white truncate">
                  Butt Plaza, Qasim Market, Pindi Road
                </p>
                <p className="text-xs text-[#555555] dark:text-[#A8A8B3]">
                  Main Kallar Syedan City, Tehsil Kallar Syedan, District Rawalpindi
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-[#333333] dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#1A1A1A] font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Official Printed Menu Lightbox Modal */}
      <AnimatePresence>
        {menuViewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setMenuViewerOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Official Printed Menu Booklet"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#16161A] border border-[#EAEAEA] dark:border-[#26262C] overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-4 border-b border-[#EAEAEA] dark:border-[#26262C] flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-[#1A1A1A] dark:text-white">
                    {PRINTED_MENU_PAGES[activePageIndex].title}
                  </h3>
                  <p className="text-xs text-[#555555] dark:text-[#A8A8B3] tabular-nums">
                    Page {activePageIndex + 1} of {PRINTED_MENU_PAGES.length} · Official Midtown Printed Menu
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuViewerOpen(false)}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#F8F9FA] dark:bg-[#222228] text-[#1A1A1A] dark:text-white hover:bg-[#EAEAEA] dark:hover:bg-[#2E2E36] cursor-pointer"
                  aria-label="Close printed menu viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center h-[65vh] max-h-[600px]">
                <img
                  src={PRINTED_MENU_PAGES[activePageIndex].src}
                  alt={`Midtown Pizza & Grill printed menu — ${PRINTED_MENU_PAGES[activePageIndex].title}`}
                  className="max-h-full max-w-full object-contain"
                />
                <button
                  type="button"
                  onClick={handlePrevPage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                  aria-label="Previous menu page"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                  aria-label="Next menu page"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 py-3 bg-[#F8F9FA] dark:bg-[#111115] border-t border-[#EAEAEA] dark:border-[#26262C] flex items-center justify-center gap-2 overflow-x-auto">
                {PRINTED_MENU_PAGES.map((page, idx) => (
                  <button
                    key={page.title}
                    type="button"
                    onClick={() => setActivePageIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      idx === activePageIndex
                        ? 'bg-[#C8102E] text-white'
                        : 'bg-white dark:bg-[#1E1E24] text-[#555555] dark:text-[#A8A8B3] border border-[#EAEAEA] dark:border-[#26262C]'
                    }`}
                  >
                    {idx + 1}. {page.title}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
