// Product Types
export type ProductCategory = "watches" | "glasses" | "belts";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number; // For sale items
  description: string;
  shortDescription: string;
  images: ProductImage[];
  model3d?: string; // Path to .glb file
  materials: string[];
  colors: ProductColor[];
  specs: Record<string, string>;
  engravable: boolean;
  featured: boolean;
  isNew: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
}

// Cart Types
export interface CartItemEngraving {
  text: string;
  font: "script" | "sans" | "serif";
  position: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selectedColor?: ProductColor;
  engraving?: CartItemEngraving;
}

// Wishlist Types
export interface WishlistItem {
  productId: string;
  addedAt: Date;
}

// Filter Types
export interface ProductFilters {
  category?: ProductCategory;
  priceMin?: number;
  priceMax?: number;
  materials?: string[];
  colors?: string[];
  inStock?: boolean;
  isNew?: boolean;
  onSale?: boolean;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating";

// Review Types
export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
}

// Order Types (for mock)
export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
  engraving?: CartItemEngraving;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: "processing" | "shipped" | "delivered";
  createdAt: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
}

// Category Info
export interface CategoryInfo {
  slug: ProductCategory;
  name: string;
  description: string;
  image: string;
  productCount: number;
}
