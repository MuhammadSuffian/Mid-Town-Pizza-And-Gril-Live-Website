import { BUSINESS_INFO } from '../data/menuData';
import type { CartItem, CustomerOrderInfo, OrderType } from '../types/menu';

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function getOrderTypeLabel(orderType: OrderType): string {
  switch (orderType) {
    case 'delivery':
      return 'Free Home Delivery';
    case 'takeaway':
      return 'Take Away';
    case 'dinein':
      return 'Dine-In';
  }
}

export function buildSingleItemWhatsAppUrl(params: {
  name: string;
  variantLabel?: string;
  price: number;
  quantity?: number;
  dealContents?: string[];
}): string {
  const qty = params.quantity ?? 1;
  const total = params.price * qty;
  const itemLine = params.variantLabel
    ? `• ${qty}x ${params.name} (${params.variantLabel}) — ${formatPKR(total)}`
    : `• ${qty}x ${params.name} — ${formatPKR(total)}`;

  const lines: string[] = [
    'Hello Midtown Pizza & Grill! I would like to place an order:',
    '',
    itemLine,
  ];

  if (params.dealContents && params.dealContents.length > 0) {
    lines.push(`  Includes: ${params.dealContents.join(', ')}`);
  }

  lines.push(
    '',
    `Total: ${formatPKR(total)}`,
    'Delivery: Free Home Delivery',
    'Please confirm my order. Thank you!'
  );

  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCartWhatsAppUrl(
  items: CartItem[],
  customer: CustomerOrderInfo
): string {
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const lines: string[] = [
    'Hello Midtown Pizza & Grill! I would like to place an order:',
    '',
    ...items.map((item, idx) => {
      const variant = item.variantLabel ? ` (${item.variantLabel})` : '';
      const lineTotal = formatPKR(item.unitPrice * item.quantity);
      return `${idx + 1}. ${item.quantity}x ${item.name}${variant} — ${lineTotal}`;
    }),
    '',
    `Items: ${itemCount}`,
    `Order Type: ${getOrderTypeLabel(customer.orderType)}`,
  ];

  if (customer.orderType === 'delivery') {
    lines.push('Delivery Fee: FREE');
  }

  lines.push(`Grand Total: ${formatPKR(subtotal)}`);

  if (customer.name.trim()) {
    lines.push(`Name: ${customer.name.trim()}`);
  }
  if (customer.orderType === 'delivery' && customer.address.trim()) {
    lines.push(`Delivery Address: ${customer.address.trim()}`);
  }
  if (customer.notes.trim()) {
    lines.push(`Special Instructions / Flavors: ${customer.notes.trim()}`);
  }

  lines.push('', 'Please confirm my order. Thank you!');

  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildQuickChatWhatsAppUrl(): string {
  const greeting = "Hi Midtown Pizza & Grill, I'd like to inquire / place an order.";
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(greeting)}`;
}

/**
 * Checks whether Midtown Pizza & Grill is currently open in PKT (UTC+5).
 * Operating hours: Daily 10:00 AM to 02:00 AM (next day).
 * Therefore open when PKT hour >= 10 OR PKT hour < 2.
 */
export function getStoreOpenStatusPKT(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  pktTimeFormatted: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    const hourFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: 'numeric',
      hour12: false,
    });
    const pktHour = parseInt(hourFormatter.format(now), 10) % 24;
    const isOpen = pktHour >= 10 || pktHour < 2;
    return {
      isOpen,
      label: isOpen ? 'Open Now' : 'Closed · Opens 10 AM',
      pktTimeFormatted: formatter.format(now),
    };
  } catch {
    // Fallback using UTC+5 offset math
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const pktDate = new Date(utcMs + 5 * 3600000);
    const pktHour = pktDate.getHours();
    const isOpen = pktHour >= 10 || pktHour < 2;
    return {
      isOpen,
      label: isOpen ? 'Open Now' : 'Closed · Opens 10 AM',
      pktTimeFormatted: `${pktHour}:00 PKT`,
    };
  }
}
