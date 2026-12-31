import type { MenuCategoryId, MenuItem } from '../types/menu';

export const BUSINESS_INFO = {
  brandName: 'Midtown Pizza & Grill',
  tagline: 'Serving Fresh Taste Daily',
  services: 'Dine-In & Take Away | Free Home Delivery',
  phoneDisplay: '0318-9696124',
  phoneHref: 'tel:+923189696124',
  whatsappDigits: '923189696124',
  addressShort: 'Butt Plaza, Qasim Market, Pindi Road, Kallar Syedan',
  addressFull:
    'Butt Plaza, Qasim Market, Pindi Road, Main Kallar Syedan City, Tehsil Kallar Syedan, District Rawalpindi, Pakistan',
  hoursDisplay: '10:00 AM – 02:00 AM',
  hoursFull: 'Monday – Sunday: 10:00 AM – 02:00 AM (PKT)',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Butt+Plaza+Qasim+Market+Pindi+Road+Kallar+Syedan+Rawalpindi+Pakistan',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Butt+Plaza+Qasim+Market+Pindi+Road+Kallar+Syedan+Rawalpindi+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const FOOD_IMAGES = {
  kababCrust: '/src/assets/images/hero_kabab_crust_pizza_1798563533907.jpg',
  classicPizza: '/src/assets/images/menu_classic_pizza_1798563533575.jpg',
  burgers: '/src/assets/images/menu_zinger_grill_burger_1798563535280.jpg',
  pasta: '/src/assets/images/menu_alfredo_pasta_1798563535683.jpg',
  wingsFries: '/src/assets/images/menu_wings_loaded_fries_1798563537732.jpg',
  rollsWraps: '/src/assets/images/menu_mexican_roll_wrap_1798563536806.jpg',
} as const;

export const PRINTED_MENU_PAGES = [
  {
    title: 'Cover & Hours',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.44.17_PM__2__0dc64d7f.jpeg',
  },
  {
    title: 'Pizzas & Loaded Fries',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.44.16_PM__1__0662d82c.jpeg',
  },
  {
    title: 'Burgers & Pasta',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.44.17_PM_a9a7ee30.jpeg',
  },
  {
    title: 'Hot Wings, Fries & Mexican Roll',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.44.16_PM__2__58d5d0b6.jpeg',
  },
  {
    title: 'Midtown Hot Deals & Pizza Wow Double',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.44.17_PM__1__3a8986f6.jpeg',
  },
  {
    title: 'Location & Contact',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_9.44.16_PM_df51235f.jpeg',
  },
] as const;

export const CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All Menu' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'wings-fries', label: 'Wings & Fries' },
  { id: 'rolls-wraps', label: 'Rolls & Wraps' },
  { id: 'deals', label: 'Hot Deals' },
];

export const MENU_ITEMS: MenuItem[] = [
  // CATEGORY 1: PIZZAS
  {
    id: 'pizza-kabab-crust',
    name: 'Kabab Crust Pizza',
    category: 'pizzas',
    tag: "Chef's Special",
    description:
      'Hand-tossed crust stuffed with smoky spiced seekh kabab, topped with grilled chicken, bubbling mozzarella, jalapeños, and signature sauces.',
    image: FOOD_IMAGES.kababCrust,
    imagePosition: 'object-center',
    featured: true,
    defaultVariantId: 'L',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 0, disabled: true, disabledReason: 'Not available in Small' },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1499 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1999 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 2499 },
    ],
  },
  {
    id: 'pizza-crown-crust',
    name: 'Crown Crust Pizza',
    category: 'pizzas',
    tag: 'Signature',
    description:
      'Golden crown-shaped crust pockets filled with tender spiced chicken and creamy sauce, finished with melted cheese and crisp peppers.',
    image: FOOD_IMAGES.kababCrust,
    imagePosition: 'object-left',
    featured: true,
    defaultVariantId: 'M',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 0, disabled: true, disabledReason: 'Not available in Small' },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1199 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1499 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 1999 },
    ],
  },
  {
    id: 'pizza-mid-special-texican',
    name: 'Mid Special Texican',
    category: 'pizzas',
    tag: 'House Special',
    description:
      'Midtown’s signature spiced chicken medley layered with smoky Tex-Mex seasoning, roasted bell peppers, olives, and rich mozzarella.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-center',
    defaultVariantId: 'M',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 599 },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1199 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1499 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 1999 },
    ],
  },
  {
    id: 'pizza-chicken-tikka',
    name: 'Chicken Tikka',
    category: 'pizzas',
    description:
      'Char-grilled Pakistani chicken tikka chunks, red onions, aromatic herbs, and golden bubbling cheese on freshly baked dough.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-top',
    defaultVariantId: 'M',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 599 },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1199 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1499 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 1999 },
    ],
  },
  {
    id: 'pizza-chicken-fajita',
    name: 'Chicken Fajita',
    category: 'pizzas',
    description:
      'Zesty marinated fajita chicken strips paired with crunchy green and red capsicum, onions, and stretched mozzarella cheese.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-bottom',
    defaultVariantId: 'M',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 599 },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1199 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1499 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 1999 },
    ],
  },
  {
    id: 'pizza-chicken-supreme',
    name: 'Chicken Supreme',
    category: 'pizzas',
    description:
      'Loaded generously with seasoned chicken, sliced black olives, jalapeños, sweet onions, and crisp garden peppers over tangy pizza sauce.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-right',
    defaultVariantId: 'M',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 599 },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1199 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1499 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 1999 },
    ],
  },
  {
    id: 'pizza-margherita',
    name: 'Margherita',
    category: 'pizzas',
    description:
      'Timeless oven-baked classic with rich vine-ripened tomato base, extra mozzarella pull, and fragrant Italian oregano.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-left',
    defaultVariantId: 'M',
    variants: [
      { id: 'S', label: 'Small', shortLabel: 'S', price: 500 },
      { id: 'M', label: 'Medium', shortLabel: 'M', price: 1000 },
      { id: 'L', label: 'Large', shortLabel: 'L', price: 1499 },
      { id: 'XL', label: 'Extra Large', shortLabel: 'XL', price: 1999 },
    ],
  },

  // CATEGORY 2: BURGERS
  {
    id: 'burger-zinger',
    name: 'Zinger Burger',
    category: 'burgers',
    tag: 'Fan Favorite',
    description:
      'Golden extra-crispy whole chicken thigh fillet, melted cheddar, crunchy iceberg lettuce, and creamy house mayo in a toasted sesame bun.',
    image: FOOD_IMAGES.burgers,
    imagePosition: 'object-left',
    price: 399,
  },
  {
    id: 'burger-grill',
    name: 'Grill Burger',
    category: 'burgers',
    description:
      'Juicy flame-grilled chicken fillet seasoned with Midtown spices, fresh tomatoes, crisp lettuce, and smoky grill sauce.',
    image: FOOD_IMAGES.burgers,
    imagePosition: 'object-center',
    price: 499,
  },
  {
    id: 'burger-beef',
    name: 'Beef Burger',
    category: 'burgers',
    description:
      'Seared juicy beef patty layered with melted American cheddar, crisp onions, tomatoes, and rich savory house dressing.',
    image: FOOD_IMAGES.burgers,
    imagePosition: 'object-right',
    defaultVariantId: 'regular',
    variants: [
      { id: 'regular', label: 'Regular', shortLabel: 'Regular', price: 499 },
      { id: 'double', label: 'Double / Large', shortLabel: 'Double / Large', price: 599 },
    ],
  },
  {
    id: 'burger-chipotle',
    name: 'Special Chipotle Sauce Burger',
    category: 'burgers',
    tag: 'Spicy Kick',
    description:
      'Crispy golden fillet drenched in our velvety smoky chipotle glaze, cheddar cheese, and fresh garden crunch.',
    image: FOOD_IMAGES.burgers,
    imagePosition: 'object-left',
    price: 599,
  },
  {
    id: 'burger-special-grill',
    name: 'Special Grill Burger',
    category: 'burgers',
    tag: 'Signature Grill',
    description:
      'Double-loaded flame-grilled masterpiece with extra melted cheese, sautéed aromatics, and Midtown special signature sauces.',
    image: FOOD_IMAGES.burgers,
    imagePosition: 'object-right',
    price: 699,
  },

  // CATEGORY 3: PASTA
  {
    id: 'pasta-cheesy-alfredo',
    name: 'Cheesy Alfredo Pasta',
    category: 'pasta',
    tag: 'Creamy Classic',
    description:
      'Al dente fettuccine tossed in rich garlic parmesan cream sauce, crowned with flame-grilled spiced chicken strips and melted mozzarella.',
    image: FOOD_IMAGES.pasta,
    imagePosition: 'object-center',
    defaultVariantId: 'large',
    variants: [
      { id: 'small', label: 'Small', shortLabel: 'Small', price: 399 },
      { id: 'large', label: 'Large', shortLabel: 'Large', price: 599 },
    ],
  },

  // CATEGORY 4: HOT WINGS, NUGGETS & FRIES
  {
    id: 'wings-8-pcs',
    name: '8 PCS Hot Wings',
    category: 'wings-fries',
    tag: 'Crispy & Spicy',
    description:
      'Eight crispy golden chicken wings tossed in a fiery savory glaze and served piping hot with creamy dipping sauce.',
    image: FOOD_IMAGES.wingsFries,
    imagePosition: 'object-left',
    price: 599,
  },
  {
    id: 'nuggets-fries-6-pcs',
    name: '6 PCS Nuggets & Fries',
    category: 'wings-fries',
    description:
      'Six golden crunchy chicken nuggets paired with a crisp serving of freshly fried salted french fries.',
    image: FOOD_IMAGES.wingsFries,
    imagePosition: 'object-center',
    price: 399,
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'wings-fries',
    tag: 'Bestseller',
    description:
      'Crispy golden fries piled high with spiced chicken chunks, melted cheddar cheese sauce, garlic mayo drizzle, jalapeños, and black olives.',
    image: FOOD_IMAGES.wingsFries,
    imagePosition: 'object-right',
    defaultVariantId: 'large',
    variants: [
      { id: 'small', label: 'Small', shortLabel: 'Small', price: 299 },
      { id: 'large', label: 'Large', shortLabel: 'Large', price: 499 },
    ],
  },
  {
    id: 'plain-fries',
    name: 'Plain Fries',
    category: 'wings-fries',
    description:
      'Classic golden-brown potato fries cooked crisp on the outside, fluffy inside, lightly seasoned to perfection.',
    image: FOOD_IMAGES.wingsFries,
    imagePosition: 'object-right',
    defaultVariantId: 'large',
    variants: [
      { id: 'small', label: 'Small', shortLabel: 'Small', price: 200 },
      { id: 'large', label: 'Large', shortLabel: 'Large', price: 350 },
    ],
  },

  // CATEGORY 5: ROLLS & WRAPS
  {
    id: 'roll-mexican',
    name: 'Mid Special Mexican Roll',
    category: 'rolls-wraps',
    tag: 'Signature',
    description:
      'Char-toasted tortilla roll bursting with spiced grilled chicken, sautéed bell peppers, melted cheese, and Midtown signature garlic chipotle sauce.',
    image: FOOD_IMAGES.rollsWraps,
    imagePosition: 'object-center',
    featured: true,
    price: 499,
  },
  {
    id: 'wrap-arabic',
    name: 'Arabic Wrap',
    category: 'rolls-wraps',
    description:
      'Warm grilled flatbread wrapped around tender marinated chicken, crisp lettuce, pickles, and velvety Middle Eastern garlic cream.',
    image: FOOD_IMAGES.rollsWraps,
    imagePosition: 'object-top',
    price: 499,
  },

  // CATEGORY 6: MIDTOWN HOT DEALS & COMBO OFFERS
  {
    id: 'deal-1',
    name: 'Deal 1',
    category: 'deals',
    tag: 'Family Feast',
    description: 'The ultimate crowd-pleasing combo of pizzas, crispy zingers, Mexican rolls, fries, and a chilled 1.5L drink.',
    image: FOOD_IMAGES.kababCrust,
    imagePosition: 'object-center',
    price: 3099,
    dealContents: [
      '2 Medium Pizzas',
      '2 Zinger Burgers',
      '2 Pcs Mexican Roll',
      'Fries + 1.5L Drink',
    ],
  },
  {
    id: 'deal-2',
    name: 'Deal 2',
    category: 'deals',
    tag: 'Burger Squad',
    description: 'Four extra-crispy Zinger burgers paired with Large Plain Fries and a 1.5L chilled drink.',
    image: FOOD_IMAGES.burgers,
    imagePosition: 'object-left',
    price: 1999,
    dealContents: [
      '4 Zinger Burgers',
      '1 Large Plain Fries',
      '1.5L Drink',
    ],
  },
  {
    id: 'deal-3',
    name: 'Deal 3',
    category: 'deals',
    tag: 'Value Combo',
    description: 'Perfect duo feast with two crispy Zinger burgers, two Mexican rolls, fries, and two regular drinks.',
    image: FOOD_IMAGES.rollsWraps,
    imagePosition: 'object-center',
    price: 1199,
    dealContents: [
      '2 Zinger Burgers',
      '2 Pcs Mexican Roll',
      'Fries + 2 Regular Drinks',
    ],
  },
  {
    id: 'deal-4',
    name: 'Deal 4',
    category: 'deals',
    tag: 'Pizza & Roll Combo',
    description: 'Two hot Large pizzas paired with four signature Mexican rolls, crispy fries, and a 1.5L drink.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-center',
    price: 3499,
    dealContents: [
      '2 Large Pizzas',
      '4 Pcs Mexican Roll',
      'Fries + 1.5L Drink',
    ],
  },
  {
    id: 'deal-party',
    name: 'Party Deal',
    category: 'deals',
    tag: 'Best for Groups',
    description: 'Built for celebrations and big gatherings in Kallar Syedan — three Large pizzas, eight Mexican rolls, two Large fries, and two 1.5L drinks.',
    image: FOOD_IMAGES.kababCrust,
    imagePosition: 'object-center',
    featured: true,
    price: 7200,
    dealContents: [
      '3 Large Pizzas',
      '8 Pcs Mexican Roll',
      '2 Large Fries',
      '2 Drinks (1.5L)',
    ],
  },
  {
    id: 'deal-pizza-wow-double',
    name: 'Pizza Wow Double',
    category: 'deals',
    tag: '2-Pizza Combo',
    description: 'Double the flavor, unbeatable value — pick any two oven-fresh pizzas in Small, Medium, or Large.',
    image: FOOD_IMAGES.classicPizza,
    imagePosition: 'object-center',
    featured: true,
    defaultVariantId: '2-medium',
    variants: [
      { id: '2-small', label: '2 Small Pizzas', shortLabel: '2 Small', price: 999 },
      { id: '2-medium', label: '2 Medium Pizzas', shortLabel: '2 Medium', price: 1999 },
      { id: '2-large', label: '2 Large Pizzas', shortLabel: '2 Large', price: 2800 },
    ],
    dealContents: [
      'Any 2 Freshly Baked Pizzas',
      'Choose Small, Medium, or Large',
      'Specify flavors in WhatsApp / Notes',
    ],
  },
];

export const HOT_DEALS = MENU_ITEMS.filter((item) => item.category === 'deals');
