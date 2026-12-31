export type MenuCategory =
  | 'All'
  | 'Cakes'
  | 'Pastries'
  | 'Tarts'
  | 'Macarons'
  | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  tastingNote?: string;
  servings?: string;
  price: number;
  dietary: string[];
  image?: string;
  featured: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface CustomOrderInquiry {
  reference: string;
  customerName: string;
  contact: string;
  eventDate: string;
  flavor: string;
  size: string;
  dietary: string;
  message: string;
}
