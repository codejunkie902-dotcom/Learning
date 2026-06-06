export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  images: string[];
  inStock: boolean;
  featured: boolean;
  tags: string[];
  createdAt: string;
}

export type Category =
  | "lawn"
  | "silk"
  | "cotton"
  | "wash-n-wear"
  | "bedsheets"
  | "all";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  _id?: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: { product: string; quantity: number; price: number }[];
  total: number;
  paymentMethod: "cod";
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    total: number;
    page: number;
    pages: number;
  };
}
