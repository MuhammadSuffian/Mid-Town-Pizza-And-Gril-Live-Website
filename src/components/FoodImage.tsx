import React, { useState } from 'react';
import type { MenuCategoryId } from '../types/menu';
import { CategoryIcon } from './Icons';

interface FoodImageProps {
  src: string;
  alt: string;
  category: Exclude<MenuCategoryId, 'all'>;
  className?: string;
  imageClassName?: string;
  objectPosition?: string;
  eager?: boolean;
}

export function FoodImage({
  src,
  alt,
  category,
  className = '',
  imageClassName = '',
  objectPosition = 'object-center',
  eager = false,
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#231417] via-[#16161A] to-[#2A1B0E] text-white/90 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#C8102E]/25 border border-[#C8102E]/40 flex items-center justify-center mb-2 text-[#FFB300]">
          <CategoryIcon category={category} className="w-6 h-6" />
        </div>
        <span className="font-display font-bold text-sm tracking-tight line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-neutral-100 dark:bg-[#1E1E24] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${objectPosition} transition-transform duration-500 ease-out ${imageClassName}`}
      />
    </div>
  );
}
