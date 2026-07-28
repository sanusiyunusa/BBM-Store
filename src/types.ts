export type CategoryId = 'all' | 'drinks' | 'fresh' | 'frozen' | 'groceries' | 'personal' | 'household';

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number; // in Naira (₦)
  originalPrice?: number;
  unit: string; // e.g., "1kg", "75cl bottle", "Pack of 6", "Carton"
  image: string;
  badge?: string;
  description: string;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  popular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  iconName: string;
  image: string;
  itemCount: number;
}

export interface OrderDetails {
  customerName: string;
  phone: string;
  email: string;
  deliveryOption: 'pickup' | 'delivery';
  address: string;
  landmark: string;
  paymentMethod: 'cash_on_delivery' | 'transfer' | 'pos_on_delivery';
  notes?: string;
}

export interface CustomerInquiry {
  name: string;
  emailPhone: string;
  subject: string;
  message: string;
}
