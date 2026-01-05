export interface Pizza {
  id: string;
  name: string;
  price: number;
  ingredients: string[];
  description: string;
  imageUrl: string;
  category: 'classic' | 'specialty' | 'vegetarian';
  isVegetarian: boolean;
}

export interface OrderItem {
  pizza: Pizza;
  quantity: number;
  lineTotal: number;
  discount: number;
  discountedTotal: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  totalDiscount: number;
  finalTotal: number;
  timestamp: Date;
}

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export interface FilterOptions {
  search: string;
  maxPrice: number | null;
  vegetarianOnly: boolean;
  selectedIngredients: string[];
}
