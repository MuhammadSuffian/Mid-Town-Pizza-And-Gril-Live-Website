export type MenuCategoryId =
  | 'all'
  | 'pizzas'
  | 'burgers'
  | 'pasta'
  | 'wings-fries'
  | 'rolls-wraps'
  | 'deals';

export interface ItemVariant {
  id: string;
  label: string;
  shortLabel?: string;
  price: number;
  disabled?: boolean;
  disabledReason?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description: string;
  tag?: string;
  image: string;
  imagePosition?: string;
  price?: number;
  variants?: ItemVariant[];
  defaultVariantId?: string;
  dealContents?: string[];
  featured?: boolean;
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export type OrderType = 'delivery' | 'takeaway' | 'dinein';

export interface CustomerOrderInfo {
  name: string;
  orderType: OrderType;
  address: string;
  notes: string;
}
