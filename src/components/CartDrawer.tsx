import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CartItem, CustomerOrderInfo, OrderType } from '../types/menu';
import { buildCartWhatsAppUrl, formatPKR } from '../utils/whatsapp';
import { FoodImage } from './FoodImage';
import { WhatsAppIcon } from './Icons';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

const ORDER_TYPES: { id: OrderType; label: string }[] = [
  { id: 'delivery', label: 'Free Home Delivery' },
  { id: 'takeaway', label: 'Take Away' },
  { id: 'dinein', label: 'Dine-In' },
];

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<CustomerOrderInfo>({
    name: '',
    orderType: 'delivery',
    address: '',
    notes: '',
  });
  const [confirmClear, setConfirmClear] = useState(false);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const whatsappCheckoutUrl = buildCartWhatsAppUrl(items, customer);

  const handleClearClick = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    onClearCart();
    setConfirmClear(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-Out Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-[#121216] text-[#1A1A1A] dark:text-white shadow-2xl border-l border-[#EAEAEA] dark:border-[#26262C] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Your Order Cart"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#EAEAEA] dark:border-[#26262C] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#C8102E]/10 dark:bg-[#E51937]/15 text-[#C8102E] dark:text-[#FFC107] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-lg leading-tight">
                    Your Order Cart
                  </h2>
                  <p className="text-xs text-[#555555] dark:text-[#A8A8B3] tabular-nums">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'} · Direct WhatsApp Checkout
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#F8F9FA] dark:bg-[#1E1E24] hover:bg-[#EAEAEA] dark:hover:bg-[#2A2A32] text-[#1A1A1A] dark:text-white transition-colors cursor-pointer"
                aria-label="Close order cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {items.length === 0 ? (
                <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#F8F9FA] dark:bg-[#1C1C22] border border-[#EAEAEA] dark:border-[#26262C] flex items-center justify-center text-[#C8102E] dark:text-[#FFC107] mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1A1A1A] dark:text-white">
                    Your cart is empty
                  </h3>
                  <p className="mt-1.5 text-sm text-[#555555] dark:text-[#A8A8B3] max-w-xs">
                    Add hot pizzas, crispy Zinger burgers, Alfredo pasta, or Midtown Hot Deals to send your order via WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 px-5 py-2.5 rounded-xl bg-[#C8102E] hover:bg-[#A50D26] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Added Items List */}
                  <ul className="divide-y divide-[#EAEAEA] dark:divide-[#26262C]">
                    {items.map((item) => (
                      <li key={item.cartKey} className="py-3.5 first:pt-0 flex gap-3.5">
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#EAEAEA] dark:border-[#26262C]">
                          <FoodImage
                            src={item.image}
                            alt={item.name}
                            category={item.category}
                            className="w-full h-full"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="font-display font-bold text-sm text-[#1A1A1A] dark:text-white truncate">
                                {item.name}
                              </h4>
                              {item.variantLabel && (
                                <p className="text-xs font-medium text-[#C8102E] dark:text-[#FFC107]">
                                  {item.variantLabel}
                                </p>
                              )}
                              <p className="text-xs text-[#555555] dark:text-[#A8A8B3] tabular-nums">
                                {formatPKR(item.unitPrice)} each
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartKey)}
                              className="p-1.5 rounded-lg text-[#777777] hover:text-[#C8102E] hover:bg-[#F8F9FA] dark:hover:bg-[#1E1E24] transition-colors cursor-pointer"
                              aria-label={`Remove ${item.name} from cart`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-lg border border-[#EAEAEA] dark:border-[#26262C] bg-[#F8F9FA] dark:bg-[#1A1A20]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartKey, -1)}
                                className="w-8 h-8 flex items-center justify-center text-[#1A1A1A] dark:text-white hover:bg-[#EAEAEA] dark:hover:bg-[#26262E] rounded-l-lg transition-colors cursor-pointer"
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartKey, 1)}
                                className="w-8 h-8 flex items-center justify-center text-[#1A1A1A] dark:text-white hover:bg-[#EAEAEA] dark:hover:bg-[#26262E] rounded-r-lg transition-colors cursor-pointer"
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-display font-extrabold text-sm text-[#1A1A1A] dark:text-white tabular-nums">
                              {formatPKR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Quick Customer & Delivery Details */}
                  <div className="pt-4 border-t border-[#EAEAEA] dark:border-[#26262C] space-y-3.5">
                    <h3 className="font-display font-bold text-sm text-[#1A1A1A] dark:text-white">
                      Order Details (Included in WhatsApp Message)
                    </h3>

                    {/* Order Type Segmented Control */}
                    <div>
                      <span className="block text-xs font-semibold text-[#555555] dark:text-[#A8A8B3] mb-1.5">
                        Order Type
                      </span>
                      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0B0D] border border-[#EAEAEA] dark:border-[#26262C]">
                        {ORDER_TYPES.map((type) => {
                          const selected = customer.orderType === type.id;
                          return (
                            <button
                              key={type.id}
                              type="button"
                              onClick={() =>
                                setCustomer((prev) => ({
                                  ...prev,
                                  orderType: type.id,
                                }))
                              }
                              className={`px-2 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                                selected
                                  ? 'bg-[#C8102E] dark:bg-[#E51937] text-white shadow-xs'
                                  : 'text-[#555555] dark:text-[#A8A8B3] hover:text-[#1A1A1A] dark:hover:text-white'
                              }`}
                            >
                              {type.id === 'delivery' ? 'Free Delivery' : type.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="cart-customer-name"
                        className="block text-xs font-semibold text-[#555555] dark:text-[#A8A8B3] mb-1"
                      >
                        Your Name (Optional)
                      </label>
                      <input
                        id="cart-customer-name"
                        type="text"
                        value={customer.name}
                        onChange={(e) =>
                          setCustomer((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="e.g., Ali Raza"
                        className="w-full h-10 px-3 rounded-xl bg-[#F8F9FA] dark:bg-[#1A1A20] border border-[#EAEAEA] dark:border-[#26262C] text-sm text-[#1A1A1A] dark:text-white placeholder:text-[#888888] focus:outline-none focus:border-[#C8102E] dark:focus:border-[#E51937]"
                      />
                    </div>

                    {/* Delivery Address (Shown only for Delivery) */}
                    {customer.orderType === 'delivery' && (
                      <div>
                        <label
                          htmlFor="cart-delivery-address"
                          className="block text-xs font-semibold text-[#555555] dark:text-[#A8A8B3] mb-1"
                        >
                          Delivery Address / Landmark in Kallar Syedan
                        </label>
                        <input
                          id="cart-delivery-address"
                          type="text"
                          value={customer.address}
                          onChange={(e) =>
                            setCustomer((prev) => ({
                              ...prev,
                              address: e.target.value,
                            }))
                          }
                          placeholder="e.g., Near Main Bazaar, Pindi Road, Kallar Syedan"
                          className="w-full h-10 px-3 rounded-xl bg-[#F8F9FA] dark:bg-[#1A1A20] border border-[#EAEAEA] dark:border-[#26262C] text-sm text-[#1A1A1A] dark:text-white placeholder:text-[#888888] focus:outline-none focus:border-[#C8102E] dark:focus:border-[#E51937]"
                        />
                      </div>
                    )}

                    {/* Special Instructions / Pizza Deal Flavors */}
                    <div>
                      <label
                        htmlFor="cart-order-notes"
                        className="block text-xs font-semibold text-[#555555] dark:text-[#A8A8B3] mb-1"
                      >
                        Special Instructions / Deal Pizza Flavors
                      </label>
                      <textarea
                        id="cart-order-notes"
                        rows={2}
                        value={customer.notes}
                        onChange={(e) =>
                          setCustomer((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="e.g., Chicken Tikka & Fajita, extra spicy, garlic dip"
                        className="w-full px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#1A1A20] border border-[#EAEAEA] dark:border-[#26262C] text-sm text-[#1A1A1A] dark:text-white placeholder:text-[#888888] focus:outline-none focus:border-[#C8102E] dark:focus:border-[#E51937] resize-none"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Sticky Footer Summary & WhatsApp Checkout CTA */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#EAEAEA] dark:border-[#26262C] bg-[#F8F9FA] dark:bg-[#16161A] space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#555555] dark:text-[#A8A8B3]">
                    <span>
                      Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                    </span>
                    <span className="font-semibold text-[#1A1A1A] dark:text-white tabular-nums">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#555555] dark:text-[#A8A8B3]">
                    <span>
                      {customer.orderType === 'delivery'
                        ? 'Home Delivery'
                        : customer.orderType === 'takeaway'
                          ? 'Order Mode'
                          : 'Order Mode'}
                    </span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {customer.orderType === 'delivery'
                        ? 'FREE'
                        : customer.orderType === 'takeaway'
                          ? 'Take Away'
                          : 'Dine-In'}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#EAEAEA] dark:border-[#26262C] flex items-baseline justify-between">
                    <span className="font-display font-bold text-base text-[#1A1A1A] dark:text-white">
                      Grand Total
                    </span>
                    <span className="font-display font-black text-xl text-[#C8102E] dark:text-[#FFC107] tabular-nums">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 px-5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Order via WhatsApp</span>
                </a>

                <div className="flex items-center justify-between text-xs pt-0.5">
                  <span className="text-[#555555] dark:text-[#A8A8B3]">
                    WhatsApp: 0318-9696124
                  </span>
                  <button
                    type="button"
                    onClick={handleClearClick}
                    onBlur={() => setConfirmClear(false)}
                    className={`font-semibold cursor-pointer transition-colors ${
                      confirmClear
                        ? 'text-[#C8102E] dark:text-[#E51937] underline'
                        : 'text-[#555555] dark:text-[#A8A8B3] hover:text-[#C8102E]'
                    }`}
                  >
                    {confirmClear ? 'Click again to clear cart' : 'Clear Cart'}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function MobileCartBar({
  itemCount,
  subtotal,
  onOpenCart,
}: {
  itemCount: number;
  subtotal: number;
  onOpenCart: () => void;
}) {
  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="md:hidden fixed bottom-0 inset-x-0 z-40 p-2.5 bg-white/95 dark:bg-[#0B0B0D]/95 backdrop-blur-md border-t border-[#EAEAEA] dark:border-[#26262C]"
        >
          <button
            type="button"
            onClick={onOpenCart}
            className="w-full h-11 px-4 rounded-xl bg-[#C8102E] hover:bg-[#A50D26] dark:bg-[#E51937] text-white font-display font-bold text-sm flex items-center justify-between shadow-sm cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">
                View Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </span>
            </span>
            <span className="tabular-nums text-[#FFC107] font-extrabold">
              {formatPKR(subtotal)}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
