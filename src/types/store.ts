export type RoutePage = 'home' | 'shop' | 'product' | 'checkout' | 'support';

export type ProductCategory = 'anc' | 'studio' | 'accessories';

export type FinishName = 'Graphite' | 'Silver' | 'Electric Blue' | 'Titanium' | 'Obsidian';

export interface FinishOption {
  name: FinishName;
  swatchClass: string;
  image?: string;
}

export interface EditionOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductReview {
  author: string;
  role: string;
  title: string;
  body: string;
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  sku: string;
  category: ProductCategory;
  kicker: string;
  tag?: string;
  price: number;
  rating: number;
  reviewCount: number;
  description: string;
  longDescription: string;
  image: string;
  isCustomDock?: boolean;
  finishes: FinishOption[];
  editions: EditionOption[];
  specs: ProductSpecRow[];
  inBox: { item: string; qty: number }[];
  reviews: ProductReview[];
  gallery: { label: string; image?: string; kind?: 'dock' | 'exploded' }[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  isCustomDock?: boolean;
  finish: FinishName;
  edition?: string;
  qty: number;
}

export interface UserProfile {
  mobile: string;
  firstName?: string;
  lastName?: string;
  city?: string;
  province?: string;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  createdAt: string;
  status: string;
  eta: string;
  steps: {
    title: string;
    detail: string;
    completed: boolean;
    active?: boolean;
  }[];
}
