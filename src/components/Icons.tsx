import React from 'react';
import type { MenuCategoryId } from '../types/menu';

interface IconProps {
  className?: string;
}

export function MidtownLogoBadge({ className = 'h-10 w-auto' }: IconProps) {
  return (
    <svg
      viewBox="0 0 116 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="116" height="74" rx="14" className="fill-[#C8102E] dark:fill-[#E51937]" />
      {/* Stylized MiD */}
      <text
        x="13"
        y="31"
        fill="#FFFFFF"
        fontFamily="Outfit, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="-0.5"
      >
        MiD
      </text>
      {/* Stylized TOWn */}
      <text
        x="12"
        y="61"
        fill="#FFFFFF"
        fontFamily="Outfit, sans-serif"
        fontWeight="900"
        fontSize="27"
        letterSpacing="-0.8"
      >
        TOWn
      </text>
      {/* Signature bar under O matching printed menu logo */}
      <rect x="33" y="63" width="14" height="3.2" rx="1.6" fill="#FFB300" />
      {/* Crisp Burger + Flame Emblem in top-right */}
      <g transform="translate(74, 9)">
        {/* Top bun */}
        <path
          d="M4 14C4 9.5 8.5 6.5 15 6.5C21.5 6.5 26 9.5 26 14H4Z"
          fill="#FFFFFF"
        />
        {/* Sesame dots */}
        <circle cx="11" cy="10.2" r="1" fill="#C8102E" />
        <circle cx="15.5" cy="9.2" r="1" fill="#C8102E" />
        <circle cx="20" cy="10.4" r="1" fill="#C8102E" />
        {/* Patty + Cheese wave */}
        <rect x="3" y="16" width="24" height="3.5" rx="1.75" fill="#FFB300" />
        {/* Bottom bun */}
        <path
          d="M5 21.5H25C25 23.8 23.2 25.5 21 25.5H9C6.8 25.5 5 23.8 5 21.5Z"
          fill="#FFFFFF"
        />
        {/* Subtle flame accent */}
        <path
          d="M27.5 3.5C28.5 6 31 7.2 31 10C31 11.7 29.7 13 28 13C26.5 13 25.5 11.9 25.5 10.5C25.5 9.2 26.5 8.5 27 7.5C27.4 6.7 27.6 5 27.5 3.5Z"
          fill="#FFB300"
        />
      </g>
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.763.46 3.486 1.335 5.004L2 22l5.115-1.341a9.97 9.97 0 0 0 4.916 1.292h.004c5.522 0 10.015-4.492 10.015-10.015C22.05 6.414 17.554 2 12.031 2Zm5.847 14.184c-.246.693-1.431 1.326-1.976 1.404-.503.073-1.157.105-1.869-.121-.434-.138-.99-.322-1.701-.629-2.99-1.29-4.943-4.303-5.092-4.502-.149-.199-1.216-1.618-1.216-3.087 0-1.469.77-2.192 1.043-2.49.273-.298.596-.373.795-.373.199 0 .398.002.572.01.184.009.43-.07.673.514.248.596.845 2.065.919 2.214.075.149.124.323.025.522-.1.199-.149.323-.298.497-.149.174-.313.389-.447.522-.149.149-.304.311-.131.609.174.298.773 1.276 1.66 2.066 1.14 1.016 2.101 1.331 2.399 1.48.298.149.472.124.646-.075.174-.199.745-.87.944-1.168.199-.298.398-.248.671-.149.273.1 1.74.82 2.038.969.298.149.497.224.571.348.075.124.075.72-.171 1.413Z" />
    </svg>
  );
}

export function PizzaSliceIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2L21 20C15.5 22.2 8.5 22.2 3 20L12 2Z" />
      <path d="M4.6 16.8C9.2 18.6 14.8 18.6 19.4 16.8" />
      <circle cx="12" cy="11" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="9.2" cy="14.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="13.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BurgerIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 11C4 7.5 7.5 5 12 5C16.5 5 20 7.5 20 11H4Z" />
      <path d="M3 14.5H21" />
      <path d="M5 17.5H19C19 19 17.8 20 16.2 20H7.8C6.2 20 5 19 5 17.5Z" />
    </svg>
  );
}

export function PastaBowlIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 12H21C21 16.5 17.2 20 12 20C6.8 20 3 16.5 3 12Z" />
      <path d="M6 12C6.5 9.5 8.5 8.5 10.5 9.5C12 7.8 14.5 7.8 16 9.5C17.5 9 18.5 10.2 18.5 12" />
      <path d="M9 5.5C9 4.5 9.8 4 9.8 3" />
      <path d="M13 5.5C13 4.5 13.8 4 13.8 3" />
    </svg>
  );
}

export function WingsFriesIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15.4 4.6a4.5 4.5 0 0 1 4 6.5l-4.5 4.5a3 3 0 0 1-4.2 0l-2.3-2.3a3 3 0 0 1 0-4.2l4.5-4.5a4.5 4.5 0 0 1 2.5 0Z" />
      <path d="M9.5 14.5L6 18" />
      <circle cx="5" cy="17.5" r="1.3" />
      <circle cx="6.5" cy="19" r="1.3" />
    </svg>
  );
}

export function WrapRollIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18.5 5.5a3.5 3.5 0 0 1 0 5l-8 8a3.5 3.5 0 0 1-5-5l8-8a3.5 3.5 0 0 1 5 0Z" />
      <path d="M11 8l5 5" />
      <path d="M8.5 10.5l5 5" />
    </svg>
  );
}

export function HotDealsFlameIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2.5C14.5 6 18.5 8.5 18.5 13.5C18.5 17.4 15.6 20.5 12 20.5C8.4 20.5 5.5 17.4 5.5 13.5C5.5 10.8 7 8.8 8.5 7.2C8.7 9 9.7 9.8 10.5 9.8C10.1 7.2 10.8 4.8 12 2.5Z" />
      <path d="M12 17.5C13.4 17.5 14.5 16.4 14.5 15C14.5 13.5 13.2 12.6 12.2 11.4C11.4 12.6 9.5 13.6 9.5 15C9.5 16.4 10.6 17.5 12 17.5Z" />
    </svg>
  );
}

export function AllMenuIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function CategoryIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: MenuCategoryId;
  className?: string;
}) {
  switch (category) {
    case 'all':
      return <AllMenuIcon className={className} />;
    case 'pizzas':
      return <PizzaSliceIcon className={className} />;
    case 'burgers':
      return <BurgerIcon className={className} />;
    case 'pasta':
      return <PastaBowlIcon className={className} />;
    case 'wings-fries':
      return <WingsFriesIcon className={className} />;
    case 'rolls-wraps':
      return <WrapRollIcon className={className} />;
    case 'deals':
      return <HotDealsFlameIcon className={className} />;
  }
}
