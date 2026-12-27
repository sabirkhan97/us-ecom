export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  features: string[];
  image: string;
  gallery?: string[];
  colors?: string[];
  inStock: boolean;
  featured?: boolean;
  bestSeller?: boolean;
};

export type CartLine = { productId: string; quantity: number; variant?: string };
export type CustomerInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
};
