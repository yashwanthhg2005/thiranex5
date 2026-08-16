export type Category = 'Electronics' | 'Fashion' | 'Home' | 'Accessories' | 'Sports' | 'Beauty';

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: Review[];
  image: string;
  colors: string[];
  sizes?: string[]; // Optional since electronics/home might not have sizes
  inStock: boolean;
  featured: boolean;
  features: string[];
  specs: Record<string, string>;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}
